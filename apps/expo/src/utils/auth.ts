import { Platform } from "react-native";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";

import { passwordlessEmailClient } from "@cokdekam/auth/client";

const getAppScheme = (): string => {
  const scheme = Constants.expoConfig?.scheme;
  if (scheme) {
    if (Array.isArray(scheme) && scheme[0]) {
      return scheme[0];
    }
    if (typeof scheme === "string") {
      return scheme;
    }
  }
  return process.env.NODE_ENV === "development" ? "exp" : "cokdekam";
};

const getExpoClientConfig = () => {
  if (Platform.OS === "web") {
    return {};
  }
  const appScheme = getAppScheme();
  return {
    expoClient: expoClient({
      scheme: appScheme,
      storagePrefix: "expo",
      storage: SecureStore,
    }),
  };
};

const config = getExpoClientConfig();

const getAuthBaseUrl = () => {
  if (process.env.NODE_ENV === "production" || __DEV__ === false) {
    return "https://cokdekam.sk";
  }
  return process.env.EXPO_PUBLIC_SERVER_URL ?? "https://cokdekam.sk";
};

export const authClient = createAuthClient({
  baseURL: getAuthBaseUrl(),
  plugins: [
    ...(config.expoClient ? [config.expoClient] : []),
    ...(process.env.NODE_ENV === "development" || __DEV__
      ? [passwordlessEmailClient()]
      : []),
  ],
});
