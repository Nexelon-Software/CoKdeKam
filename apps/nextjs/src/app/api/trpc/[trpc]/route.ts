import type { NextRequest } from "next/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { appRouter, createTRPCContext } from "@cokdekam/api";

import { auth } from "~/auth/server";

/**
 * Configure basic CORS headers
 * You should extend this to match your needs
 */
const setCorsHeaders = (res: Response, _origin?: string) => {
  // When credentials are involved, we cannot use wildcard for Access-Control-Allow-Origin
  // We need to specify the exact origin or use the requesting origin
  // configure cors
  res.headers.set("access-control-allow-origin", "*");
  res.headers.set("access-control-allow-headers", "*");
  res.headers.set("access-control-allow-methods", "*");
  res.headers.set("access-control-allow-credentials", "true");
};

export const OPTIONS = (req: NextRequest) => {
  const response = new Response(null, {
    status: 204,
  });
  const origin = req.headers.get("origin");
  setCorsHeaders(response, origin ?? undefined);
  return response;
};

const handler = async (req: NextRequest) => {
  const response = await fetchRequestHandler({
    endpoint: "/api/trpc",
    router: appRouter,
    req,
    createContext: () =>
      createTRPCContext({
        auth: auth,
        headers: req.headers,
      }),
    onError({ error, path }) {
      console.error(`>>> tRPC Error on '${path}'`, error);
    },
  });

  const origin = req.headers.get("origin");
  setCorsHeaders(response, origin ?? undefined);
  return response;
};

export { handler as GET, handler as POST };
