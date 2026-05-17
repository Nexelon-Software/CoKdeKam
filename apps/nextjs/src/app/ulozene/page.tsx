"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, Heart, Trash2 } from "lucide-react";

import type { EventPublic } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";

import { EventCard } from "~/components/events/event-card";
import { useTRPC } from "~/trpc/react";

type Tab = "nadchadzajuce" | "minule";

export default function SavedEventsPage() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<Tab>("nadchadzajuce");

  const { data: savedEvents = [], isLoading } = useQuery(
    trpc.event.savedList.queryOptions(),
  );

  const unsaveMutation = useMutation(
    trpc.event.unsave.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries(trpc.event.pathFilter());
      },
    }),
  );

  const now = new Date();
  const upcomingEvents = useMemo(
    () =>
      (savedEvents as EventPublic[]).filter((e) => new Date(e.date) >= now),
    [savedEvents],
  );
  const pastEvents = useMemo(
    () => (savedEvents as EventPublic[]).filter((e) => new Date(e.date) < now),
    [savedEvents],
  );

  const displayedEvents =
    activeTab === "nadchadzajuce" ? upcomingEvents : pastEvents;

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="container mx-auto max-w-2xl px-4 py-4">
          <h1 className="mb-4 text-xl font-bold">Uložené eventy</h1>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("nadchadzajuce")}
              className={cn(
                "flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                activeTab === "nadchadzajuce"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              Nadchádzajúce ({upcomingEvents.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("minule")}
              className={cn(
                "flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                activeTab === "minule"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              Minulé ({pastEvents.length})
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-4">
        {isLoading ? (
          <p className="py-12 text-center text-muted-foreground">Načítavam...</p>
        ) : displayedEvents.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              {activeTab === "nadchadzajuce" ? (
                <Calendar className="h-8 w-8 text-muted-foreground" />
              ) : (
                <Heart className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            <p className="mb-2 text-lg font-medium">
              {activeTab === "nadchadzajuce"
                ? "Žiadne nadchádzajúce eventy"
                : "Žiadne minulé eventy"}
            </p>
            <p className="mb-6 text-muted-foreground">
              {activeTab === "nadchadzajuce"
                ? "Ulož si eventy, aby si ich nezmeškal/a"
                : "Tu sa zobrazia eventy, ktoré si navštívil/a"}
            </p>
            <Button asChild>
              <Link href="/">Objavuj eventy</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {displayedEvents.map((event) => (
              <div key={event.id} className="relative">
                <EventCard event={event} isSaved />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 h-8 w-8 bg-card/80 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => unsaveMutation.mutate({ eventId: event.id })}
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Odstrániť</span>
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
