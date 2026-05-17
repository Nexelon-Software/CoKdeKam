import type { BetterAuthClientPlugin } from "better-auth/client";

import type { passwordlessEmail } from "./passwordless-email";

export const passwordlessEmailClient = () => {
  console.log("passwordlessEmailClient -------------------");
  return {
    id: "passwordless-email",
    $InferServerPlugin: {} as ReturnType<typeof passwordlessEmail>,
  } satisfies BetterAuthClientPlugin;
};
