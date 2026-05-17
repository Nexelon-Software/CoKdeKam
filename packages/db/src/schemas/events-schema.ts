import { relations } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  real,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import { user } from "./auth-schema";
import {
  eventCategoryEnum,
  eventPromotionStatusEnum,
  eventStatusEnum,
  promotionTypeEnum,
} from "./enums-schema";

export const organizers = pgTable("organizers", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .references(() => user.id, { onDelete: "cascade" })
    .unique(),
  name: text("name").notNull(),
  logo: text("logo"),
  description: text("description"),
  website: text("website"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const events = pgTable("events", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  organizerId: text("organizer_id").references(() => organizers.id, {
    onDelete: "set null",
  }),
  createdByUserId: text("created_by_user_id").references(() => user.id, {
    onDelete: "set null",
  }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  category: eventCategoryEnum("category").notNull(),
  status: eventStatusEnum("status").default("draft").notNull(),
  eventDate: text("event_date").notNull(),
  eventTime: text("event_time").notNull(),
  endTime: text("end_time"),
  venue: text("venue").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  price: text("price").notNull(),
  priceValue: real("price_value"),
  imageUrl: text("image_url"),
  imageKey: text("image_key"),
  ticketUrl: text("ticket_url"),
  isFree: boolean("is_free").default(false).notNull(),
  isIndoor: boolean("is_indoor").default(false).notNull(),
  isPromoted: boolean("is_promoted").default(false).notNull(),
  promotionType: promotionTypeEnum("promotion_type"),
  promotedUntil: timestamp("promoted_until"),
  tags: jsonb("tags").$type<string[]>().default([]),
  attendees: integer("attendees"),
  distanceLabel: text("distance_label"),
  viewCount: integer("view_count").default(0).notNull(),
  clickCount: integer("click_count").default(0).notNull(),
  saveCount: integer("save_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const savedEvents = pgTable(
  "saved_events",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    eventId: text("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    userEventUnique: unique().on(t.userId, t.eventId),
  }),
);

export const userPreferences = pgTable("user_preferences", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" })
    .unique(),
  followedCategories: jsonb("followed_categories")
    .$type<string[]>()
    .default([]),
  followedCities: jsonb("followed_cities").$type<string[]>().default([]),
  notificationsEnabled: boolean("notifications_enabled")
    .default(true)
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const eventPromotions = pgTable("event_promotions", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  eventId: text("event_id")
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),
  planId: text("plan_id").notNull(),
  amount: real("amount").notNull(),
  status: eventPromotionStatusEnum("status").default("pending").notNull(),
  startsAt: timestamp("starts_at"),
  endsAt: timestamp("ends_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const organizersRelations = relations(organizers, ({ one, many }) => ({
  user: one(user, {
    fields: [organizers.userId],
    references: [user.id],
  }),
  events: many(events),
}));

export const eventsRelations = relations(events, ({ one, many }) => ({
  organizer: one(organizers, {
    fields: [events.organizerId],
    references: [organizers.id],
  }),
  createdBy: one(user, {
    fields: [events.createdByUserId],
    references: [user.id],
  }),
  savedBy: many(savedEvents),
  promotions: many(eventPromotions),
}));

export const savedEventsRelations = relations(savedEvents, ({ one }) => ({
  user: one(user, {
    fields: [savedEvents.userId],
    references: [user.id],
  }),
  event: one(events, {
    fields: [savedEvents.eventId],
    references: [events.id],
  }),
}));

export const userPreferencesRelations = relations(
  userPreferences,
  ({ one }) => ({
    user: one(user, {
      fields: [userPreferences.userId],
      references: [user.id],
    }),
  }),
);

export const eventPromotionsRelations = relations(
  eventPromotions,
  ({ one }) => ({
    event: one(events, {
      fields: [eventPromotions.eventId],
      references: [events.id],
    }),
  }),
);
