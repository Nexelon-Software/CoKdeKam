import { Pressable, ScrollView, Text, View } from "react-native";

import type { EventCategory } from "@cokdekam/validators";
import { categories } from "@cokdekam/validators";

type Props = {
  selected: EventCategory[];
  onToggle: (category: EventCategory) => void;
};

export function CategoryChips({ selected, onToggle }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-2 px-4"
    >
      {categories.map((cat) => {
        const isSelected = selected.includes(cat.id);
        return (
          <Pressable
            key={cat.id}
            onPress={() => onToggle(cat.id)}
            className={`flex-row items-center rounded-full border px-3 py-2 ${
              isSelected
                ? "border-primary bg-primary"
                : "border-border bg-card"
            }`}
          >
            <Text className="mr-1 text-base">{cat.icon}</Text>
            <Text
              className={`text-sm font-medium ${
                isSelected ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              {cat.label}
            </Text>
          </Pressable>
        );
      })}
      <View className="w-2" />
    </ScrollView>
  );
}
