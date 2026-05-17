import { StyleSheet, View } from "react-native";

import { SkeletonBlock } from "./SkeletonBlock";

interface HorizontalStorySkeletonProps {
  count?: number;
  cardWidth?: number;
  layoutMode?: "fullWidth" | "fixedWidth";
}

export function HorizontalStorySkeleton({
  count = 3,
  cardWidth = 320,
  layoutMode = "fixedWidth",
}: HorizontalStorySkeletonProps) {
  const isFullWidth = layoutMode === "fullWidth";

  const cardCount = isFullWidth ? 1 : count;
  const innerCardWidth = isFullWidth ? cardWidth - 40 : cardWidth;

  return (
    <View style={styles.container}>
      {Array.from({ length: cardCount }).map((_, index) => (
        <View
          key={`skeleton-${index}`}
          style={[
            isFullWidth && { width: cardWidth },
            isFullWidth && styles.wrapperFullWidth,
          ]}
        >
          <View
            style={[
              styles.card,
              { width: innerCardWidth },
              isFullWidth && styles.cardFullWidth,
              !isFullWidth && styles.cardFixedWidth,
            ]}
          >
            <SkeletonBlock
              width={80}
              height={80}
              borderRadius={8}
              style={{ marginRight: 12 }}
            />
            <View style={styles.content}>
              <SkeletonBlock
                height={16}
                borderRadius={6}
                style={[styles.titleBlock, { width: "90%" }]}
              />
              <SkeletonBlock
                height={13}
                borderRadius={6}
                style={{ width: "85%" }}
              />
              <View style={{ height: 4 }} />
              <SkeletonBlock
                height={13}
                borderRadius={6}
                style={{ width: "70%" }}
              />
              <View style={{ height: 8 }} />
              <SkeletonBlock
                height={12}
                borderRadius={6}
                style={{ width: "50%" }}
              />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  wrapperFullWidth: {
    alignSelf: "stretch",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#faf5f6",
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardFullWidth: {
    marginHorizontal: 20,
  },
  cardFixedWidth: {
    marginHorizontal: 20,
    marginRight: 20,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
    minWidth: 0,
  },
  titleBlock: {
    marginBottom: 4,
  },
});
