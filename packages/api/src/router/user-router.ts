import type { TRPCRouterRecord } from "@trpc/server";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { user } from "@cokdekam/db/schema";
import { z } from "zod/v4";

import {
  deleteUserAsAdmin,
  deleteUserRecord,
  getAllUsers,
  setUserRole,
} from "../back-end/user.backend";
import {
  registerPushToken,
  unregisterPushToken,
} from "../services/notificationService";
import { adminProcedure, protectedProcedure } from "../trpc";

export const userRouter = {
  getAllUsers: adminProcedure.query(() => getAllUsers()),

  setUserRole: adminProcedure
    .input(
      z.object({
        userId: z.string().min(1),
        role: z.enum(["user", "admin"]),
      }),
    )
    .mutation(({ ctx, input }) =>
      setUserRole({
        actingUserId: ctx.session.user.id,
        targetUserId: input.userId,
        role: input.role,
      }),
    ),

  adminDeleteUser: adminProcedure
    .input(z.object({ userId: z.string().min(1) }))
    .mutation(({ ctx, input }) =>
      deleteUserAsAdmin({
        actingUserId: ctx.session.user.id,
        targetUserId: input.userId,
      }),
    ),

  deleteMyAccount: protectedProcedure.mutation(async ({ ctx }) => {
    const row = await ctx.db.query.user.findFirst({
      where: eq(user.id, ctx.session.user.id),
      columns: { emailVerified: true },
    });
    if (!row?.emailVerified) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message:
          "Na zmazanie účtu je potrebné overiť e-mailovú adresu. Po overení to skúste znova.",
      });
    }
    return deleteUserRecord(ctx.session.user.id);
  }),

  getProfile: protectedProcedure.query(({ ctx }) => ({
    id: ctx.session.user.id,
    name: ctx.session.user.name,
    email: ctx.session.user.email,
    image: ctx.session.user.image,
  })),

  registerPushToken: protectedProcedure
    .input(
      z.object({
        token: z.string().min(1),
        platform: z.enum(["ios", "android"]),
        deviceId: z.string().optional(),
      }),
    )
    .mutation(({ ctx, input }) =>
      registerPushToken(ctx.session.user.id, input),
    ),

  unregisterPushToken: protectedProcedure
    .input(z.object({ token: z.string().min(1) }))
    .mutation(({ ctx, input }) =>
      unregisterPushToken(ctx.session.user.id, input),
    ),
} satisfies TRPCRouterRecord;
