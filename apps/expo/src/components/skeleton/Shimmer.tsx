import type { LayoutChangeEvent, ViewStyle } from "react-native";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

type ShimmerProps = {
  /**
   * Base fill color for the skeleton.
   */
  baseColor?: string;
  /**
   * Shimmer highlight color.
   */
  highlightColor?: string;
  borderRadius?: number;
  style?: ViewStyle;
};

export function Shimmer({
  baseColor = "#e8d5d7",
  highlightColor = "rgba(255,255,255,0.55)",
  borderRadius = 12,
  style,
}: ShimmerProps) {
  const [w, setW] = useState(0);
  const translateX = useSharedValue(0);

  useEffect(() => {
    if (w <= 0) return;
    // Start off-screen to the left, move across to the right.
    translateX.value = -w;
    translateX.value = withRepeat(
      withTiming(w, { duration: 1200, easing: Easing.linear }),
      -1,
      false,
    );
  }, [w, translateX]);

  const onLayout = (e: LayoutChangeEvent) => {
    const nextW = Math.round(e.nativeEvent.layout.width);
    if (Number.isFinite(nextW) && nextW > 0 && nextW !== w) setW(nextW);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      onLayout={onLayout}
      style={[styles.base, { backgroundColor: baseColor, borderRadius }, style]}
    >
      {w > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[styles.overlay, animatedStyle]}
        >
          <LinearGradient
            colors={[
              "rgba(255,255,255,0)",
              highlightColor,
              "rgba(255,255,255,0)",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ width: w * 2, height: "100%" }}
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: "hidden",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
});
