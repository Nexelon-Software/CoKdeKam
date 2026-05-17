import { Suspense } from "react";

import { ResetPasswordClient } from "./ResetPasswordClient";

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center px-4">
          Načítavam...
        </div>
      }
    >
      <ResetPasswordClient />
    </Suspense>
  );
}
