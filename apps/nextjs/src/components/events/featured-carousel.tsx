"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { EventPublic } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";

import { EventCard } from "~/components/events/event-card";

interface FeaturedCarouselProps {
  events: EventPublic[];
  title?: string;
  className?: string;
  onSave?: (eventId: string, isSaved?: boolean) => void;
}

export function FeaturedCarousel({
  events,
  title = "Odporúčané eventy",
  className,
  onSave,
}: FeaturedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    updateScrollButtons();
    const scrollEl = scrollRef.current;
    if (scrollEl) {
      scrollEl.addEventListener("scroll", updateScrollButtons);
      return () => scrollEl.removeEventListener("scroll", updateScrollButtons);
    }
  }, [events]);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  if (events.length === 0) return null;

  return (
    <section className={cn("relative", className)}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="hidden gap-1 md:flex">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Predchádzajúce</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Ďalšie</span>
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 scrollbar-hide"
      >
        {events.map((event) => (
          <div key={event.id} className="snap-start">
            <EventCard
              event={event}
              variant="featured"
              isSaved={event.isSaved}
              onSave={() => onSave?.(event.id, event.isSaved)}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-1.5 md:hidden">
        {events.map((_, index) => (
          <div
            key={index}
            className={cn(
              "h-1.5 rounded-full transition-all",
              index === 0 ? "w-4 bg-primary" : "w-1.5 bg-muted",
            )}
          />
        ))}
      </div>
    </section>
  );
}
