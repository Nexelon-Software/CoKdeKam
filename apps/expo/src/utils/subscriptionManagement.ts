import { Alert, Linking, Platform } from "react-native";

/**
 * Opens platform-specific subscription management
 * - iOS: Opens App Store subscription management
 * - Android: Opens Google Play subscription management
 * - Web: Shows alert (not supported)
 */
export async function openPlatformSubscriptionManagement(): Promise<void> {
  try {
    if (Platform.OS === "ios") {
      // iOS App Store subscription management URL
      // This opens the App Store subscription management page
      const url = "https://apps.apple.com/account/subscriptions";
      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          "Chyba",
          "Nepodarilo sa otvoriť správu predplatného. Prosím, otvorte App Store a prejdite do Nastavenia > [Vaše meno] > Predplatné.",
        );
      }
    } else if (Platform.OS === "android") {
      // Android Google Play subscription management URL
      // This opens Google Play subscription management
      const url = "https://play.google.com/store/account/subscriptions";
      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
      } else {
        // Try alternative: open Play Store app directly
        const playStoreUrl = "market://details?id=sk.cokdekam.app";
        const canOpenPlayStore = await Linking.canOpenURL(playStoreUrl);

        if (canOpenPlayStore) {
          await Linking.openURL(playStoreUrl);
        } else {
          Alert.alert(
            "Chyba",
            "Nepodarilo sa otvoriť správu predplatného. Prosím, otvorte Google Play a prejdite do Predplatné.",
          );
        }
      }
    } else {
      // Web platform - not supported
      Alert.alert(
        "Informácia",
        "Správa predplatného nie je na webovej platforme dostupná.",
      );
    }
  } catch (error) {
    console.error("Error opening subscription management:", error);
    Alert.alert(
      "Chyba",
      "Nepodarilo sa otvoriť správu predplatného. Skúste to znova neskôr.",
    );
  }
}
