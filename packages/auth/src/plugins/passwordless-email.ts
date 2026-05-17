import { randomUUID } from "crypto";
import type { BetterAuthPlugin } from "better-auth/types";
import { createAuthEndpoint } from "better-auth/api";
import { setCookieCache, setSessionCookie } from "better-auth/cookies";
import { APIError } from "better-call";
import * as z from "zod/v4";

import { db } from "@cokdekam/db/client";
import { user } from "@cokdekam/db/schema";

/**
 * Custom Better Auth plugin for passwordless email sign-in
 * This allows users to sign in with just their email address (no password required)
 * Signs in existing users, with optional account creation when allowed
 */
export function passwordlessEmail() {
  return {
    id: "passwordless-email",
    endpoints: {
      /**
       * ### Endpoint
       *
       * POST `/passwordless-signin`
       *
       * ### API Methods
       *
       * **server:**
       * `auth.api.passwordlessSignIn`
       *
       * **client:**
       * `authClient.passwordlessEmail`
       */
      passwordlessSignIn: createAuthEndpoint(
        "/passwordless-email",
        {
          method: "POST",
          requireHeaders: true,
          body: z.object({
            email: z.string().email("Invalid email address").meta({
              description: "Email address of the user to sign in",
            }),
            allowCreate: z.boolean().optional().meta({
              description: "Create a new user if none exists",
            }),
            name: z.string().min(1).optional().meta({
              description: "Display name for new user creation",
            }),
          }),
          metadata: {
            openapi: {
              description:
                "Sign in with email (passwordless). Optionally creates a user if allowed.",
              responses: {
                200: {
                  description: "Success",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          token: {
                            type: "string",
                            description:
                              "Session token for the authenticated session",
                          },
                          user: {
                            $ref: "#/components/schemas/User",
                          },
                        },
                        required: ["token", "user"],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        async (ctx) => {
          const { email, allowCreate, name } = ctx.body;
          const normalizedEmail = email.toLowerCase();

          // Find user by email using the database directly
          let foundUser = await db.query.user.findFirst({
            where: (users, { eq }) => eq(users.email, normalizedEmail),
          });

          // Create a new user only when explicitly allowed
          if (!foundUser && allowCreate) {
            const trimmedName = name?.trim();
            if (!trimmedName) {
              throw new APIError("BAD_REQUEST", {
                message: "Name is required to create an account",
              });
            }

            const newUserId = randomUUID();
            await db.insert(user).values({
              id: newUserId,
              name: trimmedName,
              email: normalizedEmail,
              emailVerified: false,
            });

            foundUser = await db.query.user.findFirst({
              where: (users, { eq }) => eq(users.id, newUserId),
            });
          }

          if (!foundUser) {
            throw new APIError("NOT_FOUND", {
              message: "User not found",
            });
          }

          // Create a session for the user using Better Auth's internal adapter
          // This creates a session that matches Better Auth's format exactly
          const session = await ctx.context.internalAdapter.createSession(
            foundUser.id,
            ctx,
          );

          // Set the session cookie - this must be done before returning the response
          // The cookie will be available for subsequent requests and can be read by authApi.getSession()
          await setSessionCookie(ctx, {
            session,
            user: foundUser,
          });

          // Also set cookie cache if enabled (Better Auth uses this for session validation)
          // This ensures the session can be properly validated by authApi.getSession()
          await setCookieCache(
            ctx,
            {
              session,
              user: foundUser,
            },
            false,
          );

          return ctx.json({
            token: session.token,
            user: {
              id: foundUser.id,
              email: foundUser.email,
              name: foundUser.name,
              emailVerified: foundUser.emailVerified,
              image: foundUser.image,
              createdAt: foundUser.createdAt,
              updatedAt: foundUser.updatedAt,
            },
          });
        },
      ),
    },
  } satisfies BetterAuthPlugin;
}
