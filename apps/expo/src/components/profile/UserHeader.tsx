import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { User } from "lucide-react-native";

export interface UserHeaderProps {
  user: {
    name: string | null;
    email: string | null;
    image: string | null;
  };
  /** When set, shows verification status under the email. Omit while profile is still loading. */
  emailVerified?: boolean;
}

/**
 * User header component that displays user avatar, name, and email.
 */
export const UserHeader = React.memo<UserHeaderProps>(function UserHeader({
  user,
  emailVerified,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        {user.image ? (
          <Image source={{ uri: user.image }} style={styles.avatarImage} />
        ) : (
          <User size={40} color="#1e4d3c" />
        )}
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        {emailVerified !== undefined ? (
          <Text
            style={
              emailVerified ? styles.emailVerifiedText : styles.emailUnverifiedText
            }
          >
            {emailVerified ? "E-mail overený" : "E-mail nie je overený"}
          </Text>
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#e8d5d7",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  userInfo: {
    marginLeft: 16,
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2d3436",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: "#636e72",
  },
  emailVerifiedText: {
    fontSize: 13,
    color: "#1e4d3c",
    marginTop: 6,
    fontWeight: "500",
  },
  emailUnverifiedText: {
    fontSize: 13,
    color: "#e17055",
    marginTop: 6,
    fontWeight: "500",
  },
});
