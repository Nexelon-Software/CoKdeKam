import Constants from "expo-constants";

export const getBaseUrl = () => {
  if (process.env.NODE_ENV === "production" || __DEV__ === false) {
    return "https://cokdekam.sk";
  }

  const debuggerHost = Constants.expoConfig?.hostUri;
  const localhost = debuggerHost?.split(":")[0];

  if (!localhost) {
    return "http://localhost:3000";
  }

  return `http://${localhost}:3000`;
};
