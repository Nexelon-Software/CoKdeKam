import React from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export type NotificationsOnboardingModalProps = {
  visible: boolean;
  isBusy?: boolean;
  onDeny: () => void;
  onAllow: () => void;
};

export function NotificationsOnboardingModal({
  visible,
  isBusy,
  onDeny,
  onAllow,
}: NotificationsOnboardingModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDeny}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Nenechaj si ujsť príbehy</Text>
          <Text style={styles.body}>
            Zapnutím notifikácií získaš viac z aplikácie bez toho, aby si ju musel
            neustále kontrolovať:
            {"\n\n"}• Nové príbehy ťa zastihnú včas – nič podstatné neprehliadneš.
            {"\n"}• Pri rozpočúvaných príbehoch dostaneš jemnú pripomienku – ľahšie
            sa vrátiš k počúvaniu tam, kde si skončil.
            {"\n"}• S Premium ťa upozorníme na dostupné kredity, aby ti neušli v
            správny moment.
          </Text>

          <View style={styles.actions}>
            <Pressable
              style={[styles.button, styles.secondaryButton]}
              onPress={onDeny}
              disabled={isBusy}
            >
              <Text style={styles.secondaryText}>Nie, ďakujem</Text>
            </Pressable>

            <Pressable
              style={[styles.button, styles.primaryButton]}
              onPress={onAllow}
              disabled={isBusy}
            >
              {isBusy ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.primaryText}>Povoliť</Text>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#faf5f6",
    borderRadius: 16,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2d3436",
    marginBottom: 10,
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
    color: "#2d3436",
    marginBottom: 18,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    backgroundColor: "#1e4d3c",
  },
  secondaryButton: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "rgba(45, 52, 54, 0.15)",
  },
  primaryText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryText: {
    color: "#2d3436",
    fontSize: 16,
    fontWeight: "600",
  },
});
