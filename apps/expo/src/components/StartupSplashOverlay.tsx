import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";

import logo from "../../assets/icon.png";

type Props = {
  onFinished: () => void;
  minDurationMs?: number;
};

export function StartupSplashOverlay({
  onFinished,
  minDurationMs = 800,
}: Props) {
  const opacity = useRef(new Animated.Value(1)).current;
  const finishedRef = useRef(false);

  useEffect(() => {
    const anim = Animated.sequence([
      Animated.delay(minDurationMs),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]);

    anim.start(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onFinished();
    });

    return () => anim.stop();
  }, [opacity, minDurationMs, onFinished]);

  return (
    <Animated.View pointerEvents="none" style={[styles.overlay, { opacity }]}>
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.title}>Čo? Kde? Kam?</Text>
        <Text style={styles.subtitle}>Objavuj podujatia v okolí</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#F8F6F4",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  content: {
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1f2e",
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 6,
  },
});
