import { TRPCError } from "@trpc/server";
import { and, eq } from "drizzle-orm";

import { db } from "@cokdekam/db/client";
import { pushTokens } from "@cokdekam/db/schema";

export interface RegisterPushTokenParams {
  token: string;
  platform: "ios" | "android";
  deviceId?: string;
}

export async function registerPushToken(
  userId: string,
  params: RegisterPushTokenParams,
) {
  const { token, platform, deviceId } = params;

  const existing = await db.query.pushTokens.findFirst({
    where: and(eq(pushTokens.userId, userId), eq(pushTokens.token, token)),
  });

  if (existing) {
    await db
      .update(pushTokens)
      .set({ updatedAt: new Date(), deviceId: deviceId ?? existing.deviceId })
      .where(eq(pushTokens.id, existing.id));
    return { success: true, tokenId: existing.id };
  }

  const [row] = await db
    .insert(pushTokens)
    .values({ userId, token, platform, deviceId })
    .returning();

  return { success: true, tokenId: row!.id };
}

export async function unregisterPushToken(
  userId: string,
  params: { token: string },
) {
  const result = await db
    .delete(pushTokens)
    .where(
      and(eq(pushTokens.userId, userId), eq(pushTokens.token, params.token)),
    );
  return { success: true, deleted: result.length };
}
