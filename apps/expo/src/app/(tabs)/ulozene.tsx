import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";

import type { EventPublic } from "@cokdekam/validators";

import { EventCard } from "~/components/events/EventCard";
import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";

export default function SavedScreen() {
  const insets = useSafeAreaInsets();
  const { data: session } = authClient.useSession();
  const isAuthenticated = !!session?.user;

  const savedQuery = useQuery({
    ...trpc.event.savedList.queryOptions(),
    enabled: isAuthenticated,
  });

  const events = (savedQuery.data ?? []) as EventPublic[];
  const bottomPad = 88 + insets.bottom;

  if (!isAuthenticated) {
    return (
      <View
        className="flex-1 items-center justify-center bg-background px-6"
        style={{ paddingTop: insets.top }}
      >
        <Text className="mb-2 text-center text-xl font-bold text-foreground">
          Uložené podujatia
        </Text>
        <Text className="mb-6 text-center text-muted-foreground">
          Prihláste sa a ukladajte si podujatia, na ktoré nechcete zabudnúť.
        </Text>
        <Pressable
          onPress={() => router.push("/login")}
          className="rounded-xl bg-primary px-6 py-3"
        >
          <Text className="font-semibold text-primary-foreground">Prihlásiť sa</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View
        className="border-b border-border px-4 pb-4"
        style={{ paddingTop: insets.top + 12 }}
      >
        <Text className="text-2xl font-bold text-foreground">Uložené</Text>
        <Text className="mt-1 text-sm text-muted-foreground">
          {events.length} {events.length === 1 ? "podujatie" : "podujatí"}
        </Text>
      </View>

      {savedQuery.isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#E8734A" />
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            padding: 16,
            paddingBottom: bottomPad,
          }}
          renderItem={({ item }) => (
            <View className="mb-4">
              <EventCard event={item} isSaved />
            </View>
          )}
          ListEmptyComponent={
            <Text className="py-12 text-center text-muted-foreground">
              Zatiaľ nemáte uložené žiadne podujatia.
            </Text>
          }
        />
      )}
    </View>
  );
}
