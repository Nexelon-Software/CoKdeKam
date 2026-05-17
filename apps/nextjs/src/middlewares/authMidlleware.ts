import type { NextFetchEvent, NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

import type { CustomMiddleware } from "./chain";

// import { i18n, type Locale } from "~/language/i18n.config";

const publicPaths = [
  "/login",
  "/",
  "/quickAccess",
  "/forgot-password",
  "/reset-password",
];

/*export function getPublicRoutes(publicPaths: string[], locales: Locale[]) {
  let publicPathsWithLocale = [...publicPaths];

  publicPaths.forEach((route) => {
    locales.forEach(
      (locale) =>
        (publicPathsWithLocale = [
          ...publicPathsWithLocale,
          `/${locale}${route}`,
        ]),
    );
  });

  return publicPathsWithLocale;
}*/

export function withAuthMiddleware(middleware: CustomMiddleware) {
  return async (request: NextRequest, event: NextFetchEvent) => {
    const pathname = request.nextUrl.pathname;

    // Create a response object to pass down the chain
    const response = NextResponse.next();

    const sessionCookie = getSessionCookie(request);

    /* const publicPathsWithLocale = getPublicRoutes(publicPaths, [
      ...i18n.locales,
    ]); */

    if (!sessionCookie && !publicPaths.includes(pathname)) {
      const signInUrl = new URL("/login", request.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      console.log("Redirecting to sign in:", signInUrl);
      return NextResponse.redirect(signInUrl);
    }

    return middleware(request, event, response);
  };
}
