import { StyleSheet, View } from "react-native";

import { SkeletonBlock } from "./SkeletonBlock";

export function FeaturedSkeletonCard({ width }: { width: number }) {
  return (
    <View style={[styles.featuredPage, { width }]}>
      <View style={styles.featuredCard}>
        <SkeletonBlock height={320} borderRadius={0} />
        <View style={styles.featuredContent}>
          <SkeletonBlock
            height={20}
            borderRadius={6}
            style={{ width: "78%" }}
          />
          <View style={{ height: 10 }} />
          <SkeletonBlock
            height={14}
            borderRadius={6}
            style={{ width: "92%" }}
          />
          <View style={{ height: 8 }} />
          <SkeletonBlock
            height={14}
            borderRadius={6}
            style={{ width: "70%" }}
          />
          <View style={{ height: 14 }} />
          <View style={styles.featuredMeta}>
            <SkeletonBlock height={14} borderRadius={7} style={{ width: 74 }} />
            <SkeletonBlock
              height={40}
              borderRadius={20}
              style={{ width: 40 }}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

export function PopularSkeletonRow() {
  return (
    <View style={styles.listCard}>
      <SkeletonBlock width={80} height={80} borderRadius={8} />
      <View style={styles.listContent}>
        <View style={styles.titleRow}>
          <SkeletonBlock height={16} borderRadius={6} style={{ flex: 1 }} />
          <SkeletonBlock width={72} height={18} borderRadius={6} />
        </View>

        <View style={{ height: 10 }} />
        <SkeletonBlock height={13} borderRadius={6} style={{ width: "92%" }} />
        <View style={{ height: 6 }} />
        <SkeletonBlock height={13} borderRadius={6} style={{ width: "78%" }} />

        <View style={{ height: 10 }} />
        <View style={styles.metaTopRow}>
          <SkeletonBlock height={12} borderRadius={6} style={{ width: 72 }} />
          <SkeletonBlock height={12} borderRadius={6} style={{ width: 44 }} />
        </View>

        <View style={{ height: 10 }} />
        <View style={styles.tagsRow}>
          <SkeletonBlock height={18} borderRadius={6} style={{ width: 56 }} />
          <SkeletonBlock height={18} borderRadius={6} style={{ width: 72 }} />
          <SkeletonBlock height={18} borderRadius={6} style={{ width: 48 }} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  featuredPage: {
    paddingHorizontal: 20,
  },
  featuredCard: {
    width: "100%",
    backgroundColor: "#faf5f6",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featuredContent: {
    padding: 16,
  },
  featuredMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  listCard: {
    flexDirection: "row",
    backgroundColor: "#faf5f6",
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  listContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  metaTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tagsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
});
