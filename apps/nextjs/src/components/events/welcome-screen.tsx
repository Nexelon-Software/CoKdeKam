"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";

import { cn } from "@cokdekam/ui";
import { Button } from "@cokdekam/ui/button";

import { Logo } from "~/components/events/logo";

interface WelcomeScreenProps {
  onComplete: () => void;
}

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [step, setStep] = useState(0);
  const [locationGranted, setLocationGranted] = useState(false);

  const handleLocationRequest = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.geolocation) {
        await new Promise<void>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            () => resolve(),
            () => reject(),
            { timeout: 5000 },
          );
        });
      }
      setLocationGranted(true);
      setTimeout(() => setStep(1), 500);
    } catch {
      setStep(1);
    }
  };

  const handleComplete = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cokdekam-onboarded", "true");
    }
    onComplete();
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        {step === 0 ? (
          <div className="w-full max-w-sm text-center">
            <div className="mb-8">
              <Logo className="text-2xl" />
              <p className="mt-2 text-muted-foreground">Objavuj lokálne eventy</p>
            </div>

            <div className="relative mx-auto mb-8 h-64 w-64">
              <div className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20" />
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-card shadow-xl">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-10 w-10 text-primary" />
                  </div>
                  <p className="px-4 text-sm text-muted-foreground">
                    Nájdi koncerty, festivaly a ďalšie udalosti vo svojom okolí
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                size="lg"
                className="h-14 w-full gap-2 text-base"
                onClick={() => void handleLocationRequest()}
                disabled={locationGranted}
              >
                {locationGranted ? (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Lokalita povolená
                  </>
                ) : (
                  <>
                    <MapPin className="h-5 w-5" />
                    Povoliť prístup k polohe
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground">
                Potrebujeme tvoju polohu, aby sme ti ukázali eventy v okolí
              </p>

              <Button variant="ghost" className="text-sm" onClick={() => setStep(1)}>
                Preskočiť
              </Button>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-sm text-center">
            <div className="mb-8">
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary">
                <Sparkles className="h-12 w-12 text-primary-foreground" />
              </div>
              <h2 className="mb-2 text-2xl font-bold">Vitaj!</h2>
              <p className="text-muted-foreground">
                Si pripravený/á objavovať najlepšie eventy na Slovensku
              </p>
            </div>

            <div className="mb-8 space-y-4 text-left">
              {[
                { title: "Objavuj", desc: "Koncerty, festivaly, šport a viac" },
                { title: "Ukladaj", desc: "Vytvor si zoznam obľúbených eventov" },
                { title: "Zdieľaj", desc: "Pozvi priateľov na eventy" },
              ].map((feature, i) => (
                <div
                  key={feature.title}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="h-14 w-full gap-2 text-base"
              onClick={handleComplete}
            >
              Začať objavovať
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>

      <div className="relative z-10 flex justify-center gap-2 pb-8">
        {[0, 1].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStep(s)}
            className={cn(
              "h-2 rounded-full transition-all",
              step === s ? "w-8 bg-primary" : "w-2 bg-muted",
            )}
          />
        ))}
      </div>
    </div>
  );
}
