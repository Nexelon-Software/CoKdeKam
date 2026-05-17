import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as Linking from "expo-linking";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClientProvider } from "@tanstack/react-query";

import { NotificationInitializer } from "~/components/NotificationInitializer";
import { StartupSplashOverlay } from "~/components/StartupSplashOverlay";
import { queryClient } from "~/utils/api";
import { authClient } from "~/utils/auth";

import "../styles.css";

let hasShownStartupOverlay = false;

export default function RootLayout() {
  const router = useRouter();
  const [showStartupOverlay, setShowStartupOverlay] = useState(
    !hasShownStartupOverlay,
  );
  const { data: session } = authClient.useSession();
  const [wasAuthenticated, setWasAuthenticated] = useState(false);

  useEffect(() => {
    const isAuthenticated = !!session?.user;

    if (wasAuthenticated && !isAuthenticated) {
      void (async () => {
        await queryClient.cancelQueries();
        queryClient.clear();
      })();
    }

    if (wasAuthenticated !== isAuthenticated) {
      setWasAuthenticated(isAuthenticated);
    }
  }, [session, wasAuthenticated]);

  useEffect(() => {
    const handleDeepLink = async (url: string) => {
      if (url.startsWith("cokdekam://") || url.startsWith("exp://")) {
        for (let i = 0; i < 5; i++) {
          await new Promise((resolve) => setTimeout(resolve, 300));
          try {
            const nextSession = await authClient.getSession();
            if (nextSession?.data?.user) {
              router.replace("/(tabs)/profil");
              return;
            }
          } catch {
            // retry
          }
        }
      }
    };

    const subscription = Linking.addEventListener("url", (event) => {
      void handleDeepLink(event.url);
    });

    void Linking.getInitialURL().then((url) => {
      if (url) void handleDeepLink(url);
    });

    return () => subscription.remove();
  }, [router]);

  useEffect(() => {
    if (hasShownStartupOverlay) {
      setShowStartupOverlay(false);
      return;
    }
    hasShownStartupOverlay = true;
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NotificationInitializer />
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "hsl(210 20% 98%)" },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="event/[id]"
            options={{
              presentation: "card",
              animation: "slide_from_right",
            }}
          />
          <Stack.Screen
            name="dashboard/index"
            options={{
              presentation: "card",
              animation: "slide_from_right",
            }}
          />
          <Stack.Screen
            name="login"
            options={{
              presentation: "modal",
              animation: "slide_from_bottom",
            }}
          />
          <Stack.Screen
            name="terms"
            options={{
              presentation: "modal",
              animation: "slide_from_bottom",
            }}
          />
          <Stack.Screen
            name="privacy"
            options={{
              presentation: "modal",
              animation: "slide_from_bottom",
            }}
          />
        </Stack>
        {showStartupOverlay && (
          <StartupSplashOverlay
            onFinished={() => setShowStartupOverlay(false)}
          />
        )}
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
