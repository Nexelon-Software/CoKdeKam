"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Calendar,
  Eye,
  MoreVertical,
  MousePointerClick,
  Plus,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

import { formatEventDate } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Badge } from "@cokdekam/ui/badge";
import { Button } from "@cokdekam/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@cokdekam/ui/card";

import { useTRPC } from "~/trpc/react";

type Tab = "aktivne" | "minule" | "koncepty";

type MyEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  city: string;
  imageUrl: string | null;
  status: string;
  isPromoted: boolean;
  viewCount: number;
  clickCount: number;
  saveCount: number;
};

export default function DashboardPage() {
  const trpc = useTRPC();
  const [activeTab, setActiveTab] = useState<Tab>("aktivne");

  const { data: myEvents = [], isLoading } = useQuery(trpc.event.myEvents.queryOptions());

  const now = new Date();
  const activeEvents = useMemo(
    () =>
      (myEvents as MyEvent[]).filter(
        (e) => e.status === "published" && new Date(e.date) >= now,
      ),
    [myEvents],
  );
  const pastEvents = useMemo(
    () =>
      (myEvents as MyEvent[]).filter(
        (e) => e.status === "published" && new Date(e.date) < now,
      ),
    [myEvents],
  );
  const draftEvents = useMemo(
    () => (myEvents as MyEvent[]).filter((e) => e.status === "draft"),
    [myEvents],
  );

  const displayedEvents =
    activeTab === "aktivne"
      ? activeEvents
      : activeTab === "minule"
        ? pastEvents
        : draftEvents;

  const totalViews = (myEvents as MyEvent[]).reduce((sum, e) => sum + e.viewCount, 0);
  const totalClicks = (myEvents as MyEvent[]).reduce((sum, e) => sum + e.clickCount, 0);
  const totalSaves = (myEvents as MyEvent[]).reduce((sum, e) => sum + e.saveCount, 0);

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <header className="border-b border-border bg-background">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center">
              <Link href="/profil">
                <Button variant="ghost" size="icon" className="mr-2">
                  <ArrowLeft className="h-5 w-5" />
                  <span className="sr-only">Späť</span>
                </Button>
              </Link>
              <h1 className="text-lg font-semibold">Dashboard organizátora</h1>
            </div>
            <Link href="/pridat">
              <Button size="sm" className="gap-1">
                <Plus className="h-4 w-4" />
                Nový event
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-4">
        <section className="mb-6">
          <h2 className="mb-3 font-semibold">Prehľad</h2>
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Zobrazenia</span>
                </div>
                <p className="text-2xl font-bold">{totalViews.toLocaleString("sk-SK")}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Kliknutia</span>
                </div>
                <p className="text-2xl font-bold">{totalClicks.toLocaleString("sk-SK")}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Uloženia</span>
                </div>
                <p className="text-2xl font-bold">{totalSaves.toLocaleString("sk-SK")}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  aktívne
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Vývoj zobrazení</CardTitle>
              <CardDescription>Posledných 7 dní</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-[120px] items-end justify-between gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((height, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t bg-primary/20"
                      style={{ height: `${height}%` }}
                    >
                      <div
                        className="w-full rounded-t bg-primary"
                        style={{ height: `${height * 0.7}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {["Po", "Ut", "St", "Št", "Pi", "So", "Ne"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <div className="mb-4 flex gap-2">
            {(
              [
                ["aktivne", `Aktívne (${activeEvents.length})`],
                ["minule", `Minulé (${pastEvents.length})`],
                ["koncepty", `Koncepty (${draftEvents.length})`],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  activeTab === tab
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <p className="py-12 text-center text-muted-foreground">Načítavam...</p>
          ) : displayedEvents.length === 0 ? (
            <div className="py-12 text-center">
              <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="mb-2 text-lg font-medium">Žiadne eventy</p>
              <Link href="/pridat">
                <Button className="mt-4 gap-2">
                  <Plus className="h-4 w-4" />
                  Vytvoriť event
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedEvents.map((event) => (
                <Card key={event.id}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={
                            event.imageUrl ??
                            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80"
                          }
                          alt={event.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="line-clamp-1 font-semibold">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {formatEventDate(event.date, event.time)} • {event.city}
                            </p>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="mt-2 flex items-center gap-4">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Eye className="h-3 w-3" />
                            {event.viewCount}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MousePointerClick className="h-3 w-3" />
                            {event.clickCount}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="h-3 w-3" />
                            {event.saveCount}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          {event.isPromoted ? (
                            <Badge className="bg-primary text-xs text-primary-foreground">
                              <Sparkles className="mr-1 h-3 w-3" />
                              Propagovaný
                            </Badge>
                          ) : (
                            <Link href="/pridat/promovat">
                              <Badge variant="outline" className="cursor-pointer text-xs">
                                Propagovať
                              </Badge>
                            </Link>
                          )}
                          {event.status === "draft" ? (
                            <Badge variant="secondary" className="text-xs">
                              Koncept
                            </Badge>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
