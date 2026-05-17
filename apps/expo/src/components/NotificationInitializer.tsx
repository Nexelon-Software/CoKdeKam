import type { AppStateStatus } from "react-native";
import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import * as Notifications from "expo-notifications";
import { useMutation, useQuery } from "@tanstack/react-query";

import { NotificationsOnboardingModal } from "~/components/notifications/NotificationsOnboardingModal";
import {
  useNotificationHandlers,
  useNotifications,
} from "~/hooks/useNotifications";
import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";
import {
  getNotificationPrefs,
  setLastNotificationToken,
  setOnboardingPromptShown,
  setUserNotificationsEnabled,
} from "~/utils/notificationPrefsStore";

type ClientGate = {
  ready: boolean;
  /** When false, skip eligibility fetch (already prompted or OS already granted). */
  allowEligibilityFetch: boolean;
};

/**
 * Component that initializes notification hooks.
 * Must be rendered inside QueryClientProvider to access useQueryClient.
 */
export function NotificationInitializer() {
  const { registerToken } = useNotifications();
  useNotificationHandlers();

  const { data: session } = authClient.useSession();
  const userId = session?.user?.id;
  const [clientGate, setClientGate] = useState<ClientGate>({
    ready: false,
    allowEligibilityFetch: false,
  });
  const [suppressed, setSuppressed] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const unregisterMutation = useMutation(
    trpc.user.unregisterPushToken.mutationOptions(),
  );
  const lastPermissionRef = useRef<string | null>(null);
  const syncInFlightRef = useRef(false);

  useEffect(() => {
    setSuppressed(false);
  }, [userId]);

  useEffect(() => {
    let cancelled = false;

    if (!session?.user) {
      setClientGate({ ready: true, allowEligibilityFetch: false });
      return () => {
        cancelled = true;
      };
    }

    setClientGate({ ready: false, allowEligibilityFetch: false });

    void (async () => {
      const prefs = await getNotificationPrefs();
      const { status } = await Notifications.getPermissionsAsync();
      if (cancelled) return;
      setClientGate({
        ready: true,
        allowEligibilityFetch:
          !prefs.onboardingPromptShown && status !== "granted",
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [session?.user]);

  const eligibleToShow = false;

  const isModalVisible = eligibleToShow && !suppressed;

  // Keep backend token storage in sync with OS permission changes.
  useEffect(() => {
    if (!session?.user) return;

    const sync = async () => {
      if (syncInFlightRef.current) return;
      syncInFlightRef.current = true;
      try {
        const prefs = await getNotificationPrefs();
        const { status } = await Notifications.getPermissionsAsync();

        if (status === "granted") {
          if (lastPermissionRef.current === "granted" && !prefs.lastToken) {
            return;
          }

          if (!prefs.userEnabled) {
            await setUserNotificationsEnabled(true);
          }

          if (!prefs.lastToken) {
            await registerToken();
          }

          lastPermissionRef.current = status;
          return;
        }

        if (status === "denied") {
          if (prefs.userEnabled) {
            await setUserNotificationsEnabled(false);
          }
          if (prefs.lastToken) {
            try {
              await unregisterMutation.mutateAsync({ token: prefs.lastToken });
            } catch {
              // best-effort; ignore
            }
            await setLastNotificationToken(null);
          }

          lastPermissionRef.current = status;
        }
      } finally {
        syncInFlightRef.current = false;
      }
    };

    void sync();

    const onAppStateChange = (nextState: AppStateStatus) => {
      if (nextState !== "active") return;
      void sync();
    };
    const sub = AppState.addEventListener("change", onAppStateChange);
    return () => {
      sub.remove();
    };
  }, [registerToken, session?.user, unregisterMutation]);

  return (
    <NotificationsOnboardingModal
      visible={isModalVisible}
      isBusy={isBusy}
      onDeny={() => {
        setSuppressed(true);
        void (async () => {
          await setOnboardingPromptShown(true);
          await setUserNotificationsEnabled(false);
          setClientGate({ ready: true, allowEligibilityFetch: false });
        })();
      }}
      onAllow={() => {
        void (async () => {
          setIsBusy(true);
          try {
            await setOnboardingPromptShown(true);
            setSuppressed(true);
            setClientGate({ ready: true, allowEligibilityFetch: false });
            await setUserNotificationsEnabled(true);
            await registerToken();
          } finally {
            setIsBusy(false);
          }
        })();
      }}
    />
  );
}
