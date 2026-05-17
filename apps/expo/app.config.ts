import type { ConfigContext, ExpoConfig } from "expo/config";

export const APP_VERSION = "1.0.0";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Čo? Kde? Kam?",
  slug: "cokdekam",
  scheme: process.env.NODE_ENV === "development" ? "exp" : "cokdekam",
  version: APP_VERSION,
  owner: "nexelon",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  updates: {
    url: "https://u.expo.dev/2f67b8e4-d9d8-43bc-9501-575d029de58c",
    fallbackToCacheTimeout: 0,
    requestHeaders: {
      "expo-channel-name":
        process.env.EXPO_UPDATES_CHANNEL ||
        (process.env.EAS_BUILD_PROFILE === "development"
          ? "development"
          : process.env.EAS_BUILD_PROFILE === "preview"
            ? "preview"
            : "production"),
    },
  },
  runtimeVersion: {
    policy: "appVersion",
  },
  assetBundlePatterns: ["**/*"],
  ios: {
    bundleIdentifier: "sk.cokdekam.app",
    buildNumber: "1",
    supportsTablet: true,
    icon: "./assets/icon.png",
    infoPlist: {
      UIBackgroundModes: ["remote-notification"],
    },
  },
  android: {
    package: "sk.cokdekam.app",
    versionCode: 1,
    googleServicesFile: "./google-services.json",
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon-foreground.png",
      backgroundColor: "#E8734A",
    },
    edgeToEdgeEnabled: true,
    intentFilters: [
      {
        action: "VIEW",
        autoVerify: true,
        data: [
          {
            scheme: "cokdekam",
          },
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ],
    permissions: [
      "android.permission.INTERNET",
      "android.permission.ACCESS_NETWORK_STATE",
      "android.permission.POST_NOTIFICATIONS",
    ],
    blockedPermissions: [
      "android.permission.RECORD_AUDIO",
      "android.permission.CAMERA",
      "android.permission.MICROPHONE",
    ],
  },
  extra: {
    eas: {
      projectId: "2f67b8e4-d9d8-43bc-9501-575d029de58c",
    },
    hostUri: "192.168.1.113:3000",
  },
  experiments: {
    typedRoutes: false,
  },
  plugins: [
    "./plugins/withAndroidSigning.js",
    "expo-router",
    "expo-secure-store",
    "expo-web-browser",
    [
      "expo-notifications",
      {
        icon: "./assets/icon.png",
        color: "#E8734A",
        sounds: [],
        mode: "production",
      },
    ],
    [
      "expo-splash-screen",
      {
        backgroundColor: "#F8F6F4",
        image: "./assets/icon.png",
      },
    ],
  ],
});
