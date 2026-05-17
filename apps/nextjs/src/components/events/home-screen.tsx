"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell } from "lucide-react";

import type { EventCategory, EventPublic } from "@cokdekam/validators";
import { categories } from "@cokdekam/validators";
import { Button } from "@cokdekam/ui/button";

import { CategoryChips } from "~/components/events/category-chips";
import { EventCard } from "~/components/events/event-card";
import { FeaturedCarousel } from "~/components/events/featured-carousel";
import { FilterSheet } from "~/components/events/filter-sheet";
import { Logo } from "~/components/events/logo";
import { SearchBar } from "~/components/events/search-bar";
import { ViewToggle } from "~/components/events/view-toggle";
import { useTRPC } from "~/trpc/react";

type LocalFilters = {
  categories: EventCategory[];
  cities: string[];
  dateRange: "dnes" | "zajtra" | "vikend" | "tyzden" | "mesiac" | "vsetko";
  priceRange: "vsetko" | "zadarmo" | "platene";
  location: "indoor" | "outdoor" | "vsetko";
};

const defaultFilters: LocalFilters = {
  categories: [],
  cities: [],
  dateRange: "vsetko",
  priceRange: "vsetko",
  location: "vsetko",
};

export function HomeScreen() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [view, setView] = useState<"list" | "map">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([]);
  const [filters, setFilters] = useState(defaultFilters);

  const { data: events = [] } = useQuery(
    trpc.event.list.queryOptions({
      query: searchQuery || undefined,
      categories:
        selectedCategories.length > 0
          ? selectedCategories
          : filters.categories.length > 0
            ? filters.categories
            : undefined,
      cities: filters.cities.length > 0 ? filters.cities : undefined,
      dateRange: filters.dateRange !== "vsetko" ? filters.dateRange : undefined,
      priceRange: filters.priceRange !== "vsetko" ? filters.priceRange : undefined,
      location: filters.location !== "vsetko" ? filters.location : undefined,
    }),
  );

  const saveMutation = useMutation(
    trpc.event.save.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries(trpc.event.pathFilter());
      },
    }),
  );
  const unsaveMutation = useMutation(
    trpc.event.unsave.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries(trpc.event.pathFilter());
      },
    }),
  );

  const featuredEvents = useMemo(
    () =>
      (events as EventPublic[]).filter(
        (e) =>
          e.isPromoted &&
          (e.promotionType === "spotlight" || e.promotionType === "featured"),
      ),
    [events],
  );

  const handleSave = (eventId: string, isSaved?: boolean) => {
    if (isSaved) {
      unsaveMutation.mutate({ eventId });
    } else {
      saveMutation.mutate({ eventId });
    }
  };

  const activeFiltersCount =
    filters.categories.length +
    filters.cities.length +
    (filters.dateRange !== "vsetko" ? 1 : 0) +
    (filters.priceRange !== "vsetko" ? 1 : 0) +
    (filters.location !== "vsetko" ? 1 : 0);

  return (
    <div className="min-h-screen pb-24">
      <header className="safe-top sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-2xl px-4 py-3">
          <div className="mb-3 flex items-center justify-between">
            <Logo className="text-lg" />
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            city="Bratislava"
          />
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-6 px-4 py-4">
        <CategoryChips
          categories={categories}
          selected={selectedCategories}
          onToggle={(cat) =>
            setSelectedCategories((prev) =>
              prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
            )
          }
        />

        {featuredEvents.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-bold">Odporúčané</h2>
            <FeaturedCarousel
              events={featuredEvents}
              onSave={(id, saved) => handleSave(id, saved)}
            />
          </section>
        )}

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">Všetky eventy</h2>
            <div className="flex items-center gap-2">
              <FilterSheet
                filters={filters}
                onFiltersChange={setFilters}
                activeCount={activeFiltersCount}
              />
              <ViewToggle view={view} onViewChange={setView} />
            </div>
          </div>

          {view === "map" ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed bg-muted/50 text-muted-foreground">
              Mapa bude čoskoro dostupná
            </div>
          ) : (
            <div className="space-y-4">
              {(events as EventPublic[]).map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isSaved={event.isSaved}
                  onSave={() => handleSave(event.id, event.isSaved)}
                />
              ))}
              {events.length === 0 && (
                <p className="py-12 text-center text-muted-foreground">
                  Žiadne eventy nevyhovujú filtrom.
                </p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

