"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, MailCheck } from "lucide-react";

import { Alert, AlertDescription } from "@cokdekam/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@cokdekam/ui/card";

export function VerifyEmailClient() {
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");
  const hasError = Boolean(errorParam);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary p-3">
              <MailCheck className="h-6 w-6 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">
            {hasError ? "Overenie zlyhalo" : "E-mail overený"}
          </CardTitle>
          <CardDescription>
            {hasError
              ? "Odkaz na overenie e-mailu je neplatný alebo vypršal."
              : "Vašu e-mailovú adresu sme úspešne overili."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {hasError ? (
            <>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Skúste sa prihlásiť znova alebo si vyžiadajte nový overovací
                  odkaz.
                </AlertDescription>
              </Alert>
              <div className="text-center text-sm text-muted-foreground">
                <Link href="/login" className="underline underline-offset-4">
                  Späť na prihlásenie
                </Link>
              </div>
            </>
          ) : (
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>
                Teraz sa môžete prihlásiť v aplikácii.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
