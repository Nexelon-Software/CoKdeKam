import type { NextFetchEvent, NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

import type { CustomMiddleware } from "./chain";
import type { I18nConfig } from "~/language/i18n.config";
import { i18n } from "~/language/i18n.config";

function getLocale(request: NextRequest, i18nConfig: I18nConfig): string {
  const { locales, defaultLocale } = i18nConfig;

  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  const mutableLocales = [...locales];

  const negotiator = new Negotiator({ headers: negotiatorHeaders });
  const languages = negotiator.languages(mutableLocales);
  const locale = matchLocale(languages, mutableLocales, defaultLocale);

  return locale;
}

//export function middleware(request: NextRequest) {}

export function withI18nMiddleware(middleware: CustomMiddleware) {
  return async (
    request: NextRequest,
    event: NextFetchEvent,
    //response: NextResponse,
  ) => {
    let responseNew;
    let nextLocale;

    let response = NextResponse.next();

    const { defaultLocale } = i18n;
    const { basePath, pathname } = request.nextUrl;

    // do i18n stuff
    //const pathname = request.nextUrl.pathname;
    const pathnameIsMissingLocale = i18n.locales.every(
      (locale) =>
        !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
    );

    const pathLocale = i18n.locales.find(
      (locale) =>
        pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
    );

    // Redirect if there is no locale
    if (!pathnameIsMissingLocale) {
      const isDefaultLocale = pathLocale === defaultLocale;
      if (isDefaultLocale) {
        let pathWithoutLocale = pathname.slice(`/${pathLocale}`.length) || "/";
        if (request.nextUrl.search) pathWithoutLocale += request.nextUrl.search;

        const url = basePath + pathWithoutLocale;

        response = NextResponse.redirect(new URL(url, request.url));
      }

      nextLocale = pathLocale;
    } else {
      const isFirstVisit = !request.cookies.has("NEXT_LOCALE");
      const locale = isFirstVisit ? getLocale(request, i18n) : defaultLocale;

      let newPath = `/${locale}${pathname}`;
      if (request.nextUrl.search) newPath += request.nextUrl.search;

      const url = basePath + newPath;

      responseNew =
        locale === defaultLocale
          ? NextResponse.rewrite(new URL(url, request.url))
          : NextResponse.redirect(new URL(url, request.url));
      nextLocale = locale;
    }

    if (nextLocale) response.cookies.set("NEXT_LOCALE", nextLocale);
    if (responseNew) return responseNew;
    return middleware(request, event, response);
  };
}
