import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";

import type { EventCategory, EventPublic } from "@cokdekam/validators";

import { CategoryChips } from "~/components/events/CategoryChips";
import { EventCard } from "~/components/events/EventCard";
import { SearchInput } from "~/components/events/SearchInput";
import { trpc } from "~/utils/api";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<EventCategory[]>([]);

  const listQuery = useQuery(
    trpc.event.list.queryOptions({
      query: query.trim() || undefined,
      categories: categories.length > 0 ? categories : undefined,
    }),
  );

  const events = (listQuery.data ?? []) as EventPublic[];
  const bottomPad = 88 + insets.bottom;

  return (
    <View className="flex-1 bg-background">
      <View
        className="border-b border-border px-4 pb-3"
        style={{ paddingTop: insets.top + 12 }}
      >
        <Text className="text-2xl font-bold text-foreground">Hľadať</Text>
        <View className="mt-3 -mx-4">
          <SearchInput
            value={query}
            onChangeText={setQuery}
            placeholder="Názov, mesto, popis…"
          />
        </View>
      </View>

      <CategoryChips
        selected={categories}
        onToggle={(cat) =>
          setCategories((prev) =>
            prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
          )
        }
      />

      {listQuery.isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#E8734A" />
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: bottomPad,
          }}
          renderItem={({ item }) => (
            <View className="mb-4">
              <EventCard event={item} variant="compact" />
            </View>
          )}
          ListEmptyComponent={
            <Text className="py-12 text-center text-muted-foreground">
              Nenašli sme žiadne podujatia.
            </Text>
          }
        />
      )}
    </View>
  );
}
