import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Bell, LogIn, LogOut, Mail, Trash2 } from "lucide-react-native";

export interface SettingsListProps {
  isAuthenticated: boolean;
  onLogoutPress: () => void;
  onDeleteAccountPress: () => void;
  onLogin: () => void;
  onNotificationsPress?: () => void;
  /** When false, delete row is disabled (e.g. unverified email). Default true. */
  canDeleteAccount?: boolean;
  showResendVerificationEmail?: boolean;
  onResendVerificationPress?: () => void;
  resendVerificationPending?: boolean;
  resendVerificationError?: string | null;
}

/**
 * Settings list: notifications, resend verification (optional), delete account, logout / login.
 */
export const SettingsList = React.memo<SettingsListProps>(
  function SettingsList({
    isAuthenticated,
    onLogoutPress,
    onDeleteAccountPress,
    onLogin,
    onNotificationsPress,
    canDeleteAccount = true,
    showResendVerificationEmail = false,
    onResendVerificationPress,
    resendVerificationPending = false,
    resendVerificationError = null,
  }) {
    const deleteDisabled = !canDeleteAccount;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Účet</Text>

        <View style={styles.settingsGroup}>
          {isAuthenticated ? (
            <>
              <Pressable
                style={styles.settingItem}
                onPress={onNotificationsPress}
              >
                <View style={styles.settingLeft}>
                  <Bell size={20} color="#2d3436" />
                  <Text style={styles.settingText}>Notifikácie</Text>
                </View>
              </Pressable>

              {showResendVerificationEmail ? (
                <>
                  <View style={styles.divider} />
                  <Pressable
                    style={[
                      styles.settingItem,
                      resendVerificationPending && styles.settingItemDisabled,
                    ]}
                    onPress={onResendVerificationPress}
                    disabled={resendVerificationPending || !onResendVerificationPress}
                  >
                    <View style={styles.settingLeft}>
                      {resendVerificationPending ? (
                        <ActivityIndicator size="small" color="#1e4d3c" />
                      ) : (
                        <Mail size={20} color="#1e4d3c" />
                      )}
                      <View style={styles.resendTextCol}>
                        <Text style={styles.settingText}>
                          Znova odoslať overovací e-mail
                        </Text>
                        {resendVerificationError ? (
                          <Text style={styles.resendErrorText}>
                            {resendVerificationError}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                  </Pressable>
                </>
              ) : null}

              <View style={styles.divider} />

              <Pressable
                style={[styles.settingItem, deleteDisabled && styles.settingItemDisabled]}
                onPress={onDeleteAccountPress}
              >
                <View style={styles.settingLeft}>
                  <Trash2 size={20} color={deleteDisabled ? "#b2bec3" : "#c0392b"} />
                  <Text
                    style={[
                      styles.settingText,
                      styles.deleteText,
                      deleteDisabled && styles.settingTextMuted,
                    ]}
                  >
                    Zmazať účet
                  </Text>
                </View>
              </Pressable>

              <View style={styles.divider} />

              <Pressable style={styles.settingItem} onPress={onLogoutPress}>
                <View style={styles.settingLeft}>
                  <LogOut size={20} color="#d63031" />
                  <Text style={[styles.settingText, styles.logoutText]}>
                    Odhlásiť sa
                  </Text>
                </View>
              </Pressable>
            </>
          ) : (
            <Pressable style={styles.settingItem} onPress={onLogin}>
              <View style={styles.settingLeft}>
                <LogIn size={20} color="#2d3436" />
                <Text style={[styles.settingText, styles.logoutText]}>
                  Prihlásiť sa
                </Text>
              </View>
            </Pressable>
          )}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#636e72",
    paddingHorizontal: 20,
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  settingsGroup: {
    backgroundColor: "#faf5f6",
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: "hidden",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(45, 52, 54, 0.08)",
    marginLeft: 16,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  settingItemDisabled: {
    opacity: 0.55,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    color: "#2d3436",
  },
  settingTextMuted: {
    color: "#636e72",
  },
  logoutText: {
    color: "#2d3436",
  },
  deleteText: {
    color: "#c0392b",
  },
  resendTextCol: {
    flex: 1,
    gap: 4,
  },
  resendErrorText: {
    fontSize: 13,
    color: "#d63031",
  },
});
