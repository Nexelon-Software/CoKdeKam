import "server-only";

import { cache } from "react";
import { headers } from "next/headers";

import { initAuth } from "@cokdekam/auth";
import { logAuthConfig } from "@cokdekam/auth/logging";

import { env } from "~/env";

const baseUrl =
  env.NODE_ENV === "production"
    ? `https://cokdekam.sk`
    : env.NEXT_PUBLIC_SERVER_URL;

const productionUrl = `https://cokdekam.sk`;

export const auth = initAuth({
  baseUrl: env.NODE_ENV === "production" ? productionUrl : baseUrl,
  productionUrl: productionUrl, // Always use production URL for OAuth redirects (required by OAuth providers)
  secret: env.AUTH_SECRET,
  googleClientId: env.GOOGLE_CLIENT_ID,
  googleClientSecret: env.GOOGLE_CLIENT_SECRET,
  resendApiKey: env.RESEND_API_KEY,
  emailFrom: env.EMAIL_FROM,
});

logAuthConfig({ resendConfigured: Boolean(env.RESEND_API_KEY) });

export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});
