import { and, desc, eq, inArray, sql } from "drizzle-orm";

import type { db as DbClient } from "@cokdekam/db/client";
import {
  events,
  organizers,
  savedEvents,
  userPreferences,
} from "@cokdekam/db/schema";
import {
  applyEventFilters,
  type EventCategory,
  type eventCreateSchema,
  type eventFilterSchema,
} from "@cokdekam/validators";
import type { z } from "zod/v4";

import { SEED_EVENTS } from "./eventSeedData";

export type EventDto = {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: EventCategory;
  date: string;
  time: string;
  endTime?: string | null;
  venue: string;
  address: string;
  city: string;
  price: string;
  priceValue?: number | null;
  imageUrl: string | null;
  organizerId: string | null;
  organizerName: string;
  organizerLogo?: string | null;
  isPromoted: boolean;
  promotionType?: "featured" | "top" | "spotlight" | null;
  ticketUrl?: string | null;
  distance?: string | null;
  tags?: string[];
  attendees?: number | null;
  isFree: boolean;
  isIndoor: boolean;
  status: string;
  viewCount: number;
  clickCount: number;
  saveCount: number;
};

function mapRow(
  row: typeof events.$inferSelect & {
    organizer?: typeof organizers.$inferSelect | null;
  },
): EventDto {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    shortDescription: row.shortDescription,
    category: row.category as EventCategory,
    date: row.eventDate,
    time: row.eventTime,
    endTime: row.endTime,
    venue: row.venue,
    address: row.address,
    city: row.city,
    price: row.price,
    priceValue: row.priceValue,
    imageUrl: row.imageUrl,
    organizerId: row.organizerId,
    organizerName: row.organizer?.name ?? "Organizátor",
    organizerLogo: row.organizer?.logo,
    isPromoted: row.isPromoted,
    promotionType: row.promotionType,
    ticketUrl: row.ticketUrl,
    distance: row.distanceLabel,
    tags: (row.tags as string[] | null) ?? [],
    attendees: row.attendees,
    isFree: row.isFree,
    isIndoor: row.isIndoor,
    status: row.status,
    viewCount: row.viewCount,
    clickCount: row.clickCount,
    saveCount: row.saveCount,
  };
}

function sortEvents(list: EventDto[]): EventDto[] {
  const promotionOrder = { spotlight: 0, featured: 1, top: 2 } as const;
  return [...list].sort((a, b) => {
    if (a.isPromoted !== b.isPromoted) return a.isPromoted ? -1 : 1;
    if (a.isPromoted && b.isPromoted && a.promotionType && b.promotionType) {
      const ao =
        promotionOrder[a.promotionType as keyof typeof promotionOrder] ?? 3;
      const bo =
        promotionOrder[b.promotionType as keyof typeof promotionOrder] ?? 3;
      if (ao !== bo) return ao - bo;
    }
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });
}

export async function ensureSeedEvents(database: typeof DbClient) {
  const count = await database
    .select({ count: sql<number>`count(*)::int` })
    .from(events);
  if ((count[0]?.count ?? 0) > 0) return;

  for (const seed of SEED_EVENTS) {
    let existing = await database.query.organizers.findFirst({
      where: eq(organizers.name, seed.organizerName),
    });
    if (!existing) {
      const [created] = await database
        .insert(organizers)
        .values({
          name: seed.organizerName,
          description: `Organizátor: ${seed.organizerName}`,
        })
        .returning();
      existing = created;
    }
    const organizerId = existing?.id;

    await database.insert(events).values({
      organizerId: organizerId ?? null,
      title: seed.title,
      description: seed.description,
      shortDescription: seed.shortDescription,
      category: seed.category,
      status: "published",
      eventDate: seed.eventDate,
      eventTime: seed.eventTime,
      endTime: seed.endTime,
      venue: seed.venue,
      address: seed.address,
      city: seed.city,
      price: seed.price,
      priceValue: seed.priceValue,
      imageUrl: seed.imageUrl,
      ticketUrl: seed.ticketUrl,
      isFree: seed.isFree,
      isIndoor: seed.isIndoor,
      isPromoted: seed.isPromoted,
      promotionType: seed.promotionType,
      distanceLabel: seed.distanceLabel,
      tags: seed.tags ?? [],
      attendees: seed.attendees,
    });
  }
}

export async function listPublishedEvents(
  database: typeof DbClient,
  filters: z.infer<typeof eventFilterSchema>,
  savedIds?: Set<string>,
) {
  await ensureSeedEvents(database);

  const rows = await database.query.events.findMany({
    where: eq(events.status, "published"),
    with: { organizer: true },
    orderBy: [desc(events.isPromoted), desc(events.createdAt)],
  });

  const dtos = sortEvents(rows.map(mapRow));
  const filtered = applyEventFilters(dtos, filters);
  const limit = filters.limit ?? 50;
  const offset = filters.offset ?? 0;
  const slice = filtered.slice(offset, offset + limit);

  if (savedIds) {
    return slice.map((e) => ({ ...e, isSaved: savedIds.has(e.id) }));
  }
  return slice;
}

export async function getEventById(database: typeof DbClient, id: string) {
  await ensureSeedEvents(database);
  const row = await database.query.events.findFirst({
    where: eq(events.id, id),
    with: { organizer: true },
  });
  if (!row) return null;
  return mapRow(row);
}

export async function getRelatedEvents(
  database: typeof DbClient,
  event: EventDto,
  limit = 4,
) {
  const rows = await database.query.events.findMany({
    where: and(
      eq(events.status, "published"),
      eq(events.city, event.city),
    ),
    with: { organizer: true },
    limit: limit + 1,
  });
  return sortEvents(
    rows.map(mapRow).filter((e) => e.id !== event.id),
  ).slice(0, limit);
}

export async function createEvent(
  database: typeof DbClient,
  userId: string,
  input: z.infer<typeof eventCreateSchema>,
) {
  let organizer = await database.query.organizers.findFirst({
    where: eq(organizers.userId, userId),
  });

  if (!organizer) {
    const [created] = await database
      .insert(organizers)
      .values({
        userId,
        name: "Môj organizátor",
        description: "",
      })
      .returning();
    organizer = created;
  }

  const [row] = await database
    .insert(events)
    .values({
      organizerId: organizer!.id,
      createdByUserId: userId,
      title: input.title,
      description: input.description,
      shortDescription: input.shortDescription,
      category: input.category,
      status: "published",
      eventDate: input.date,
      eventTime: input.time,
      endTime: input.endTime,
      venue: input.venue,
      address: input.address,
      city: input.city,
      price: input.price,
      priceValue: input.priceValue,
      imageUrl: input.imageUrl,
      imageKey: input.imageKey,
      ticketUrl: input.ticketUrl || null,
      isFree: input.isFree,
      isIndoor: input.isIndoor,
      tags: input.tags ?? [],
    })
    .returning();

  const full = await getEventById(database, row!.id);
  return full!;
}

export async function getMyEvents(database: typeof DbClient, userId: string) {
  const org = await database.query.organizers.findFirst({
    where: eq(organizers.userId, userId),
  });
  if (!org) return [];

  const rows = await database.query.events.findMany({
    where: eq(events.organizerId, org.id),
    with: { organizer: true },
    orderBy: [desc(events.createdAt)],
  });
  return rows.map(mapRow);
}

export async function getSavedEventIds(
  database: typeof DbClient,
  userId: string,
) {
  const rows = await database
    .select({ eventId: savedEvents.eventId })
    .from(savedEvents)
    .where(eq(savedEvents.userId, userId));
  return new Set(rows.map((r) => r.eventId));
}

export async function saveEvent(
  database: typeof DbClient,
  userId: string,
  eventId: string,
) {
  await database
    .insert(savedEvents)
    .values({ userId, eventId })
    .onConflictDoNothing();
  await database
    .update(events)
    .set({ saveCount: sql`${events.saveCount} + 1` })
    .where(eq(events.id, eventId));
}

export async function unsaveEvent(
  database: typeof DbClient,
  userId: string,
  eventId: string,
) {
  await database
    .delete(savedEvents)
    .where(
      and(eq(savedEvents.userId, userId), eq(savedEvents.eventId, eventId)),
    );
}

export async function listSavedEvents(
  database: typeof DbClient,
  userId: string,
) {
  const saved = await database.query.savedEvents.findMany({
    where: eq(savedEvents.userId, userId),
    with: { event: { with: { organizer: true } } },
  });
  return saved
    .filter((s) => s.event?.status === "published")
    .map((s) => mapRow({ ...s.event!, organizer: s.event!.organizer }));
}

export async function recordEventView(
  database: typeof DbClient,
  eventId: string,
) {
  await database
    .update(events)
    .set({ viewCount: sql`${events.viewCount} + 1` })
    .where(eq(events.id, eventId));
}

export async function applyPromotion(
  database: typeof DbClient,
  eventId: string,
  planId: string,
) {
  const promotionMap: Record<
    string,
    { type: "featured" | "top" | "spotlight"; days: number }
  > = {
    basic: { type: "featured", days: 0 },
    top: { type: "top", days: 7 },
    featured: { type: "featured", days: 14 },
    spotlight: { type: "spotlight", days: 30 },
  };
  const plan = promotionMap[planId];
  if (!plan || planId === "basic") {
    await database
      .update(events)
      .set({ isPromoted: false, promotionType: null, promotedUntil: null })
      .where(eq(events.id, eventId));
    return;
  }
  const until = new Date();
  until.setDate(until.getDate() + plan.days);
  await database
    .update(events)
    .set({
      isPromoted: true,
      promotionType: plan.type,
      promotedUntil: until,
    })
    .where(eq(events.id, eventId));
}

export async function adminListEvents(database: typeof DbClient) {
  const rows = await database.query.events.findMany({
    with: { organizer: true },
    orderBy: [desc(events.createdAt)],
  });
  return rows.map(mapRow);
}

export async function adminSetEventStatus(
  database: typeof DbClient,
  eventId: string,
  status: "draft" | "published" | "hidden",
) {
  await database
    .update(events)
    .set({ status })
    .where(eq(events.id, eventId));
}

export async function getUserPreferences(
  database: typeof DbClient,
  userId: string,
) {
  return database.query.userPreferences.findFirst({
    where: eq(userPreferences.userId, userId),
  });
}

export async function upsertUserPreferences(
  database: typeof DbClient,
  userId: string,
  data: {
    followedCategories?: string[];
    followedCities?: string[];
    notificationsEnabled?: boolean;
  },
) {
  const existing = await getUserPreferences(database, userId);
  if (existing) {
    await database
      .update(userPreferences)
      .set(data)
      .where(eq(userPreferences.userId, userId));
  } else {
    await database.insert(userPreferences).values({
      userId,
      followedCategories: data.followedCategories ?? [],
      followedCities: data.followedCities ?? [],
      notificationsEnabled: data.notificationsEnabled ?? true,
    });
  }
}

export async function isUserOrganizer(
  database: typeof DbClient,
  userId: string,
) {
  const org = await database.query.organizers.findFirst({
    where: eq(organizers.userId, userId),
  });
  return !!org;
}

export async function adminSetPromotion(
  database: typeof DbClient,
  eventId: string,
  promotionType: "featured" | "top" | "spotlight" | null,
) {
  await database
    .update(events)
    .set({
      isPromoted: !!promotionType,
      promotionType,
      promotedUntil: promotionType
        ? new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
        : null,
    })
    .where(eq(events.id, eventId));
}

export async function getEventsByIds(
  database: typeof DbClient,
  ids: string[],
) {
  if (!ids.length) return [];
  const rows = await database.query.events.findMany({
    where: inArray(events.id, ids),
    with: { organizer: true },
  });
  return rows.map(mapRow);
}
