"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, TrendingUp, X } from "lucide-react";

import type { EventCategory, EventPublic } from "@cokdekam/validators";
import { categories, slovakCities } from "@cokdekam/validators";
import { Button } from "@cokdekam/ui/button";
import { Input } from "@cokdekam/ui/input";
import { cn } from "@cokdekam/ui";

import { CategoryChips } from "~/components/events/category-chips";
import { EventCard } from "~/components/events/event-card";
import type { EventFilters } from "~/components/events/filter-sheet";
import { FilterSheet } from "~/components/events/filter-sheet";
import { useTRPC } from "~/trpc/react";

const trendingSearches = [
  "Pohoda",
  "Koncerty Bratislava",
  "Festivaly",
  "Street food",
  "TEDx",
];

const defaultFilters: EventFilters = {
  categories: [],
  cities: [],
  dateRange: "vsetko",
  priceRange: "vsetko",
  location: "vsetko",
};

export default function SearchPage() {
  const trpc = useTRPC();
  const [query, setQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([]);
  const [filters, setFilters] = useState<EventFilters>(defaultFilters);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Grape Festival",
    "Jazzové koncerty",
  ]);

  const listInput = useMemo(
    () => ({
      query: query || undefined,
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
    [query, selectedCategories, filters],
  );

  const { data: events = [] } = useQuery(
    trpc.event.list.queryOptions(listInput, {
      enabled: Boolean(query || selectedCategories.length > 0),
    }),
  );

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    setIsSearchFocused(false);
    if (searchQuery && !recentSearches.includes(searchQuery)) {
      setRecentSearches((prev) => [searchQuery, ...prev.slice(0, 4)]);
    }
  };

  const activeFiltersCount =
    filters.categories.length +
    filters.cities.length +
    (filters.dateRange !== "vsetko" ? 1 : 0) +
    (filters.priceRange !== "vsetko" ? 1 : 0) +
    (filters.location !== "vsetko" ? 1 : 0);

  const showResults = Boolean(query || selectedCategories.length > 0);

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="container mx-auto max-w-2xl px-4 py-4">
          <h1 className="mb-4 text-xl font-bold">Hľadať</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Hľadaj eventy, miesta, mestá..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="h-12 rounded-xl border-0 bg-secondary pl-10 pr-10 text-base"
            />
            {query ? (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
                onClick={() => setQuery("")}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Vymazať</span>
              </Button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-4">
        {isSearchFocused && !query ? (
          <div>
            {recentSearches.length > 0 ? (
              <div className="mb-6">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-muted-foreground">
                    Nedávne vyhľadávania
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-xs"
                    onClick={() => setRecentSearches([])}
                  >
                    Vymazať
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      type="button"
                      onClick={() => handleSearch(search)}
                      className="rounded-full bg-secondary px-3 py-1.5 text-sm transition-colors hover:bg-secondary/80"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mb-6">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                Trendy
              </h2>
              <div className="space-y-2">
                {trendingSearches.map((search, index) => (
                  <button
                    key={search}
                    type="button"
                    onClick={() => handleSearch(search)}
                    className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/30"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {index + 1}
                    </span>
                    <span className="font-medium">{search}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-sm font-semibold text-muted-foreground">Mestá</h2>
              <div className="flex flex-wrap gap-2">
                {slovakCities.slice(0, 6).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleSearch(city)}
                    className="rounded-full bg-secondary px-3 py-1.5 text-sm transition-colors hover:bg-secondary/80"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <section className="mb-4">
              <CategoryChips
                categories={categories}
                selected={selectedCategories}
                onToggle={(cat) =>
                  setSelectedCategories((prev) =>
                    prev.includes(cat)
                      ? prev.filter((c) => c !== cat)
                      : [...prev, cat],
                  )
                }
              />
            </section>

            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {showResults
                  ? `${events.length} výsledkov`
                  : "Zadaj hľadaný výraz"}
              </span>
              <FilterSheet
                filters={filters}
                onFiltersChange={setFilters}
                activeCount={activeFiltersCount}
              />
            </div>

            {showResults ? (
              <div className="space-y-4">
                {(events as EventPublic[]).length === 0 ? (
                  <div className="py-12 text-center">
                    <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                    <p className="mb-2 text-lg font-medium">Žiadne výsledky</p>
                    <p className="text-muted-foreground">
                      Skúste zmeniť hľadaný výraz alebo filtre
                    </p>
                  </div>
                ) : (
                  (events as EventPublic[]).map((event) => (
                    <EventCard key={event.id} event={event} isSaved={event.isSaved} />
                  ))
                )}
              </div>
            ) : (
              <div className="py-12 text-center">
                <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <p className="mb-2 text-lg font-medium">Objavuj eventy</p>
                <p className="text-muted-foreground">
                  Použi vyhľadávanie alebo vyber kategóriu
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
