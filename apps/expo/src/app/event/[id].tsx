import { useEffect } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Calendar, ExternalLink, Heart, MapPin } from "lucide-react-native";

import { formatFullEventDate } from "@cokdekam/validators";

import { categoryLabel } from "~/components/events/categoryLabel";
import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();

  const eventQuery = useQuery(
    trpc.event.getById.queryOptions({ id: id ?? "" }, { enabled: !!id }),
  );

  const relatedQuery = useQuery(
    trpc.event.related.queryOptions(
      { id: id ?? "" },
      { enabled: !!id && !!eventQuery.data },
    ),
  );

  const recordView = useMutation(trpc.event.recordView.mutationOptions());

  useEffect(() => {
    if (id) recordView.mutate({ id });
  }, [id]);

  const saveMutation = useMutation(
    trpc.event.save.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries({
          queryKey: trpc.event.getById.queryKey({ id: id ?? "" }),
        });
      },
    }),
  );

  const unsaveMutation = useMutation(
    trpc.event.unsave.mutationOptions({
      onSuccess: () => {
        void queryClient.invalidateQueries({
          queryKey: trpc.event.getById.queryKey({ id: id ?? "" }),
        });
      },
    }),
  );

  const event = eventQuery.data;

  if (eventQuery.isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#E8734A" />
      </View>
    );
  }

  if (!event) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-6">
        <Text className="text-center text-muted-foreground">
          Podujatie sa nenašlo.
        </Text>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-primary">Späť</Text>
        </Pressable>
      </View>
    );
  }

  const toggleSave = () => {
    if (!session?.user) {
      router.push("/login");
      return;
    }
    if (event.isSaved) {
      unsaveMutation.mutate({ eventId: event.id });
    } else {
      saveMutation.mutate({ eventId: event.id });
    }
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <View className="relative h-56 w-full">
          <Image
            source={{ uri: event.imageUrl ?? FALLBACK_IMAGE }}
            className="h-full w-full"
            contentFit="cover"
          />
          <Pressable
            onPress={() => router.back()}
            className="absolute left-4 rounded-full bg-black/40 p-2"
            style={{ top: insets.top + 8 }}
          >
            <ArrowLeft size={22} color="#fff" />
          </Pressable>
          <Pressable
            onPress={toggleSave}
            className="absolute right-4 rounded-full bg-black/40 p-2"
            style={{ top: insets.top + 8 }}
          >
            <Heart
              size={22}
              color={event.isSaved ? "#E8734A" : "#fff"}
              fill={event.isSaved ? "#E8734A" : "transparent"}
            />
          </Pressable>
        </View>

        <View className="px-4 pt-4">
          <Text className="text-xs font-medium uppercase text-primary">
            {categoryLabel(event.category)}
          </Text>
          <Text className="mt-2 text-2xl font-bold text-foreground">
            {event.title}
          </Text>
          <Text className="mt-2 text-base text-muted-foreground">
            {event.shortDescription}
          </Text>

          <View className="mt-4 gap-3 rounded-xl border border-border bg-card p-4">
            <Row
              icon={<Calendar size={18} color="#E8734A" />}
              text={formatFullEventDate(
                event.date,
                event.time,
                event.endTime ?? undefined,
              )}
            />
            <Row
              icon={<MapPin size={18} color="#E8734A" />}
              text={`${event.venue}, ${event.address}, ${event.city}`}
            />
            <Text className="text-lg font-bold text-primary">{event.price}</Text>
          </View>

          <Text className="mt-6 text-base leading-6 text-foreground">
            {event.description}
          </Text>

          {event.organizerName ? (
            <Text className="mt-4 text-sm text-muted-foreground">
              Organizátor: {event.organizerName}
            </Text>
          ) : null}

          {event.ticketUrl ? (
            <Pressable
              onPress={() => void Linking.openURL(event.ticketUrl!)}
              className="mt-6 flex-row items-center justify-center gap-2 rounded-xl bg-primary py-4"
            >
              <ExternalLink size={18} color="#fff" />
              <Text className="font-semibold text-primary-foreground">
                Vstupenky
              </Text>
            </Pressable>
          ) : null}

          {(relatedQuery.data?.length ?? 0) > 0 ? (
            <View className="mt-8">
              <Text className="mb-3 text-lg font-bold text-foreground">
                Podobné podujatia
              </Text>
              {relatedQuery.data?.map((rel) => (
                <Pressable
                  key={rel.id}
                  onPress={() =>
                    router.push({
                      pathname: "/event/[id]",
                      params: { id: rel.id },
                    })
                  }
                  className="mb-2 rounded-xl border border-border bg-card p-3"
                >
                  <Text className="font-medium text-foreground">{rel.title}</Text>
                  <Text className="text-sm text-muted-foreground">{rel.city}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

function Row({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <View className="flex-row items-start gap-3">
      {icon}
      <Text className="flex-1 text-sm text-foreground">{text}</Text>
    </View>
  );
}
