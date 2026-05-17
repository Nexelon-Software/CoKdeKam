"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Heart, MapPin, Sparkles, Star } from "lucide-react";

import type { EventPublic } from "@cokdekam/validators";
import { formatEventDate } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Badge } from "@cokdekam/ui/badge";
import { Button } from "@cokdekam/ui/button";

function categoryLabel(category: string) {
  if (category === "jedlo-pitie") return "Jedlo a pitie";
  if (category === "nocny-zivot") return "Nočný život";
  return category.charAt(0).toUpperCase() + category.slice(1);
}

interface EventCardProps {
  event: EventPublic;
  variant?: "default" | "featured" | "compact";
  className?: string;
  onSave?: (eventId: string) => void;
  isSaved?: boolean;
}

export function EventCard({
  event,
  variant = "default",
  className,
  onSave,
  isSaved = false,
}: EventCardProps) {
  const imageUrl = event.imageUrl ?? "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80";

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSave?.(event.id);
  };

  if (variant === "featured") {
    return (
      <Link href={`/event/${event.id}`} className="block">
        <article className={cn("group relative h-[360px] min-w-[280px] overflow-hidden rounded-2xl", className)}>
          <Image src={imageUrl} alt={event.title} fill className="object-cover transition-transform group-hover:scale-105" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          {event.isPromoted && event.promotionType === "spotlight" && (
            <Badge className="absolute left-3 top-3 gap-1 bg-primary text-primary-foreground">
              <Sparkles className="h-3 w-3" /> Spotlight
            </Badge>
          )}
          <Button variant="ghost" size="icon" className={cn("absolute right-3 top-3 h-9 w-9 rounded-full bg-black/30", isSaved && "text-primary")} onClick={handleSaveClick}>
            <Heart className={cn("h-5 w-5", isSaved && "fill-current")} />
          </Button>
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="mb-2 line-clamp-2 text-lg font-bold">{event.title}</h3>
            <p className="text-sm text-white/80">{formatEventDate(event.date, event.time)} · {event.city}</p>
            <p className="mt-2 font-semibold">{event.price}</p>
          </div>
        </article>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/event/${event.id}`} className="block">
        <article className={cn("flex gap-3 rounded-xl border bg-card p-3 hover:border-primary/30", className)}>
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
            <Image src={imageUrl} alt={event.title} fill className="object-cover" unoptimized />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-1 text-sm font-semibold">{event.title}</h3>
            <p className="text-xs text-muted-foreground">{formatEventDate(event.date, event.time)}</p>
            <p className="mt-1 text-xs font-medium text-primary">{event.price}</p>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/event/${event.id}`} className="block">
      <article className={cn("group overflow-hidden rounded-xl border bg-card hover:shadow-lg", className)}>
        <div className="relative aspect-[16/10]">
          <Image src={imageUrl} alt={event.title} fill className="object-cover group-hover:scale-105 transition-transform" unoptimized />
          <Button variant="ghost" size="icon" className="absolute right-2 top-2 h-8 w-8 rounded-full bg-black/30 text-white" onClick={handleSaveClick}>
            <Heart className={cn("h-4 w-4", isSaved && "fill-primary text-primary")} />
          </Button>
        </div>
        <div className="p-4">
          <Badge variant="outline" className="mb-2 text-xs">{categoryLabel(event.category)}</Badge>
          <h3 className="mb-1 line-clamp-2 font-semibold">{event.title}</h3>
          <p className="mb-2 line-clamp-1 text-sm text-muted-foreground">{event.shortDescription}</p>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{formatEventDate(event.date)} · {event.city}</span>
            <span className="font-semibold">{event.price}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}


