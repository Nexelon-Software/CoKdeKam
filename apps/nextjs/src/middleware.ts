import { withAuthMiddleware } from "./middlewares/authMidlleware";
import { chain } from "./middlewares/chain";

// import { withI18nMiddleware } from "./middlewares/localeMiddleware";

export default chain([withAuthMiddleware /*, withI18nMiddleware*/]);

export const config = {
  matcher: [
    "/ingest/:path*",
    "/((?!api(?!/redirectPdf)|_next/static|_next/image|sitemap.xml|iconOld.svg|iconPNG.png|robots.txt|images|images/placeholders|Screenshoots|.well-known|badge.png|badge72x72.png|icon72x72.png|icon120x120.png|icon152x152.png|icon180x180.png|icon512x512.png|favicon.ico|sw.js|icon.svg|iconTransparent.svg|firebase-messaging-sw.js|manifest.webmanifest|Dokumenty).*)",
  ],
};
