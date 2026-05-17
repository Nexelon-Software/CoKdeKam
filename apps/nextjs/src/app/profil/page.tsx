"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  ChevronRight,
  FileText,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  Moon,
  Plus,
  Settings,
  Shield,
  Sun,
} from "lucide-react";

import type { EventCategory } from "@cokdekam/validators";
import { categories, slovakCities } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";
import { Switch } from "@cokdekam/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@cokdekam/ui/avatar";
import { Separator } from "@cokdekam/ui/separator";
import { useTheme } from "next-themes";

import { authClient } from "~/auth/client";
import { useTRPC } from "~/trpc/react";

export default function ProfilePage() {
  const trpc = useTRPC();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { theme, setTheme } = useTheme();
  const { data: session } = authClient.useSession();

  const { data: isOrganizer } = useQuery(trpc.event.isOrganizer.queryOptions());
  const { data: savedList = [] } = useQuery({
    ...trpc.event.savedList.queryOptions(),
    enabled: Boolean(session?.user),
  });
  const { data: preferences } = useQuery({
    ...trpc.event.getPreferences.queryOptions(),
    enabled: Boolean(session?.user),
  });

  const [followedCategories, setFollowedCategories] = useState<EventCategory[]>([]);
  const [followedCities, setFollowedCities] = useState<string[]>([]);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (preferences) {
      setFollowedCategories(
        (preferences.followedCategories ?? []) as EventCategory[],
      );
      setFollowedCities(preferences.followedCities ?? []);
      setNotifications(preferences.notificationsEnabled ?? true);
    }
  }, [preferences]);

  const updatePrefs = useMutation(
    trpc.event.updatePreferences.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries(trpc.event.getPreferences.pathFilter());
      },
    }),
  );

  const user = session?.user;
  const name = user?.name ?? "Host";
  const email = user?.email ?? "";

  const persistPrefs = (patch: {
    followedCategories?: EventCategory[];
    followedCities?: string[];
    notificationsEnabled?: boolean;
  }) => {
    if (!user) return;
    updatePrefs.mutate(patch);
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <header className="border-b border-border bg-background">
        <div className="container mx-auto max-w-2xl px-4 py-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user?.image ?? undefined} />
              <AvatarFallback className="bg-primary text-xl text-primary-foreground">
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{name}</h1>
              <p className="text-sm text-muted-foreground">{email}</p>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Nastavenia</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-4">
        <div className="mb-6 grid grid-cols-2 gap-3">
          <Link
            href="/ulozene"
            className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{savedList.length}</p>
                <p className="text-xs text-muted-foreground">Uložených</p>
              </div>
            </div>
          </Link>

          {isOrganizer ? (
            <Link
              href="/dashboard"
              className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Dashboard</p>
                  <p className="text-xs text-muted-foreground">Organizátor</p>
                </div>
              </div>
            </Link>
          ) : (
            <Link
              href="/pridat"
              className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">Pridaj event</p>
                  <p className="text-xs text-muted-foreground">Staň sa organizátorom</p>
                </div>
              </div>
            </Link>
          )}
        </div>

        <section className="mb-6">
          <h2 className="mb-3 font-semibold">Sledované kategórie</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  const next = followedCategories.includes(cat.id)
                    ? followedCategories.filter((c) => c !== cat.id)
                    : [...followedCategories, cat.id];
                  setFollowedCategories(next);
                  persistPrefs({ followedCategories: next });
                }}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm transition-colors",
                  followedCategories.includes(cat.id)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="mb-3 font-semibold">Sledované mestá</h2>
          <div className="flex flex-wrap gap-2">
            {slovakCities.slice(0, 7).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  const next = followedCities.includes(city)
                    ? followedCities.filter((c) => c !== city)
                    : [...followedCities, city];
                  setFollowedCities(next);
                  persistPrefs({ followedCities: next });
                }}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
                  followedCities.includes(city)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                <MapPin className="h-3 w-3" />
                {city}
              </button>
            ))}
          </div>
        </section>

        <Separator className="my-6" />

        <section className="space-y-1">
          <h2 className="mb-3 font-semibold">Nastavenia</h2>
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <Sun className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Tmavý režim</p>
                <p className="text-xs text-muted-foreground">Prepnúť vzhľad aplikácie</p>
              </div>
            </div>
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              {theme === "dark" ? (
                <Moon className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Sun className="h-5 w-5 text-muted-foreground" />
              )}
              <div>
                <p className="font-medium">Notifikácie</p>
                <p className="text-xs text-muted-foreground">Push notifikácie o eventoch</p>
              </div>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={(checked) => {
                setNotifications(checked);
                persistPrefs({ notificationsEnabled: checked });
              }}
            />
          </div>
        </section>

        <Separator className="my-6" />

        <section className="space-y-1">
          <Link
            href="/privacy"
            className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Súkromie</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
          <Link
            href="/termsOfUse"
            className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Podmienky používania</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
          <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <HelpCircle className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Pomoc a podpora</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>
        </section>

        {user ? (
          <div className="mt-8">
            <Button
              variant="outline"
              className="w-full gap-2 text-destructive hover:text-destructive"
              onClick={() =>
                authClient.signOut({
                  fetchOptions: {
                    onSuccess: () => router.push("/login"),
                  },
                })
              }
            >
              <LogOut className="h-4 w-4" />
              Odhlásiť sa
            </Button>
          </div>
        ) : (
          <div className="mt-8">
            <Button asChild className="w-full">
              <Link href="/login">Prihlásiť sa</Link>
            </Button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Čo? Kde? Kam? v1.0.0 • cokdekam.sk
        </p>
      </main>
    </div>
  );
}
