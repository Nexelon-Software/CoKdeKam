import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bookmark, Home, Plus, Search, User } from "lucide-react-native";

import { TabBarButton } from "./TabBarButton";

interface TabConfig {
  name: string;
  label: string;
  icon: typeof Home;
}

const TAB_CONFIG: TabConfig[] = [
  { name: "index", label: "Domov", icon: Home },
  { name: "hladat", label: "Hľadať", icon: Search },
  { name: "pridat", label: "Pridať", icon: Plus },
  { name: "ulozene", label: "Uložené", icon: Bookmark },
  { name: "profil", label: "Profil", icon: User },
];

export function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: Math.max(insets.bottom, 4),
          height: 70 + Math.max(insets.bottom - 4, 0),
        },
        Platform.select({
          ios: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
          },
          android: { elevation: 8 },
        }),
      ]}
    >
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const descriptor = descriptors[route.key];
          if (!descriptor) return null;

          const { options } = descriptor;
          const config = TAB_CONFIG.find((t) => t.name === route.name);
          const label =
            typeof options.tabBarLabel === "string"
              ? options.tabBarLabel
              : (options.title ?? config?.label ?? route.name);

          const isFocused = state.index === index;
          const IconComponent = config?.icon ?? Home;

          return (
            <TabBarButton
              key={route.key}
              icon={IconComponent}
              label={label}
              isActive={isFocused}
              highlight={route.name === "pridat"}
              onPress={() => {
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    borderTopColor: "#e5e7eb",
    paddingTop: 8,
    ...Platform.select({
      ios: { borderTopWidth: StyleSheet.hairlineWidth },
      android: { borderTopWidth: 1 },
    }),
  },
  tabBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    height: 60,
    paddingHorizontal: 4,
  },
});
