"use client";

import type React from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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

export function ResetPasswordClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const errorParam = searchParams.get("error");

  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState<string | null>(null);

  const isTokenInvalid = useMemo(() => {
    return errorParam?.toUpperCase() === "INVALID_TOKEN";
  }, [errorParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError("Chýba token pre obnovenie hesla.");
      return;
    }

    if (!password || !repeatPassword) {
      setError("Prosím vyplňte všetky polia.");
      return;
    }

    if (password !== repeatPassword) {
      setError("Heslá sa nezhodujú.");
      return;
    }

    setStatus("loading");
    try {
      const { error: resetError } = await authClient.resetPassword({
        token,
        newPassword: password,
      });

      if (resetError) {
        setError(
          "Odkaz na obnovenie hesla je neplatný alebo vypršal. Požiadajte o nový.",
        );
        setStatus("idle");
        return;
      }

      setStatus("success");
      // Give the user a moment to read the success state, then go to login.
      setTimeout(() => {
        router.push("/login");
      }, 800);
    } catch {
      setError("Nepodarilo sa obnoviť heslo. Skúste to prosím znova.");
      setStatus("idle");
    }
  };

  const blockingMessage = useMemo(() => {
    if (isTokenInvalid) {
      return "Odkaz na obnovenie hesla je neplatný alebo vypršal. Požiadajte o nový.";
    }
    if (!token) {
      return "Chýba token pre obnovenie hesla.";
    }
    return null;
  }, [isTokenInvalid, token]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary p-3">
              <KeyRound className="h-6 w-6 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">Obnovenie hesla</CardTitle>
          <CardDescription>Nastavte si nové heslo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {blockingMessage ? (
            <>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{blockingMessage}</AlertDescription>
              </Alert>
              <div className="text-center text-sm text-muted-foreground">
                <Link
                  href="/forgot-password"
                  className="underline underline-offset-4"
                >
                  Požiadať o nový odkaz
                </Link>
              </div>
            </>
          ) : status === "success" ? (
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>
                Heslo bolo úspešne zmenené. Presmerovávame na prihlásenie...
              </AlertDescription>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Nové heslo</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="repeatPassword">Zopakujte nové heslo</Label>
                <Input
                  id="repeatPassword"
                  type="password"
                  placeholder="********"
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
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
                {status === "loading" ? "Ukladám..." : "Zmeniť heslo"}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                <Link href="/login" className="underline underline-offset-4">
                  Späť na prihlásenie
                </Link>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
