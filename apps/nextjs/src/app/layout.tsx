import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import { cn } from "@cokdekam/ui";
import { ThemeProvider } from "@cokdekam/ui/theme";
import { Toaster } from "@cokdekam/ui/toast";

import { BottomNav } from "~/components/events/bottom-nav";
import { env } from "~/env";
import { TRPCReactProvider } from "~/trpc/react";

import "~/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    env.VERCEL_ENV === "production"
      ? "https://cokdekam.sk"
      : "http://localhost:3000",
  ),
  title: {
    default: "Čo? Kde? Kam? – Eventy na Slovensku",
    template: "%s | Čo? Kde? Kam?",
  },
  description:
    "Objavuj koncerty, festivaly, šport a kultúru vo svojom okolí. Čo? Kde? Kam? – tvoj sprievodca eventmi na Slovensku.",
  openGraph: {
    title: "Čo? Kde? Kam?",
    description: "Objavuj lokálne eventy na Slovensku",
    url: "https://cokdekam.sk",
    siteName: "Čo? Kde? Kam?",
    locale: "sk_SK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Čo? Kde? Kam?",
    description: "Objavuj lokálne eventy na Slovensku",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#12141a" },
  ],
};

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="sk" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground antialiased",
          inter.variable,
        )}
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TRPCReactProvider>
            {props.children}
            <BottomNav />
          </TRPCReactProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
