import React from "react";
import { StyleSheet, Text, View } from "react-native";

export interface CreditBalanceDisplayProps {
  currentBalance: number;
  nextAllocationDate?: string | null;
}

/**
 * Component to display the user's current credit balance.
 * Shows a large, prominent number with Slovak pluralization.
 */
export const CreditBalanceDisplay = React.memo<CreditBalanceDisplayProps>(
  function CreditBalanceDisplay({
    currentBalance,
    nextAllocationDate: _nextAllocationDate,
  }) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Dostupné kredity</Text>
        <Text style={styles.value}>
          {currentBalance} {currentBalance === 1 ? "kredit" : "kreditov"}
        </Text>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d4e6dc",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    color: "#636e72",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1e4d3c",
  },
});
