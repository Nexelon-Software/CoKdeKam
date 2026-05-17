import React from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export type ConfirmActionModalVariant = "default" | "destructive";

/** `confirm`: cancel + confirm. `info`: single acknowledge button (same card styling). */
export type ConfirmActionModalPresentation = "confirm" | "info";

export interface ConfirmActionModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: ConfirmActionModalVariant;
  presentation?: ConfirmActionModalPresentation;
  confirmLoading?: boolean;
  errorText?: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * Login-style confirmation card (matches app auth screens: #faf5f6 card, #1e4d3c primary).
 */
export const ConfirmActionModal = React.memo(function ConfirmActionModal({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel = "Zrušiť",
  variant = "default",
  presentation = "confirm",
  confirmLoading = false,
  errorText = null,
  onClose,
  onConfirm,
}: ConfirmActionModalProps) {
  const isInfo = presentation === "info";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={confirmLoading ? undefined : onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.card} pointerEvents="box-none">
          <Text style={styles.title}>{title}</Text>
          <Text
            style={[
              styles.message,
              errorText ? styles.messageWithError : styles.messageOnly,
            ]}
          >
            {message}
          </Text>
          {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
          {isInfo ? (
            <Pressable
              style={[styles.primaryButton, confirmLoading && styles.disabled]}
              onPress={onConfirm}
              disabled={confirmLoading}
            >
              {confirmLoading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.primaryButtonText}>{confirmLabel}</Text>
              )}
            </Pressable>
          ) : (
            <View style={styles.actions}>
              <Pressable
                style={[styles.outlineButton, confirmLoading && styles.disabled]}
                onPress={onClose}
                disabled={confirmLoading}
              >
                <Text style={styles.outlineButtonText}>{cancelLabel}</Text>
              </Pressable>
              <Pressable
                style={[
                  variant === "destructive"
                    ? styles.destructiveButton
                    : styles.primaryButton,
                  confirmLoading && styles.disabled,
                ]}
                onPress={onConfirm}
                disabled={confirmLoading}
              >
                {confirmLoading ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text style={styles.primaryButtonText}>{confirmLabel}</Text>
                )}
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(45, 52, 54, 0.45)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: "#faf5f6",
    borderRadius: 20,
    padding: 28,
    borderWidth: 2,
    borderColor: "#e8d5d7",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#2d3436",
    textAlign: "center",
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    lineHeight: 22,
    color: "#636e72",
    textAlign: "center",
  },
  messageOnly: {
    marginBottom: 28,
  },
  messageWithError: {
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#c0392b",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "500",
  },
  actions: {
    gap: 12,
  },
  outlineButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#1e4d3c",
  },
  outlineButtonText: {
    color: "#1e4d3c",
    fontSize: 16,
    fontWeight: "600",
  },
  primaryButton: {
    backgroundColor: "#1e4d3c",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  destructiveButton: {
    backgroundColor: "#c0392b",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.55,
  },
});
