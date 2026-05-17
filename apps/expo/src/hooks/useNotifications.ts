import { useCallback, useEffect, useRef, useState } from "react";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { NotificationData } from "~/services/notificationService";
import {
  getDeviceId,
  getPlatform,
  getPushToken,
  initializeNotificationChannels,
  requestPermissions,
} from "~/services/notificationService";
import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";
import {
  getNotificationPrefs,
  setLastNotificationToken,
  subscribeNotificationPrefs,
} from "~/utils/notificationPrefsStore";

export interface UseNotificationsReturn {
  isRegistered: boolean;
  isRegistering: boolean;
  error: string | null;
  registerToken: () => Promise<void>;
}

/**
 * Hook to manage push notification registration and lifecycle
 * Automatically registers token when user is authenticated
 */
export function useNotifications(): UseNotificationsReturn {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userEnabled, setUserEnabled] = useState<boolean | null>(null);
  const { data: session } = authClient.useSession();
  const autoAttemptedRef = useRef(false);
  const registerTokenMutation = useMutation(
    trpc.user.registerPushToken.mutationOptions({
      onSuccess: () => {
        setIsRegistered(true);
        setIsRegistering(false);
        setError(null);
        console.log("[Notifications] Token registered successfully");
      },
      onError: (err) => {
        setIsRegistering(false);
        setError(err.message ?? "Failed to register push token");
        console.error("[Notifications] Error registering token:", err);
      },
    }),
  );

  const registerToken = useCallback(async () => {
    // Check if user is authenticated
    if (!session?.user) {
      console.log(
        "[Notifications] User not authenticated, skipping registration",
      );
      return;
    }

    setIsRegistering(true);
    setError(null);

    try {
      // Request permissions
      const { granted } = await requestPermissions();
      if (!granted) {
        setError("Notification permissions not granted");
        setIsRegistering(false);
        return;
      }

      // Get push token
      const token = await getPushToken();
      if (!token) {
        setError("Failed to get push token");
        setIsRegistering(false);
        return;
      }

      // Get platform and device ID
      const platform = getPlatform();
      const deviceId = await getDeviceId();

      // Register with backend
      await registerTokenMutation.mutateAsync({
        token,
        platform,
        deviceId: deviceId ?? undefined,
      });

      // Cache last-known token for future unregister calls.
      await setLastNotificationToken(token);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
      setIsRegistering(false);
      console.error("[Notifications] Registration error:", err);
    }
  }, [session, registerTokenMutation]);

  // Load persisted notification preference (userEnabled).
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const prefs = await getNotificationPrefs();
        if (!cancelled) setUserEnabled(prefs.userEnabled);
      } catch (e) {
        // If storage fails, default to disabled to avoid spamming registration.
        if (!cancelled) setUserEnabled(false);
        console.warn("[Notifications] Failed to load notification prefs:", e);
      }
    })();
    const unsubscribe = subscribeNotificationPrefs((prefs) => {
      if (!cancelled) setUserEnabled(prefs.userEnabled);
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  // Initialize notification channels on mount (Android)
  useEffect(() => {
    void initializeNotificationChannels();
  }, []);

  // Register token when user is authenticated AND user has enabled notifications
  // AND OS permission is already granted. This prevents retry loops when denied.
  useEffect(() => {
    if (!session?.user) {
      // Reset state when user logs out
      setIsRegistered(false);
      setError(null);
      autoAttemptedRef.current = false;
      return;
    }

    if (userEnabled !== true) {
      return;
    }

    if (isRegistered || isRegistering) {
      return;
    }

    if (autoAttemptedRef.current) {
      return;
    }

    autoAttemptedRef.current = true;

    void (async () => {
      try {
        const { status } = await Notifications.getPermissionsAsync();
        if (status !== "granted") {
          // Do not request permissions automatically here; that is handled
          // by the onboarding modal / settings screen on explicit user action.
          return;
        }

        console.log("[Notifications] Permission granted, registering token");
        await registerToken();
      } catch (e) {
        console.warn("[Notifications] Failed to check permissions:", e);
      }
    })();
  }, [session?.user, userEnabled, isRegistered, isRegistering, registerToken]);

  return {
    isRegistered,
    isRegistering,
    error,
    registerToken,
  };
}

/**
 * Hook to handle notification events (received and tapped)
 * Should be used in the root layout
 */
export function useNotificationHandlers() {
  const queryClient = useQueryClient();
  const router = useRouter();

  useEffect(() => {
    // Handle notification received while app is in foreground
    const receivedSubscription = Notifications.addNotificationReceivedListener(
      (notification: Notifications.Notification) => {
        console.log(
          "[Notifications] Notification received:",
          notification.request.content,
        );
        // You can show an in-app banner here if needed
      },
    );

    // Helper function to handle notification tap
    const handleNotificationTap = async (
      response: Notifications.NotificationResponse,
    ) => {
      console.log(
        "[Notifications] Notification tapped:",
        response.notification.request.content,
      );

      const data = response.notification.request.content
        .data as NotificationData;

      try {
        // Handle different notification types
        if (data.type === "new_event" || data.type === "event_reminder") {
          const eventId =
            "eventId" in data && typeof data.eventId === "string"
              ? data.eventId
              : undefined;
          if (eventId) {
            router.push({
              pathname: "/event/[id]",
              params: { id: eventId },
            });
          } else {
            router.push("/(tabs)");
          }
        } else if (data.type === "credit_available") {
          // Navigate to discover/home screen for credit notifications
          router.push("/(tabs)");
        } else {
          // Unknown notification type, navigate to home
          router.push("/(tabs)");
        }
      } catch (error) {
        console.error(
          "[Notifications] Error handling notification tap:",
          error,
        );
        // Fallback to home screen on error
        router.push("/(tabs)");
      }
    };

    // Handle notification tapped (when user taps on notification)
    const responseSubscription =
      Notifications.addNotificationResponseReceivedListener(
        handleNotificationTap,
      );

    // Check if app was opened from a notification (cold start)
    Notifications.getLastNotificationResponseAsync()
      .then((response: Notifications.NotificationResponse | null) => {
        if (response) {
          console.log(
            "[Notifications] App opened from notification (cold start):",
            response.notification.request.content,
          );
          void handleNotificationTap(response);
        }
      })
      .catch((error: Error) => {
        console.error(
          "[Notifications] Error getting last notification response:",
          error,
        );
      });

    return () => {
      receivedSubscription.remove();
      responseSubscription.remove();
    };
  }, [queryClient, router]);
}
