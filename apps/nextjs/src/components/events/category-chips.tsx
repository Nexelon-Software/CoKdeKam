"use client";

import { useEffect, useRef } from "react";
import {
  Briefcase,
  Dumbbell,
  Moon,
  Music,
  Tent,
  Theater,
  Users,
  Utensils,
} from "lucide-react";

import type { EventCategory } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";

const categoryIcons: Record<
  EventCategory,
  React.ComponentType<{ className?: string }>
> = {
  koncerty: Music,
  festivaly: Tent,
  "jedlo-pitie": Utensils,
  rodina: Users,
  sport: Dumbbell,
  biznis: Briefcase,
  kultura: Theater,
  "nocny-zivot": Moon,
};

const categoryColors: Record<EventCategory, string> = {
  koncerty: "bg-pink-100 text-pink-700 border-pink-200",
  festivaly: "bg-purple-100 text-purple-700 border-purple-200",
  "jedlo-pitie": "bg-orange-100 text-orange-700 border-orange-200",
  rodina: "bg-green-100 text-green-700 border-green-200",
  sport: "bg-blue-100 text-blue-700 border-blue-200",
  biznis: "bg-slate-100 text-slate-700 border-slate-200",
  kultura: "bg-amber-100 text-amber-700 border-amber-200",
  "nocny-zivot": "bg-indigo-100 text-indigo-700 border-indigo-200",
};

const categoryColorsActive: Record<EventCategory, string> = {
  koncerty: "bg-pink-600 text-white border-pink-600",
  festivaly: "bg-purple-600 text-white border-purple-600",
  "jedlo-pitie": "bg-orange-600 text-white border-orange-600",
  rodina: "bg-green-600 text-white border-green-600",
  sport: "bg-blue-600 text-white border-blue-600",
  biznis: "bg-slate-600 text-white border-slate-600",
  kultura: "bg-amber-600 text-white border-amber-600",
  "nocny-zivot": "bg-indigo-600 text-white border-indigo-600",
};

interface CategoryChipsProps {
  categories: readonly { id: EventCategory; label: string }[];
  selected: EventCategory[];
  onToggle: (category: EventCategory) => void;
  className?: string;
}

export function CategoryChips({
  categories,
  selected,
  onToggle,
  className,
}: CategoryChipsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && selected.length > 0) {
      const activeIndex = categories.findIndex((c) => selected.includes(c.id));
      if (activeIndex > 0) {
        scrollRef.current.scrollTo({ left: activeIndex * 100, behavior: "smooth" });
      }
    }
  }, [selected, categories]);

  return (
    <div
      ref={scrollRef}
      className={cn(
        "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide",
        className,
      )}
    >
      {categories.map((category) => {
        const Icon = categoryIcons[category.id];
        const isActive = selected.includes(category.id);

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onToggle(category.id)}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all hover:scale-105 active:scale-95",
              isActive
                ? categoryColorsActive[category.id]
                : categoryColors[category.id],
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
