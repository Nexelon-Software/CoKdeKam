"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, PlusCircle, Search, User } from "lucide-react";

import { cn } from "@cokdekam/ui";

const navItems = [
  { href: "/", label: "Domov", icon: Home },
  { href: "/hladat", label: "Hľadať", icon: Search },
  { href: "/pridat", label: "Pridať", icon: PlusCircle },
  { href: "/ulozene", label: "Uložené", icon: Heart },
  { href: "/profil", label: "Profil", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const [hideOnWelcome, setHideOnWelcome] = useState(false);

  useEffect(() => {
    if (pathname === "/") {
      setHideOnWelcome(!localStorage.getItem("cokdekam-onboarded"));
    } else {
      setHideOnWelcome(false);
    }
  }, [pathname]);

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    hideOnWelcome
  ) {
    return null;
  }

  return (
    <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card md:hidden">
      <div className="mx-auto flex h-16 max-w-2xl items-center justify-around">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-[64px] flex-col items-center justify-center gap-1 rounded-lg px-3 py-2 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "scale-110")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

