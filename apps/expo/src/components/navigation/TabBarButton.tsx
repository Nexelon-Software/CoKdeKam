import type { LucideIcon } from "lucide-react-native";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

interface TabBarButtonProps {
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  onPress: () => void;
  highlight?: boolean;
}

const ACTIVE = "#E8734A";
const INACTIVE = "#6b7280";

export function TabBarButton({
  icon: Icon,
  label,
  isActive,
  onPress,
  highlight = false,
}: TabBarButtonProps) {
  const color = isActive || highlight ? ACTIVE : INACTIVE;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        isActive && styles.buttonActive,
        pressed && styles.buttonPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={label}
    >
      <View
        style={[
          styles.iconWrap,
          highlight && styles.iconWrapHighlight,
          isActive && highlight && styles.iconWrapHighlightActive,
        ]}
      >
        <Icon size={highlight ? 22 : 24} color={highlight ? "#fff" : color} />
      </View>
      <Text style={[styles.label, (isActive || highlight) && styles.labelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    minHeight: 56,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonActive: {
    backgroundColor: "rgba(232, 115, 74, 0.08)",
  },
  iconWrap: {
    marginBottom: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapHighlight: {
    backgroundColor: ACTIVE,
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 0,
  },
  iconWrapHighlightActive: {
    backgroundColor: "#d4623b",
  },
  label: {
    fontSize: 11,
    fontWeight: "500",
    color: INACTIVE,
    marginTop: 2,
  },
  labelActive: {
    color: ACTIVE,
    fontWeight: "600",
  },
});
