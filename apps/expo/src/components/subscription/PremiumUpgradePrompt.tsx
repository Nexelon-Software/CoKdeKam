import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export interface PremiumUpgradePromptProps {
  visible: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export const PremiumUpgradePrompt = React.memo<PremiumUpgradePromptProps>(
  function PremiumUpgradePrompt({ visible, onClose, onUpgrade }) {
    return (
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>Ukážka sa skončila</Text>
            <Text style={styles.message}>
              Pre plný prístup k tomuto príbehu a ku ďalším exkluzívnym príbehom
              si aktivujte Prémium.
            </Text>

            <View style={styles.actions}>
              <Pressable
                style={[styles.button, styles.buttonGhost]}
                onPress={onClose}
              >
                <Text style={[styles.buttonText, styles.buttonTextGhost]}>
                  Teraz nie
                </Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonPrimary]}
                onPress={onUpgrade}
              >
                <Text style={[styles.buttonText, styles.buttonTextPrimary]}>
                  Prémium
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    );
  },
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modal: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2d3436",
    marginBottom: 8,
  },
  message: {
    fontSize: 15,
    lineHeight: 21,
    color: "#636e72",
    marginBottom: 18,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonGhost: {
    backgroundColor: "#e8d5d7",
  },
  buttonPrimary: {
    backgroundColor: "#1e4d3c",
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "700",
  },
  buttonTextGhost: {
    color: "#2d3436",
  },
  buttonTextPrimary: {
    color: "#ffffff",
  },
});
