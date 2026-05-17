import { Suspense } from "react";

import { VerifyEmailClient } from "./VerifyEmailClient";

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center px-4">
          Načítavam...
        </div>
      }
    >
      <VerifyEmailClient />
    </Suspense>
  );
}
