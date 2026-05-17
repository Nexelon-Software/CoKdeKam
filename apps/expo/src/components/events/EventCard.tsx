import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { Calendar, Heart, MapPin } from "lucide-react-native";
import { useRouter } from "expo-router";

import type { EventPublic } from "@cokdekam/validators";
import { formatEventDate } from "@cokdekam/validators";

import { categoryLabel } from "./categoryLabel";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80";

type Props = {
  event: EventPublic;
  variant?: "default" | "featured" | "compact";
  onSave?: (eventId: string) => void;
  isSaved?: boolean;
  className?: string;
};

export function EventCard({
  event,
  variant = "default",
  onSave,
  isSaved = false,
  className = "",
}: Props) {
  const router = useRouter();
  const imageUrl = event.imageUrl ?? FALLBACK_IMAGE;

  const openEvent = () =>
    router.push({ pathname: "/event/[id]", params: { id: event.id } });

  const handleSave = () => {
    onSave?.(event.id);
  };

  if (variant === "compact") {
    return (
      <Pressable
        onPress={openEvent}
        className={`flex-row gap-3 rounded-xl border border-border bg-card p-3 ${className}`}
      >
        <Image
          source={{ uri: imageUrl }}
          className="h-20 w-20 rounded-lg"
          contentFit="cover"
        />
        <View className="min-w-0 flex-1 justify-center">
          <Text className="text-sm font-semibold text-foreground" numberOfLines={1}>
            {event.title}
          </Text>
          <Text className="mt-0.5 text-xs text-muted-foreground">
            {formatEventDate(event.date, event.time)}
          </Text>
          <Text className="mt-1 text-xs font-semibold text-primary">
            {event.price}
          </Text>
        </View>
      </Pressable>
    );
  }

  if (variant === "featured") {
    return (
      <Pressable
        onPress={openEvent}
        className={`mr-3 h-[280px] w-[260px] overflow-hidden rounded-2xl ${className}`}
      >
        <Image
          source={{ uri: imageUrl }}
          className="absolute inset-0 h-full w-full"
          contentFit="cover"
        />
        <View className="absolute inset-0 bg-black/50" />
        {onSave ? (
          <Pressable
            onPress={handleSave}
            className="absolute right-3 top-3 rounded-full bg-black/40 p-2"
            hitSlop={8}
          >
            <Heart
              size={20}
              color={isSaved ? "#E8734A" : "#fff"}
              fill={isSaved ? "#E8734A" : "transparent"}
            />
          </Pressable>
        ) : null}
        <View className="absolute bottom-0 left-0 right-0 p-4">
          <Text className="text-lg font-bold text-white" numberOfLines={2}>
            {event.title}
          </Text>
          <Text className="mt-1 text-sm text-white/85">
            {formatEventDate(event.date, event.time)} · {event.city}
          </Text>
          <Text className="mt-2 font-semibold text-white">{event.price}</Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={openEvent}
      className={`overflow-hidden rounded-xl border border-border bg-card ${className}`}
    >
      <View className="relative aspect-[16/10] w-full">
        <Image
          source={{ uri: imageUrl }}
          className="h-full w-full"
          contentFit="cover"
        />
        {onSave ? (
          <Pressable
            onPress={handleSave}
            className="absolute right-2 top-2 rounded-full bg-black/35 p-2"
            hitSlop={8}
          >
            <Heart
              size={18}
              color={isSaved ? "#E8734A" : "#fff"}
              fill={isSaved ? "#E8734A" : "transparent"}
            />
          </Pressable>
        ) : null}
      </View>
      <View className="p-4">
        <View className="mb-2 self-start rounded-md border border-border px-2 py-0.5">
          <Text className="text-xs text-muted-foreground">
            {categoryLabel(event.category)}
          </Text>
        </View>
        <Text className="mb-1 text-base font-semibold text-foreground" numberOfLines={2}>
          {event.title}
        </Text>
        <Text className="mb-3 text-sm text-muted-foreground" numberOfLines={1}>
          {event.shortDescription}
        </Text>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-1">
            <Calendar size={14} color="#6b7280" />
            <Text className="text-xs text-muted-foreground">
              {formatEventDate(event.date)} · {event.city}
            </Text>
          </View>
          <Text className="text-sm font-semibold text-primary">{event.price}</Text>
        </View>
        {event.venue ? (
          <View className="mt-2 flex-row items-center gap-1">
            <MapPin size={14} color="#6b7280" />
            <Text className="text-xs text-muted-foreground" numberOfLines={1}>
              {event.venue}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
