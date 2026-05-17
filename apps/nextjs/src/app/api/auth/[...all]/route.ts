import { auth } from "~/auth/server";
import { env } from "~/env";

/**
 * Configure CORS headers for auth endpoints
 */
const setCorsHeaders = (res: Response, origin?: string) => {
  console.log("origin", origin);

  // Define allowed origins for production and development
  const allowedOrigins = [
    "https://cokdekam.sk",
    "https://www.cokdekam.sk",
    "http://localhost:3000",
    "http://localhost:8081",
    "expo://",
    "exp://",
    "cokdekam://",
  ];

  // Check if the origin is allowed
  const isAllowedOrigin =
    origin &&
    allowedOrigins.some(
      (allowed) => origin === allowed || origin.startsWith(allowed),
    );
  //console.log("isAllowedOrigin", isAllowedOrigin);
  //console.log("origin", origin);

  // Set the appropriate origin header
  if (isAllowedOrigin) {
    res.headers.set("Access-Control-Allow-Origin", origin);
  } else if (env.NODE_ENV === "development") {
    // In development, allow the requesting origin for testing
    res.headers.set("Access-Control-Allow-Origin", origin ?? "*");
  } else {
    // In production, don't set CORS headers for disallowed origins
    return;
  }

  res.headers.set("Access-Control-Allow-Credentials", "true");
  res.headers.set("Access-Control-Request-Method", "*");
  res.headers.set(
    "Access-Control-Allow-Methods",
    "OPTIONS, GET, POST, PUT, DELETE",
  );
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, Cookie, x-trpc-source, x-session-id",
  );
};

export const OPTIONS = (req: Request) => {
  const response = new Response(null, {
    status: 204,
  });
  const origin = req.headers.get("origin");
  setCorsHeaders(response, origin ?? undefined);
  return response;
};

const authHandler = async (req: Request) => {
  const response = await auth.handler(req);
  const origin = req.headers.get("origin");

  // Log redirect URLs for OAuth callbacks to debug deep linking
  if (req.url.includes("/callback/")) {
    const location = response.headers.get("location");
    console.log("OAuth callback redirect URL:", location);
    console.log("Response status:", response.status);
    console.log("Request URL:", req.url);
  }

  setCorsHeaders(response, origin ?? undefined);
  return response;
};

export const GET = authHandler;
export const POST = authHandler;
