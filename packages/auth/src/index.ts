import type { BetterAuthOptions } from "better-auth";
import { expo } from "@better-auth/expo";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "@cokdekam/db/client";

import { env } from "../env";
import { sendVerificationEmail as sendResendVerificationEmail } from "./email/sendVerificationEmail";
import { logAuthEmailCallbackError } from "./logging/logAuthEmailEvent";
import { passwordlessEmail } from "./plugins/passwordless-email";

export { passwordlessEmailClient } from "./client";

export function initAuth(options: {
  baseUrl: string;
  productionUrl: string;
  secret: string | undefined;

  googleClientId: string;
  googleClientSecret: string;
  resendApiKey?: string;
  emailFrom?: string;
}) {
  const config = {
    database: drizzleAdapter(db, {
      provider: "pg",
    }),
    baseURL: options.baseUrl,
    secret: options.secret,
    session: {
      cookieCache: {
        enabled: false,
        //maxAge: 60 * 60 * 24 * 7, // 7 days
      },
    },
    plugins: [
      expo(),
      // Only enable passwordless email in development mode
      ...(env.NODE_ENV === "development" ? [passwordlessEmail()] : []),
    ],
    emailVerification: {
      sendOnSignUp: true,
      sendVerificationEmail: async ({ user, url }, _request) => {
        try {
          // Better Auth bakes the client-supplied callbackURL (e.g. the Expo
          // route "/(tabs)/profile") into the link. That path 404s on the web,
          // so override it to a Next.js feedback page that handles both
          // success and ?error=... outcomes.
          const verifyUrl = new URL(url);
          verifyUrl.searchParams.set("callbackURL", "/verify-email");
          const finalUrl = verifyUrl.toString();

          await sendResendVerificationEmail(
            {
              to: user.email,
              subject: "Overte svoju e-mailovú adresu",
              html: `Kliknite na odkaz pre overenie e-mailu: <a href="${finalUrl}">${finalUrl}</a>`,
              url: finalUrl,
            },
            options.resendApiKey,
            options.emailFrom,
            "verification",
            { userId: user.id },
          );
        } catch (err) {
          logAuthEmailCallbackError({
            channel: "verification",
            userId: user.id,
            message: err instanceof Error ? err.message : String(err),
          });
        }
      },
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      sendResetPassword: async ({ user, url }, _request) => {
        try {
          await sendResendVerificationEmail(
            {
              to: user.email,
              subject: "Obnovenie hesla",
              html: `Kliknite na odkaz na obnovenie hesla: <a href="${url}">${url}</a>`,
              url,
            },
            options.resendApiKey,
            undefined, // reset ignores EMAIL_FROM
            "password_reset",
            { userId: user.id },
          );
        } catch (err) {
          logAuthEmailCallbackError({
            channel: "password_reset",
            userId: user.id,
            message: err instanceof Error ? err.message : String(err),
          });
        }
      },
    },
    socialProviders: {
      google: {
        prompt: "select_account",
        clientId: options.googleClientId,
        clientSecret: options.googleClientSecret,
        redirectURI: `${options.baseUrl}/api/auth/callback/google`,
      },
    },
    trustedOrigins: [
      "cokdekam://",
      "exp://",
      "https://cokdekam.sk",
      "https://www.cokdekam.sk",

      ...(env.NODE_ENV === "development"
        ? [
            // Use prefix matching - Better Auth may not support wildcards
            "exp://", // Trust all Expo development URLs (prefix match)
            "http://localhost:8081",
            "http://localhost:3000",
            "http://127.0.0.1:3000",
          ]
        : []),
    ],
  } satisfies BetterAuthOptions;

  return betterAuth(config);
}

export type Auth = ReturnType<typeof initAuth>;
export type Session = Auth["$Infer"]["Session"];
