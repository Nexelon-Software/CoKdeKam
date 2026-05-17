import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY_PREFIX = "notifications.";
const KEY_ONBOARDING_SHOWN = `${KEY_PREFIX}onboardingPromptShown`;
const KEY_USER_ENABLED = `${KEY_PREFIX}userEnabled`;
const KEY_LAST_TOKEN = `${KEY_PREFIX}lastToken`;

export type NotificationPrefs = {
  onboardingPromptShown: boolean;
  userEnabled: boolean;
  lastToken: string | null;
};

type Listener = (prefs: NotificationPrefs) => void;
const listeners = new Set<Listener>();

const defaults: NotificationPrefs = {
  onboardingPromptShown: false,
  userEnabled: false,
  lastToken: null,
};

export async function getNotificationPrefs(): Promise<NotificationPrefs> {
  const [onboardingPromptShownRaw, userEnabledRaw, lastTokenRaw] =
    await Promise.all([
      AsyncStorage.getItem(KEY_ONBOARDING_SHOWN),
      AsyncStorage.getItem(KEY_USER_ENABLED),
      AsyncStorage.getItem(KEY_LAST_TOKEN),
    ]);

  return {
    onboardingPromptShown:
      onboardingPromptShownRaw === null
        ? defaults.onboardingPromptShown
        : onboardingPromptShownRaw === "true",
    userEnabled:
      userEnabledRaw === null
        ? defaults.userEnabled
        : userEnabledRaw === "true",
    lastToken: lastTokenRaw === null ? defaults.lastToken : lastTokenRaw,
  };
}

function emit(prefs: NotificationPrefs) {
  for (const l of listeners) {
    try {
      l(prefs);
    } catch {
      // ignore listener errors
    }
  }
}

export function subscribeNotificationPrefs(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function setOnboardingPromptShown(shown: boolean): Promise<void> {
  await AsyncStorage.setItem(KEY_ONBOARDING_SHOWN, String(shown));
  emit(await getNotificationPrefs());
}

export async function setUserNotificationsEnabled(
  enabled: boolean,
): Promise<void> {
  await AsyncStorage.setItem(KEY_USER_ENABLED, String(enabled));
  emit(await getNotificationPrefs());
}

export async function resetNotificationPrefs(): Promise<void> {
  await Promise.all([
    AsyncStorage.removeItem(KEY_ONBOARDING_SHOWN),
    AsyncStorage.removeItem(KEY_USER_ENABLED),
    AsyncStorage.removeItem(KEY_LAST_TOKEN),
  ]);
  emit(await getNotificationPrefs());
}

export async function setLastNotificationToken(
  token: string | null,
): Promise<void> {
  if (!token) {
    await AsyncStorage.removeItem(KEY_LAST_TOKEN);
  } else {
    await AsyncStorage.setItem(KEY_LAST_TOKEN, token);
  }
  emit(await getNotificationPrefs());
}
