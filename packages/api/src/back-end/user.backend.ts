import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";

import { db } from "@cokdekam/db/client";
import { user, verification } from "@cokdekam/db/schema";

export async function deleteUserRecord(userId: string) {
  return db.transaction(async (tx) => {
    const rows = await tx
      .select({ id: user.id, email: user.email })
      .from(user)
      .where(eq(user.id, userId))
      .limit(1);
    const row = rows[0];
    if (!row) {
      throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
    }
    await tx
      .delete(verification)
      .where(eq(verification.identifier, row.email));
    const deleted = await tx
      .delete(user)
      .where(eq(user.id, userId))
      .returning({ id: user.id });
    const d = deleted[0];
    if (!d) {
      throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
    }
    return { deletedUserId: d.id };
  });
}

export async function deleteUserAsAdmin(input: {
  actingUserId: string;
  targetUserId: string;
}) {
  if (input.actingUserId === input.targetUserId) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "You cannot delete your own account from the admin panel.",
    });
  }
  const target = await db.query.user.findFirst({
    where: eq(user.id, input.targetUserId),
    columns: { id: true, role: true },
  });
  if (!target) {
    throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
  }
  if (target.role === "admin") {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Cannot delete an administrator account.",
    });
  }
  return deleteUserRecord(input.targetUserId);
}

export async function getAllUsers() {
  return db.query.user.findMany();
}

export async function setUserRole(input: {
  actingUserId: string;
  targetUserId: string;
  role: "user" | "admin";
}) {
  if (input.actingUserId === input.targetUserId) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "You cannot change your own role.",
    });
  }

  const updated = await db
    .update(user)
    .set({ role: input.role, updatedAt: new Date() })
    .where(eq(user.id, input.targetUserId))
    .returning({ id: user.id, role: user.role });

  const row = updated[0];
  if (!row) {
    throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
  }
  return row;
}
