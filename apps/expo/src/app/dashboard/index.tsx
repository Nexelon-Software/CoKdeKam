import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react-native";

import { formatEventDate } from "@cokdekam/validators";

import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";

export default function OrganizerDashboardScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const myEventsQuery = useQuery({
    ...trpc.event.myEvents.queryOptions(),
    enabled: !!session?.user,
  });

  const events = myEventsQuery.data ?? [];

  if (!session?.user) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-6">
        <Text className="text-center text-muted-foreground">
          Prihláste sa pre prístup k dashboardu.
        </Text>
        <Pressable
          onPress={() => router.push("/login")}
          className="mt-4 rounded-xl bg-primary px-6 py-3"
        >
          <Text className="font-semibold text-primary-foreground">Prihlásiť sa</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View
        className="flex-row items-center border-b border-border px-4 pb-3"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable onPress={() => router.back()} className="mr-3 p-1">
          <ArrowLeft size={24} color="#1a1f2e" />
        </Pressable>
        <View>
          <Text className="text-xl font-bold text-foreground">Dashboard</Text>
          <Text className="text-sm text-muted-foreground">Moje podujatia</Text>
        </View>
      </View>

      {myEventsQuery.isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#E8734A" />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{
            padding: 16,
            paddingBottom: insets.bottom + 24,
          }}
        >
          <Pressable
            onPress={() => router.push("/(tabs)/pridat")}
            className="mb-4 rounded-xl bg-primary py-3"
          >
            <Text className="text-center font-semibold text-primary-foreground">
              + Nové podujatie
            </Text>
          </Pressable>

          {events.length === 0 ? (
            <Text className="py-8 text-center text-muted-foreground">
              Zatiaľ nemáte žiadne podujatia.
            </Text>
          ) : (
            events.map((event) => (
              <Pressable
                key={event.id}
                onPress={() =>
                  router.push({
                    pathname: "/event/[id]",
                    params: { id: event.id },
                  })
                }
                className="mb-3 rounded-xl border border-border bg-card p-4"
              >
                <Text className="font-semibold text-foreground">{event.title}</Text>
                <Text className="mt-1 text-sm text-muted-foreground">
                  {formatEventDate(event.date, event.time)} · {event.city}
                </Text>
                {event.isPromoted ? (
                  <Text className="mt-2 text-xs font-medium text-primary">
                    Propagované
                  </Text>
                ) : null}
              </Pressable>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}
