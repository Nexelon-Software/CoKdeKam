import {
  eventCreateSchema,
  eventFilterSchema,
  promotionPlanSchema,
} from "@cokdekam/validators";
import { z } from "zod/v4";

import {
  adminListEvents,
  adminSetEventStatus,
  adminSetPromotion,
  applyPromotion,
  createEvent,
  getEventById,
  getMyEvents,
  getRelatedEvents,
  getSavedEventIds,
  getUserPreferences,
  isUserOrganizer,
  listPublishedEvents,
  listSavedEvents,
  recordEventView,
  saveEvent,
  unsaveEvent,
  upsertUserPreferences,
} from "../services/eventService";
import {
  adminProcedure,
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "../trpc";

export const eventRouter = createTRPCRouter({
  list: publicProcedure
    .input(eventFilterSchema.optional())
    .query(async ({ ctx, input }) => {
      const filters = input ?? {};
      let savedIds: Set<string> | undefined;
      if (ctx.session?.user) {
        savedIds = await getSavedEventIds(ctx.db, ctx.session.user.id);
      }
      const events = await listPublishedEvents(ctx.db, filters, savedIds);
      return events;
    }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const event = await getEventById(ctx.db, input.id);
      if (!event) return null;
      let isSaved = false;
      if (ctx.session?.user) {
        const saved = await getSavedEventIds(ctx.db, ctx.session.user.id);
        isSaved = saved.has(event.id);
      }
      return { ...event, isSaved };
    }),

  related: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const event = await getEventById(ctx.db, input.id);
      if (!event) return [];
      return getRelatedEvents(ctx.db, event);
    }),

  recordView: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await recordEventView(ctx.db, input.id);
      return { ok: true };
    }),

  create: protectedProcedure
    .input(eventCreateSchema)
    .mutation(async ({ ctx, input }) => {
      return createEvent(ctx.db, ctx.session.user.id, input);
    }),

  myEvents: protectedProcedure.query(async ({ ctx }) => {
    return getMyEvents(ctx.db, ctx.session.user.id);
  }),

  isOrganizer: protectedProcedure.query(async ({ ctx }) => {
    return isUserOrganizer(ctx.db, ctx.session.user.id);
  }),

  save: protectedProcedure
    .input(z.object({ eventId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await saveEvent(ctx.db, ctx.session.user.id, input.eventId);
      return { ok: true };
    }),

  unsave: protectedProcedure
    .input(z.object({ eventId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await unsaveEvent(ctx.db, ctx.session.user.id, input.eventId);
      return { ok: true };
    }),

  savedList: protectedProcedure.query(async ({ ctx }) => {
    return listSavedEvents(ctx.db, ctx.session.user.id);
  }),

  applyPromotion: protectedProcedure
    .input(promotionPlanSchema)
    .mutation(async ({ ctx, input }) => {
      const mine = await getMyEvents(ctx.db, ctx.session.user.id);
      if (!mine.some((e) => e.id === input.eventId)) {
        throw new Error("Event not found");
      }
      await applyPromotion(ctx.db, input.eventId, input.planId);
      return { ok: true };
    }),

  getPreferences: protectedProcedure.query(async ({ ctx }) => {
    return getUserPreferences(ctx.db, ctx.session.user.id);
  }),

  updatePreferences: protectedProcedure
    .input(
      z.object({
        followedCategories: z.array(z.string()).optional(),
        followedCities: z.array(z.string()).optional(),
        notificationsEnabled: z.boolean().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await upsertUserPreferences(ctx.db, ctx.session.user.id, input);
      return { ok: true };
    }),

  admin: createTRPCRouter({
    list: adminProcedure.query(async ({ ctx }) => {
      return adminListEvents(ctx.db);
    }),

    setStatus: adminProcedure
      .input(
        z.object({
          eventId: z.string(),
          status: z.enum(["draft", "published", "hidden"]),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        await adminSetEventStatus(ctx.db, input.eventId, input.status);
        return { ok: true };
      }),

    setPromotion: adminProcedure
      .input(
        z.object({
          eventId: z.string(),
          promotionType: z
            .enum(["featured", "top", "spotlight"])
            .nullable(),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        await adminSetPromotion(
          ctx.db,
          input.eventId,
          input.promotionType,
        );
        return { ok: true };
      }),
  }),
});
