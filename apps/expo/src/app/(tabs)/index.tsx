import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { EventCategory, EventPublic } from "@cokdekam/validators";

import { CategoryChips } from "~/components/events/CategoryChips";
import { EventCard } from "~/components/events/EventCard";
import { SearchInput } from "~/components/events/SearchInput";
import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>(
    [],
  );
  const [refreshing, setRefreshing] = useState(false);

  const listQuery = useQuery(
    trpc.event.list.queryOptions({
      query: searchQuery.trim() || undefined,
      categories:
        selectedCategories.length > 0 ? selectedCategories : undefined,
    }),
  );

  const events = (listQuery.data ?? []) as EventPublic[];

  const featuredEvents = useMemo(
    () =>
      events.filter(
        (e) =>
          e.isPromoted &&
          (e.promotionType === "spotlight" || e.promotionType === "featured"),
      ),
    [events],
  );

  const saveMutation = useMutation(
    trpc.event.save.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries({
          queryKey: trpc.event.list.queryKey(),
        });
      },
    }),
  );

  const unsaveMutation = useMutation(
    trpc.event.unsave.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries({
          queryKey: trpc.event.list.queryKey(),
        });
      },
    }),
  );

  const handleSave = (eventId: string, isSaved?: boolean) => {
    if (!session?.user) return;
    if (isSaved) {
      unsaveMutation.mutate({ eventId });
    } else {
      saveMutation.mutate({ eventId });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await listQuery.refetch();
    setRefreshing(false);
  };

  const bottomPad = 88 + insets.bottom;

  return (
    <View className="flex-1 bg-background">
      <View
        className="border-b border-border bg-background/95 px-4 pb-3"
        style={{ paddingTop: insets.top + 12 }}
      >
        <Text className="text-2xl font-bold text-foreground">Čo? Kde? Kam?</Text>
        <Text className="mt-0.5 text-sm text-muted-foreground">
          Podujatia v Bratislave a okolí
        </Text>
        <View className="mt-3 -mx-4">
          <SearchInput value={searchQuery} onChangeText={setSearchQuery} />
        </View>
      </View>

      <CategoryChips
        selected={selectedCategories}
        onToggle={(cat) =>
          setSelectedCategories((prev) =>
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
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: bottomPad }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => void onRefresh()}
              tintColor="#E8734A"
            />
          }
          ListHeaderComponent={
            <>
              {featuredEvents.length > 0 ? (
                <View className="mb-4 mt-4">
                  <Text className="mb-3 text-lg font-bold text-foreground">
                    Odporúčané
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {featuredEvents.map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        variant="featured"
                        isSaved={event.isSaved}
                        onSave={() => handleSave(event.id, event.isSaved)}
                      />
                    ))}
                  </ScrollView>
                </View>
              ) : null}
              <Text className="mb-3 mt-2 text-lg font-bold text-foreground">
                Všetky podujatia
              </Text>
            </>
          }
          renderItem={({ item }) => (
            <View className="mb-4">
              <EventCard
                event={item}
                isSaved={item.isSaved}
                onSave={() => handleSave(item.id, item.isSaved)}
              />
            </View>
          )}
          ListEmptyComponent={
            <Text className="py-12 text-center text-muted-foreground">
              Žiadne podujatia nevyhovujú filtrom.
            </Text>
          }
        />
      )}
    </View>
  );
}
