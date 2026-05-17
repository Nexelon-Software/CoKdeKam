import type { ReactNode } from "react";
import type { DimensionValue, StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";

import { Shimmer } from "./Shimmer";

type SkeletonBlockProps = {
  width?: DimensionValue;
  height: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function SkeletonBlock({
  width = "100%",
  height,
  borderRadius = 12,
  style,
}: SkeletonBlockProps) {
  return (
    <View style={[{ width, height }, style]}>
      <Shimmer borderRadius={borderRadius} style={{ flex: 1 }} />
    </View>
  );
}
