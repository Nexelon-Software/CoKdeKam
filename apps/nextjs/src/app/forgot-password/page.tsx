"use client";

import type React from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, KeyRound } from "lucide-react";

import { Alert, AlertDescription } from "@cokdekam/ui/alert";
import { Button } from "@cokdekam/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@cokdekam/ui/card";
import { Input } from "@cokdekam/ui/input";
import { Label } from "@cokdekam/ui/label";

import { authClient } from "~/auth/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const redirectTo = useMemo(() => {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}/reset-password`;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatus("loading");

    try {
      const { error: requestError } = await authClient.requestPasswordReset({
        email,
        redirectTo,
      });

      if (requestError) {
        // Still show the generic success message to avoid email enumeration.
        setStatus("sent");
        return;
      }

      setStatus("sent");
    } catch {
      setError("Nepodarilo sa odoslať žiadosť. Skúste to prosím znova.");
      setStatus("idle");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary p-3">
              <KeyRound className="h-6 w-6 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">Zabudnuté heslo</CardTitle>
          <CardDescription>
            Zadajte svoj e-mail a pošleme vám odkaz na obnovenie hesla.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {status !== "sent" ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={status === "loading"}
              >
                {status === "loading"
                  ? "Odosielam..."
                  : "Poslať odkaz na obnovenie"}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                <Link href="/login" className="underline underline-offset-4">
                  Späť na prihlásenie
                </Link>
              </div>
            </form>
          ) : (
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>
                Ak účet existuje, poslali sme vám e-mail s odkazom na obnovenie
                hesla.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
