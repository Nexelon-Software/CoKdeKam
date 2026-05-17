import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { LogIn, UserPlus, X } from "lucide-react-native";

export interface LoginPromptProps {
  visible: boolean;
  onClose: () => void;
  onSignUp: () => void;
  onLogin: () => void;
  message?: string;
}

export const LoginPrompt = React.memo<LoginPromptProps>(function LoginPrompt({
  visible,
  onClose,
  onSignUp,
  onLogin,
  message,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Prihlásenie</Text>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#636e72" />
            </Pressable>
          </View>

          {/* Value Proposition */}
          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <UserPlus size={48} color="#1e4d3c" />
            </View>
            <Text style={styles.heading}>Vytvorte si účet a získajte viac</Text>
            <Text style={styles.description}>
              {message ||
                "Prihláste sa alebo sa zaregistrujte a získajte prístup k celým príbehom, bezplatným kolekciám a ďalším výhodám."}
            </Text>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <Pressable style={styles.signUpButton} onPress={onSignUp}>
              <UserPlus size={20} color="#ffffff" style={styles.buttonIcon} />
              <Text style={styles.signUpButtonText}>Zaregistrujte sa</Text>
            </Pressable>
            <Pressable style={styles.loginButton} onPress={onLogin}>
              <LogIn size={20} color="#1e4d3c" style={styles.buttonIcon} />
              <Text style={styles.loginButtonText}>Prihlásiť sa</Text>
            </Pressable>
            <Pressable style={styles.dismissButton} onPress={onClose}>
              <Text style={styles.dismissButtonText}>Možno neskôr</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "#faf5f6",
    borderRadius: 20,
    width: "100%",
    maxWidth: 400,
    padding: 24,
    borderWidth: 2,
    borderColor: "#e8d5d7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2d3436",
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e8d5d7",
  },
  content: {
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e8d5d7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2d3436",
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: "#636e72",
    textAlign: "center",
    lineHeight: 22,
  },
  actions: {
    gap: 12,
  },
  signUpButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#1e4d3c",
    shadowColor: "#1e4d3c",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  signUpButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#1e4d3c",
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e4d3c",
  },
  dismissButton: {
    paddingVertical: 12,
    alignItems: "center",
  },
  dismissButtonText: {
    fontSize: 15,
    color: "#636e72",
    fontWeight: "500",
  },
  buttonIcon: {
    marginRight: 8,
  },
});
