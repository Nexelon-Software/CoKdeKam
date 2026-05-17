import { Platform } from "react-native";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";

const EXPO_PROJECT_ID = "2f67b8e4-d9d8-43bc-9501-575d029de58c";

// Configure how notifications are handled when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export interface NotificationData {
  type: "new_event" | "event_reminder" | "credit_available";
  eventId?: string;
  eventTitle?: string;
}

/**
 * Request notification permissions from the user
 * @returns Permission status
 */
export async function requestPermissions(): Promise<{
  status: string;
  granted: boolean;
}> {
  try {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    // Only ask if permissions have not already been determined
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      console.warn("[Notifications] Permission not granted:", finalStatus);
      return { status: finalStatus, granted: false };
    }

    return { status: finalStatus, granted: true };
  } catch (error) {
    console.error("[Notifications] Error requesting permissions:", error);
    return { status: "undetermined", granted: false };
  }
}

/**
 * Get the Expo push token for this device
 * @returns Expo push token or null if failed
 */
export async function getPushToken(): Promise<string | null> {
  try {
    const constantsWithLegacyEas = Constants as typeof Constants & {
      easConfig?: { projectId?: string };
    };
    const legacyProjectId = constantsWithLegacyEas.easConfig?.projectId;
    const projectId =
      Constants.expoConfig?.extra?.eas?.projectId ??
      (typeof legacyProjectId === "string" ? legacyProjectId : undefined) ??
      EXPO_PROJECT_ID;

    if (!projectId) {
      console.warn(
        "[Notifications] No Expo project ID found, cannot get token",
      );
      return null;
    }

    const tokenData = await Notifications.getExpoPushTokenAsync({
      projectId,
    });

    return tokenData.data;
  } catch (error) {
    console.error("[Notifications] Error getting push token:", error);
    return null;
  }
}

/**
 * Get the current platform (ios or android)
 * @returns Platform string
 */
export function getPlatform(): "ios" | "android" {
  return Platform.OS === "ios" ? "ios" : "android";
}

/**
 * Initialize notification channels for Android
 * This should be called once when the app starts
 */
export async function initializeNotificationChannels(): Promise<void> {
  if (Platform.OS === "android") {
    try {
      await Notifications.setNotificationChannelAsync("default", {
        name: "Story Notifications",
        description: "Notifications for new stories and updates",
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#1e4d3c",
        sound: "default",
        enableVibrate: true,
        showBadge: true,
      });
      console.log("[Notifications] Android notification channel initialized");
    } catch (error) {
      console.error(
        "[Notifications] Error initializing notification channels:",
        error,
      );
    }
  }
}

/**
 * Get device ID (optional, for tracking multiple devices per user)
 * @returns Device ID or null
 */
export async function getDeviceId(): Promise<string | null> {
  try {
    // Use Expo Constants installation ID as device identifier
    const installationId = Constants.installationId;
    return installationId ?? null;
  } catch (error) {
    console.error("[Notifications] Error getting device ID:", error);
    return null;
  }
}
