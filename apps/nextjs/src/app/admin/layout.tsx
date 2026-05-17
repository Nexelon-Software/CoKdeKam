import type React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@cokdekam/db/client";

import { auth } from "~/auth/server";
import AdminMobileMenu from "./adminMobileMenu";
import AdminSidePanel from "./adminSidePanel";
import { ForbiddenContent } from "./forbidden/ForbiddenContent";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session == null) return redirect("/login");

  const dbUser = await db.query.user.findFirst({
    where: (user, { eq }) => eq(user.id, session.user.id),
    columns: { role: true },
  });

  if (!dbUser || dbUser.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
        <ForbiddenContent />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-muted/40">
      {/* Desktop Sidebar */}
      <AdminSidePanel isAdmin />
      {/* Mobile Header */}
      <div className="flex flex-1 flex-col">
        <AdminMobileMenu isAdmin />
        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
