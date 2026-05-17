import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

const key = "session_token";

export const getToken = async () => {
  if (Platform.OS === "web") {
    return AsyncStorage.getItem(key);
  }
  return SecureStore.getItem(key);
};

export const deleteToken = async () => {
  if (Platform.OS === "web") {
    return AsyncStorage.removeItem(key);
  }
  return SecureStore.deleteItemAsync(key);
};

export const setToken = async (v: string) => {
  if (Platform.OS === "web") {
    return AsyncStorage.setItem(key, v);
  }
  return SecureStore.setItem(key, v);
};
