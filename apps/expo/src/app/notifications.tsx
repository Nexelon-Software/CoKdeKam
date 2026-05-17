import type { AppStateStatus } from "react-native";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";

type PermissionStatus = "granted" | "denied" | "undetermined" | "unknown";

function normalizeStatus(status: string | undefined): PermissionStatus {
  if (status === "granted" || status === "denied" || status === "undetermined")
    return status;
  return "unknown";
}

export default function NotificationsScreen() {
  const [permissionStatus, setPermissionStatus] =
    useState<PermissionStatus>("unknown");
  const [isLoading, setIsLoading] = useState(true);

  const refreshPermission = useCallback(async () => {
    try {
      const { status } = await Notifications.getPermissionsAsync();
      setPermissionStatus(normalizeStatus(status));
    } catch {
      setPermissionStatus("unknown");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        await refreshPermission();
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [refreshPermission]);

  // Reflect OS permission changes immediately when returning from system settings.
  useEffect(() => {
    const onAppStateChange = (nextState: AppStateStatus) => {
      if (nextState !== "active") return;
      void refreshPermission();
    };
    const sub = AppState.addEventListener("change", onAppStateChange);
    return () => {
      sub.remove();
    };
  }, [refreshPermission]);

  useEffect(() => {
    const sub = Notifications.addNotificationReceivedListener(() => {
      // no-op; just ensures Notifications is initialized for some devices
    });
    return () => sub.remove();
  }, []);

  const canOpenSettings = permissionStatus === "denied";

  const statusLabel = useMemo(() => {
    switch (permissionStatus) {
      case "granted":
        return "Povolené";
      case "denied":
        return "Zakázané";
      case "undetermined":
        return "Nastavenie nebolo zvolené";
      default:
        return "Neznáme";
    }
  }, [permissionStatus]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#1e4d3c" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>Späť</Text>
        </Pressable>
        <Text style={styles.title}>Notifikácie</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowTitle}>Spravovať notifikácie</Text>
            <Text style={styles.rowSubtitle}>
              Notifikácie sa zapínajú/vypínajú v nastaveniach systému.
            </Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Stav povolenia v systéme</Text>
          <Text style={styles.metaValue}>{statusLabel}</Text>
        </View>

        <Pressable
          style={styles.settingsButton}
          onPress={() => {
            void Linking.openSettings();
          }}
        >
          <Text style={styles.settingsButtonText}>
            Otvoriť nastavenia notifikácií
          </Text>
        </Pressable>

        {canOpenSettings ? (
          <Text style={styles.helperText}>
            Ak sú notifikácie zakázané, povoľte ich v nastaveniach aplikácie.
          </Text>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5e6e8",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#f5e6e8",
    alignItems: "center",
    justifyContent: "center",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  back: {
    fontSize: 16,
    color: "#1e4d3c",
    width: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2d3436",
  },
  card: {
    backgroundColor: "#faf5f6",
    borderRadius: 14,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2d3436",
  },
  rowSubtitle: {
    fontSize: 13,
    color: "#636e72",
    marginTop: 4,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  metaLabel: {
    fontSize: 13,
    color: "#636e72",
  },
  metaValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2d3436",
  },
  settingsButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "rgba(45, 52, 54, 0.15)",
    alignItems: "center",
  },
  settingsButtonText: {
    color: "#2d3436",
    fontSize: 15,
    fontWeight: "600",
  },
  helperText: {
    marginTop: 12,
    color: "#636e72",
    fontSize: 13,
  },
});
