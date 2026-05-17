"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowLeft,
  Check,
  Eye,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

import { promotionPlans } from "@cokdekam/validators";
import { cn } from "@cokdekam/ui";
import { Badge } from "@cokdekam/ui/badge";
import { Button } from "@cokdekam/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@cokdekam/ui/card";
import { toast } from "@cokdekam/ui/toast";

import { useTRPC } from "~/trpc/react";

const planIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  basic: Check,
  top: TrendingUp,
  featured: Star,
  spotlight: Sparkles,
};

const planColors: Record<string, string> = {
  basic: "border-border",
  top: "border-blue-500",
  featured: "border-amber-500",
  spotlight: "border-primary",
};

export default function PromotionPage() {
  const trpc = useTRPC();
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [eventId, setEventId] = useState<string | null>(null);

  useEffect(() => {
    setEventId(sessionStorage.getItem("cokdekam-last-event-id"));
  }, []);

  const applyPromotion = useMutation(
    trpc.event.applyPromotion.mutationOptions({
      onSuccess: () => {
        toast.success("Propagácia bola aktivovaná");
        router.push("/dashboard");
      },
      onError: (err) => {
        toast.error(err.message);
      },
    }),
  );

  const handleContinue = () => {
    if (!eventId || !selectedPlan || selectedPlan === "basic") return;
    applyPromotion.mutate({
      eventId,
      planId: selectedPlan as "basic" | "top" | "featured" | "spotlight",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="flex h-14 items-center">
            <Link href="/pridat">
              <Button variant="ghost" size="icon" className="mr-2">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Späť</span>
              </Button>
            </Link>
            <h1 className="text-lg font-semibold">Propagácia eventu</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-6">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Zap className="h-8 w-8 text-primary" />
          </div>
          <h2 className="mb-2 text-2xl font-bold">Zvýš dosah svojho eventu</h2>
          <p className="text-muted-foreground">
            Propagovaný event má až 5x väčší dosah a zobrazuje sa na popredných miestach.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-border bg-card p-4 text-center">
            <Eye className="mx-auto mb-2 h-5 w-5 text-primary" />
            <p className="text-2xl font-bold">5x</p>
            <p className="text-xs text-muted-foreground">viac zobrazení</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 text-center">
            <Users className="mx-auto mb-2 h-5 w-5 text-primary" />
            <p className="text-2xl font-bold">3x</p>
            <p className="text-xs text-muted-foreground">viac kliknutí</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 text-center">
            <TrendingUp className="mx-auto mb-2 h-5 w-5 text-primary" />
            <p className="text-2xl font-bold">Top</p>
            <p className="text-xs text-muted-foreground">pozícia</p>
          </div>
        </div>

        <div className="mb-8 space-y-4">
          {promotionPlans.map((plan) => {
            const Icon = planIcons[plan.id] ?? Check;
            const isSelected = selectedPlan === plan.id;

            return (
              <Card
                key={plan.id}
                className={cn(
                  "cursor-pointer transition-all",
                  isSelected && "ring-2 ring-primary",
                  "isPopular" in plan && plan.isPopular && "border-2",
                  planColors[plan.id],
                )}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                          {plan.name}
                          {"isPopular" in plan && plan.isPopular ? (
                            <Badge className="bg-primary text-xs text-primary-foreground">
                              Obľúbený
                            </Badge>
                          ) : null}
                        </CardTitle>
                        <CardDescription>{plan.duration}</CardDescription>
                      </div>
                    </div>
                    <p className="text-2xl font-bold">
                      {plan.price === 0 ? "Zadarmo" : `${plan.price}€`}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 shrink-0 text-green-500" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <div
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2",
                      isSelected ? "border-primary bg-primary" : "border-border",
                    )}
                  >
                    {isSelected ? (
                      <Check className="h-3 w-3 text-primary-foreground" />
                    ) : null}
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="sticky bottom-20 bg-background pt-4 md:bottom-4">
          <Button
            className="h-12 w-full"
            disabled={
              !selectedPlan ||
              selectedPlan === "basic" ||
              !eventId ||
              applyPromotion.isPending
            }
            onClick={handleContinue}
          >
            {selectedPlan === "basic"
              ? "Základný plán je zadarmo"
              : selectedPlan
                ? `Pokračovať s ${promotionPlans.find((p) => p.id === selectedPlan)?.name}`
                : "Vyber plán"}
          </Button>
        </div>
      </main>
    </div>
  );
}
