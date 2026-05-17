"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import type { EventCategory } from "@cokdekam/validators";
import { categories, slovakCities } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";
import { Checkbox } from "@cokdekam/ui/checkbox";
import { Label } from "@cokdekam/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@cokdekam/ui/sheet";

export type EventFilters = {
  categories: EventCategory[];
  cities: string[];
  dateRange: "dnes" | "zajtra" | "vikend" | "tyzden" | "mesiac" | "vsetko";
  priceRange: "vsetko" | "zadarmo" | "platene";
  location: "indoor" | "outdoor" | "vsetko";
  distance?: number;
};

const dateOptions = [
  { value: "vsetko" as const, label: "Všetky dátumy" },
  { value: "dnes" as const, label: "Dnes" },
  { value: "zajtra" as const, label: "Zajtra" },
  { value: "vikend" as const, label: "Tento víkend" },
  { value: "tyzden" as const, label: "Tento týždeň" },
  { value: "mesiac" as const, label: "Tento mesiac" },
];

const priceOptions = [
  { value: "vsetko" as const, label: "Všetky ceny" },
  { value: "zadarmo" as const, label: "Len zadarmo" },
  { value: "platene" as const, label: "Platené" },
];

const locationOptions = [
  { value: "vsetko" as const, label: "Všetko" },
  { value: "indoor" as const, label: "Interiér" },
  { value: "outdoor" as const, label: "Exteriér" },
];

interface FilterSheetProps {
  filters: EventFilters;
  onFiltersChange: (filters: EventFilters) => void;
  activeCount?: number;
}

export function FilterSheet({
  filters,
  onFiltersChange,
  activeCount = 0,
}: FilterSheetProps) {
  const [open, setOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);

  const handleOpenChange = (next: boolean) => {
    if (next) setLocalFilters(filters);
    setOpen(next);
  };

  const handleCategoryToggle = (categoryId: EventCategory) => {
    const newCategories = localFilters.categories.includes(categoryId)
      ? localFilters.categories.filter((c) => c !== categoryId)
      : [...localFilters.categories, categoryId];
    setLocalFilters({ ...localFilters, categories: newCategories });
  };

  const handleCityToggle = (city: string) => {
    const newCities = localFilters.cities.includes(city)
      ? localFilters.cities.filter((c) => c !== city)
      : [...localFilters.cities, city];
    setLocalFilters({ ...localFilters, cities: newCities });
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    setOpen(false);
  };

  const handleReset = () => {
    const resetFilters: EventFilters = {
      categories: [],
      cities: [],
      dateRange: "vsetko",
      priceRange: "vsetko",
      location: "vsetko",
      distance: undefined,
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          Filtre
          {activeCount > 0 ? (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
              {activeCount}
            </span>
          ) : null}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
        <SheetHeader className="border-b pb-4 text-left">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl">Filtre</SheetTitle>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Resetovať
            </Button>
          </div>
        </SheetHeader>

        <div className="h-[calc(100%-140px)] space-y-6 overflow-y-auto py-4">
          <div>
            <Label className="mb-3 block text-sm font-semibold">Kategórie</Label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryToggle(category.id)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm transition-colors",
                    localFilters.categories.includes(category.id)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-3 block text-sm font-semibold">Dátum</Label>
            <div className="flex flex-wrap gap-2">
              {dateOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setLocalFilters({ ...localFilters, dateRange: option.value })
                  }
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm transition-colors",
                    localFilters.dateRange === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-3 block text-sm font-semibold">Mestá</Label>
            <div className="grid grid-cols-2 gap-2">
              {slovakCities.map((city) => (
                <label
                  key={city}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition-colors",
                    localFilters.cities.includes(city)
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <Checkbox
                    checked={localFilters.cities.includes(city)}
                    onCheckedChange={() => handleCityToggle(city)}
                  />
                  <span className="text-sm">{city}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-3 block text-sm font-semibold">Cena</Label>
            <div className="flex gap-2">
              {priceOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setLocalFilters({ ...localFilters, priceRange: option.value })
                  }
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2 text-sm transition-colors",
                    localFilters.priceRange === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-3 block text-sm font-semibold">Typ miesta</Label>
            <div className="flex gap-2">
              {locationOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setLocalFilters({ ...localFilters, location: option.value })
                  }
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2 text-sm transition-colors",
                    localFilters.location === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="safe-bottom absolute bottom-0 left-0 right-0 border-t bg-background p-4">
          <Button className="h-12 w-full" onClick={handleApply}>
            Zobraziť výsledky
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
