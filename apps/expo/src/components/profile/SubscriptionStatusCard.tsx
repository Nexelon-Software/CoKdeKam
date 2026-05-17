import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Check, Crown } from "lucide-react-native";

import { formatSlovakDate } from "~/utils/formatDate";
import { CreditBalanceDisplay } from "./CreditBalanceDisplay";

export interface SubscriptionStatusCardProps {
  subscription: {
    tier: "monthly" | "annual" | null;
    status: "active" | "canceled" | "expired" | null;
    currentPeriodEnd: string;
    nextBillingDate: string | null;
    subscriptionEndDate: string | null;
    platform: "ios" | "android" | "web" | null;
  } | null;
  credits: {
    currentBalance: number;
    nextAllocationDate: string | null;
  } | null;
  isLoading?: boolean;
  onManagePress?: () => void;
  onUpgradePress?: () => void;
  /** When false, free-tier upgrade control is disabled (e.g. email not verified). Default true. */
  canUpgradeToPremium?: boolean;
}

/**
 * Subscription status card component that displays subscription tier, status,
 * credit balance, billing dates, and management options.
 */
export const SubscriptionStatusCard = React.memo<SubscriptionStatusCardProps>(
  function SubscriptionStatusCard({
    subscription,
    credits,
    isLoading = false,
    onManagePress,
    onUpgradePress,
    canUpgradeToPremium = true,
  }) {
    // Loading state
    if (isLoading) {
      return (
        <View style={styles.card}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#1e4d3c" />
            <Text style={styles.loadingText}>Načítavam informácie...</Text>
          </View>
        </View>
      );
    }

    // Free tier (no subscription)
    if (!subscription || subscription.tier === null) {
      return (
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.crownIcon}>
              <Crown size={24} color="#636e72" />
            </View>
            <View style={styles.headerContent}>
              <Text style={styles.tierBadge}>Zadarmo</Text>
              <Text style={styles.statusText}>Aktívny</Text>
            </View>
          </View>

          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Check size={16} color="#1e4d3c" />
              <Text style={styles.featureText}>5 ukážkových príbehov</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color="#1e4d3c" />
              <Text style={styles.featureText}>1 nový príbeh mesačne</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color="#1e4d3c" />
              <Text style={styles.featureText}>
                10% ukážky platených príbehov
              </Text>
            </View>
          </View>

          <Pressable
            style={[
              styles.upgradeButton,
              !canUpgradeToPremium && styles.upgradeButtonDisabled,
            ]}
            onPress={onUpgradePress}
            disabled={!canUpgradeToPremium}
          >
            <Text
              style={[
                styles.upgradeButtonText,
                !canUpgradeToPremium && styles.upgradeButtonTextDisabled,
              ]}
            >
              Upgrade na Prémium
            </Text>
          </Pressable>
          {!canUpgradeToPremium ? (
            <Text style={styles.upgradeBlockedHint}>
              Najprv overte e-mailovú adresu v nastaveniach účtu.
            </Text>
          ) : null}
        </View>
      );
    }

    // Premium subscription (monthly or annual)
    const isMonthly = subscription.tier === "monthly";
    const isAnnual = subscription.tier === "annual";
    const isCanceled = subscription.status === "canceled";
    const isExpired = subscription.status === "expired";

    // Determine tier label
    const tierLabel = isMonthly
      ? "Mesačné prémium"
      : isAnnual
        ? "Ročné predplatné"
        : "Prémium";

    // Determine status label
    const statusLabel = isExpired
      ? "Vypršané"
      : isCanceled
        ? "Zrušené"
        : "Aktívne";

    // Get date to display
    const displayDate = isAnnual
      ? subscription.subscriptionEndDate
      : subscription.nextBillingDate;
    const dateLabel = isAnnual ? "Platné do" : "Ďalšie platba";

    // Credit balance (show for premium users, default to 0 if credits is null)
    const creditBalance = credits?.currentBalance ?? 0;

    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={[styles.crownIcon, styles.crownIconPremium]}>
            <Crown size={24} color="#1e4d3c" />
          </View>
          <View style={styles.headerContent}>
            <Text style={styles.tierBadgePremium}>{tierLabel}</Text>
            <Text
              style={[
                styles.statusText,
                isCanceled && styles.statusTextCanceled,
                isExpired && styles.statusTextExpired,
              ]}
            >
              {statusLabel}
            </Text>
          </View>
        </View>

        {/* Credit Balance - Always show for premium users */}
        <CreditBalanceDisplay
          currentBalance={creditBalance}
          nextAllocationDate={credits?.nextAllocationDate ?? null}
        />

        {/* Billing Date */}
        {displayDate && (
          <View style={styles.dateContainer}>
            <Text style={styles.dateLabel}>{dateLabel}:</Text>
            <Text style={styles.dateValue}>
              {formatSlovakDate(displayDate)}
            </Text>
          </View>
        )}

        {/* Features List */}
        <View style={styles.featuresContainer}>
          {isMonthly && (
            <>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>10 kreditov mesačne</Text>
              </View>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>
                  Nákup príbehov za kredity (1 kredit = 1 príbeh)
                </Text>
              </View>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>
                  Nákup ďalších kreditov za 0,60€
                </Text>
              </View>
            </>
          )}
          {isAnnual && (
            <>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>10 kreditov mesačne</Text>
              </View>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>
                  Celkom 120 kreditov ročne (10 × 12 mesiacov)
                </Text>
              </View>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>
                  Nákup príbehov za kredity (1 kredit = 1 príbeh)
                </Text>
              </View>
              <View style={styles.featureItem}>
                <Check size={16} color="#1e4d3c" />
                <Text style={styles.featureText}>
                  Nákup ďalších kreditov za 0,60€
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Manage Button */}
        <Pressable style={styles.manageButton} onPress={onManagePress}>
          <Text style={styles.manageButtonText}>Spravovať predplatné</Text>
        </Pressable>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#faf5f6",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: "#e8d5d7",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: "#636e72",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  crownIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e8d5d7",
    justifyContent: "center",
    alignItems: "center",
  },
  crownIconPremium: {
    backgroundColor: "#d4e6dc",
  },
  headerContent: {
    flex: 1,
    marginLeft: 16,
  },
  tierBadge: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2d3436",
    marginBottom: 2,
  },
  tierBadgePremium: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1e4d3c",
    marginBottom: 2,
  },
  statusText: {
    fontSize: 14,
    color: "#636e72",
  },
  statusTextCanceled: {
    color: "#e17055",
  },
  statusTextExpired: {
    color: "#d63031",
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e8d5d7",
  },
  dateLabel: {
    fontSize: 14,
    color: "#636e72",
    marginRight: 8,
  },
  dateValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2d3436",
  },
  featuresContainer: {
    marginBottom: 16,
    gap: 12,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  featureText: {
    fontSize: 14,
    color: "#2d3436",
    flex: 1,
  },
  upgradeButton: {
    backgroundColor: "#1e4d3c",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  upgradeButtonDisabled: {
    backgroundColor: "#b2bec3",
  },
  upgradeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  upgradeButtonTextDisabled: {
    color: "#f5f5f5",
  },
  upgradeBlockedHint: {
    marginTop: 10,
    fontSize: 13,
    color: "#636e72",
    textAlign: "center",
  },
  manageButton: {
    backgroundColor: "#e8d5d7",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  manageButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2d3436",
  },
});
