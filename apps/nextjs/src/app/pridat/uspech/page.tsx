"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";

import { Button } from "@cokdekam/ui/button";

export default function AddEventSuccessPage() {
  const [eventId, setEventId] = useState<string | null>(null);

  useEffect(() => {
    setEventId(sessionStorage.getItem("cokdekam-last-event-id"));
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <main className="container mx-auto max-w-2xl px-4 py-12">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>

          <h1 className="mb-2 text-2xl font-bold">Event bol publikovaný!</h1>
          <p className="mb-8 text-muted-foreground">
            Tvoj event je teraz viditeľný pre všetkých používateľov.
          </p>

          <div className="mb-8 space-y-4">
            {eventId ? (
              <Button asChild className="h-12 w-full gap-2">
                <Link href={`/event/${eventId}`}>
                  Zobraziť event
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button asChild className="h-12 w-full gap-2">
                <Link href="/">
                  Prejsť na domov
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}

            <Button asChild variant="outline" className="h-12 w-full gap-2">
              <Link href="/pridat/promovat">
                <Sparkles className="h-4 w-4" />
                Propagovať event
              </Link>
            </Button>
          </div>

          <div className="rounded-xl bg-secondary p-4">
            <p className="text-sm text-muted-foreground">
              Tip: Propagovaný event má až 5x väčší dosah a zobrazuje sa na popredných
              miestach.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
