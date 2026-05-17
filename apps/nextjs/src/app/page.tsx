"use client";

import { useEffect, useState } from "react";

import { HomeScreen } from "~/components/events/home-screen";
import { WelcomeScreen } from "~/components/events/welcome-screen";

export default function HomePage() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const hasOnboarded = localStorage.getItem("cokdekam-onboarded");
    if (hasOnboarded) {
      setShowWelcome(false);
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-xl font-bold">
          <span className="text-primary">Čo?</span>
          <span className="mx-0.5 text-foreground">Kde?</span>
          <span className="text-primary">Kam?</span>
        </div>
      </div>
    );
  }

  if (showWelcome) {
    return <WelcomeScreen onComplete={() => setShowWelcome(false)} />;
  }

  return <HomeScreen />;
}
