"use client";

import type React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, LogOut, Users } from "lucide-react";

import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";
import { ScrollArea } from "@cokdekam/ui/scroll-area";

import { authClient } from "~/auth/client";

const navigation = [
  {
    name: "Eventy",
    href: "/admin/events",
    icon: CalendarDays,
  },
  {
    name: "Používatelia",
    href: "/admin/users",
    icon: Users,
  },
];

export default function AdminSidePanel({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  if (!isAdmin) return null;

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <CalendarDays className="h-6 w-6 text-primary" />
        <span className="ml-2 text-lg font-semibold">Čo? Kde? Kam?</span>
      </div>
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
      <div className="border-t p-4">
        {session ? (
          <Button
            variant="ghost"
            className="w-full justify-start"
            size="sm"
            onClick={() =>
              authClient.signOut({
                fetchOptions: {
                  onSuccess: () => {
                    router.push("/login");
                  },
                },
              })
            }
          >
            <LogOut className="mr-2 h-4 w-4" />
            Odhlásiť sa
          </Button>
        ) : null}
      </div>
    </aside>
  );
}
