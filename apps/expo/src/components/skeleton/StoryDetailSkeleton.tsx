import { StyleSheet, View } from "react-native";

import { SkeletonBlock } from "./SkeletonBlock";

export function StoryDetailSkeleton() {
  return (
    <View style={styles.container}>
      {/* Cover skeleton */}
      <View style={styles.coverContainer}>
        <SkeletonBlock
          width={280}
          height={280}
          borderRadius={16}
          style={styles.coverImage}
        />
      </View>

      {/* Info section */}
      <View style={styles.infoSection}>
        {/* Title - 2 lines */}
        <SkeletonBlock
          height={36}
          borderRadius={6}
          style={[styles.titleLine, { width: "85%" }]}
        />
        <SkeletonBlock
          height={36}
          borderRadius={6}
          style={[styles.titleLine, { width: "60%" }]}
        />

        {/* Meta row */}
        <View style={styles.metaRow}>
          <SkeletonBlock width={16} height={16} borderRadius={4} />
          <SkeletonBlock width={48} height={14} borderRadius={6} />
        </View>

        {/* Like row */}
        <View style={styles.likeContainer}>
          <View style={styles.likeSection}>
            <SkeletonBlock
              width={44}
              height={44}
              borderRadius={22}
              style={{ marginRight: 6 }}
            />
            <SkeletonBlock width={32} height={18} borderRadius={6} />
          </View>
          <SkeletonBlock width={72} height={36} borderRadius={18} />
        </View>

        {/* Tags */}
        <View style={styles.tagsContainer}>
          <SkeletonBlock width={56} height={32} borderRadius={20} />
          <SkeletonBlock width={72} height={32} borderRadius={20} />
          <SkeletonBlock width={48} height={32} borderRadius={20} />
          <SkeletonBlock width={64} height={32} borderRadius={20} />
        </View>

        {/* Description lines */}
        <SkeletonBlock
          height={24}
          borderRadius={6}
          style={{ width: "92%", marginBottom: 8 }}
        />
        <SkeletonBlock
          height={24}
          borderRadius={6}
          style={{ width: "78%", marginBottom: 8 }}
        />
        <SkeletonBlock
          height={24}
          borderRadius={6}
          style={{ width: "85%", marginBottom: 8 }}
        />
        <SkeletonBlock
          height={24}
          borderRadius={6}
          style={{ width: "65%", marginBottom: 8 }}
        />
        <SkeletonBlock
          height={24}
          borderRadius={6}
          style={{ width: "45%", marginBottom: 100 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  coverContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  coverImage: {
    alignSelf: "center",
  },
  infoSection: {
    paddingHorizontal: 20,
  },
  titleLine: {
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },
  likeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  likeSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
    marginBottom: 20,
  },
});
