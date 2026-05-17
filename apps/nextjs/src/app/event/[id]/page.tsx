"use client";

import { use, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Share2,
  Sparkles,
  Star,
  Ticket,
  Users,
} from "lucide-react";
import { notFound } from "next/navigation";

import {
  formatFullEventDate,
  type EventPublic,
} from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Badge } from "@cokdekam/ui/badge";
import { Button } from "@cokdekam/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@cokdekam/ui/avatar";

import { EventCard } from "~/components/events/event-card";
import { useTRPC } from "~/trpc/react";

function categoryLabel(category: string) {
  if (category === "jedlo-pitie") return "Jedlo a pitie";
  if (category === "nocny-zivot") return "Nočný život";
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const { data: event, isLoading } = useQuery(trpc.event.getById.queryOptions({ id }));

  const { data: similarEvents = [] } = useQuery({
    ...trpc.event.related.queryOptions({ id }),
    enabled: Boolean(event),
  });

  const recordView = useMutation(trpc.event.recordView.mutationOptions());

  useEffect(() => {
    if (event) {
      recordView.mutate({ id: event.id });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event?.id]);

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

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Načítavam event...</p>
      </div>
    );
  }

  if (!event) {
    notFound();
  }

  const ev = event as EventPublic & { isSaved?: boolean };
  const imageUrl =
    ev.imageUrl ??
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80";

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: ev.title,
          text: ev.shortDescription,
          url: window.location.href,
        });
      } catch {
        /* cancelled */
      }
    }
  };

  const toggleSave = () => {
    if (ev.isSaved) {
      unsaveMutation.mutate({ eventId: ev.id });
    } else {
      saveMutation.mutate({ eventId: ev.id });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="relative h-[300px] md:h-[400px]">
        <Image src={imageUrl} alt={ev.title} fill className="object-cover" priority unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <Link href="/">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Späť</span>
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-10 w-10 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50",
                ev.isSaved ? "text-primary" : "text-white",
              )}
              onClick={toggleSave}
            >
              <Heart className={cn("h-5 w-5", ev.isSaved && "fill-current")} />
              <span className="sr-only">Uložiť</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
              onClick={() => void handleShare()}
            >
              <Share2 className="h-5 w-5" />
              <span className="sr-only">Zdieľať</span>
            </Button>
          </div>
        </div>

        {ev.isPromoted ? (
          <div className="absolute bottom-4 left-4">
            {ev.promotionType === "spotlight" ? (
              <Badge className="gap-1 bg-primary text-primary-foreground">
                <Sparkles className="h-3 w-3" />
                Spotlight
              </Badge>
            ) : null}
            {ev.promotionType === "featured" ? (
              <Badge className="gap-1 bg-amber-500 text-white">
                <Star className="h-3 w-3 fill-current" />
                Odporúčané
              </Badge>
            ) : null}
          </div>
        ) : null}
      </div>

      <main className="container relative z-10 mx-auto -mt-8 max-w-2xl px-4">
        <div className="rounded-t-3xl border border-border bg-card p-6">
          <div className="mb-3 flex items-center gap-2">
            <Badge variant="outline">{categoryLabel(ev.category)}</Badge>
            {ev.isFree ? (
              <Badge className="border-0 bg-green-500 text-white">Zadarmo</Badge>
            ) : null}
          </div>

          <h1 className="mb-4 text-balance text-2xl font-bold">{ev.title}</h1>

          <div className="mb-6 space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">
                  {formatFullEventDate(ev.date, ev.time, ev.endTime ?? undefined)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{ev.time}</p>
                {ev.endTime ? (
                  <p className="text-sm text-muted-foreground">do {ev.endTime}</p>
                ) : null}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{ev.venue}</p>
                <p className="text-sm text-muted-foreground">{ev.address}</p>
              </div>
            </div>
            {ev.attendees ? (
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">
                    {ev.attendees.toLocaleString("sk-SK")}+ záujemcov
                  </p>
                  <p className="text-sm text-muted-foreground">Očakávaná účasť</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mb-6 flex items-center justify-between rounded-xl bg-secondary p-4">
            <div>
              <p className="text-sm text-muted-foreground">Cena</p>
              <p className="text-xl font-bold text-primary">{ev.price}</p>
            </div>
            {ev.ticketUrl ? (
              <Button asChild className="gap-2">
                <a href={ev.ticketUrl} target="_blank" rel="noopener noreferrer">
                  <Ticket className="h-4 w-4" />
                  Kúpiť lístok
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            ) : (
              <Button className="gap-2" disabled>
                <Ticket className="h-4 w-4" />
                Viac info
              </Button>
            )}
          </div>

          <div className="mb-6">
            <h2 className="mb-2 font-semibold">O evente</h2>
            <p className="leading-relaxed text-muted-foreground">{ev.description}</p>
          </div>

          {ev.tags && ev.tags.length > 0 ? (
            <div className="mb-6 flex flex-wrap gap-2">
              {ev.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          ) : null}

          <div className="mb-6">
            <h2 className="mb-2 font-semibold">Kde nás nájdete</h2>
            <div className="flex h-[180px] items-center justify-center rounded-xl border border-border bg-muted">
              <div className="text-center">
                <MapPin className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">{ev.venue}</p>
                <p className="text-xs text-muted-foreground">{ev.city}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="mb-3 font-semibold">Organizátor</h2>
            <div className="flex items-center gap-3 rounded-xl bg-secondary p-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={ev.organizerLogo ?? undefined} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {ev.organizerName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{ev.organizerName}</p>
              </div>
            </div>
          </div>

          {similarEvents.length > 0 ? (
            <div>
              <h2 className="mb-3 font-semibold">Podobné eventy</h2>
              <div className="space-y-3">
                {(similarEvents as EventPublic[]).map((e) => (
                  <EventCard key={e.id} event={e} variant="compact" />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
