import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useMutation, useQuery } from "@tanstack/react-query";

import type { EventCategory } from "@cokdekam/validators";
import { categories, slovakCities } from "@cokdekam/validators";

import { trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";

export default function AddEventScreen() {
  const insets = useSafeAreaInsets();
  const { data: session } = authClient.useSession();
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<EventCategory>("kultura");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState<string>(slovakCities[0]);
  const [price, setPrice] = useState("Zadarmo");
  const [isFree, setIsFree] = useState(true);

  const organizerQuery = useQuery({
    ...trpc.event.isOrganizer.queryOptions(),
    enabled: !!session?.user,
  });

  const createMutation = useMutation(
    trpc.event.create.mutationOptions({
      onSuccess: () => {
        Alert.alert("Hotovo", "Podujatie bolo vytvorené.", [
          { text: "OK", onPress: () => router.push("/dashboard") },
        ]);
      },
      onError: (err) => {
        Alert.alert(
          "Chyba",
          err instanceof Error ? err.message : "Nepodarilo sa vytvoriť podujatie.",
        );
      },
    }),
  );

  if (!session?.user) {
    return (
      <View
        className="flex-1 items-center justify-center bg-background px-6"
        style={{ paddingTop: insets.top }}
      >
        <Text className="mb-2 text-center text-xl font-bold text-foreground">
          Pridať podujatie
        </Text>
        <Text className="mb-6 text-center text-muted-foreground">
          Na pridanie podujatia sa musíte prihlásiť.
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

  const submit = () => {
    if (!title.trim() || !description.trim() || !date.trim() || !time.trim()) {
      Alert.alert("Chýbajú údaje", "Vyplňte aspoň názov, popis, dátum a čas.");
      return;
    }
    createMutation.mutate({
      title: title.trim(),
      shortDescription: shortDescription.trim() || title.trim(),
      description: description.trim(),
      category,
      date: date.trim(),
      time: time.trim(),
      venue: venue.trim() || "Miesto upresníme",
      address: address.trim() || city,
      city,
      price: isFree ? "Zadarmo" : price.trim() || "Platené",
      isFree,
      isIndoor: true,
    });
  };

  const bottomPad = 88 + insets.bottom;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingTop: insets.top + 12,
        paddingHorizontal: 16,
        paddingBottom: bottomPad,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <Text className="text-2xl font-bold text-foreground">Pridať podujatie</Text>
      <Text className="mt-1 text-sm text-muted-foreground">
        Zverejnite nové podujatie pre komunitu.
      </Text>

      {organizerQuery.data ? (
        <Pressable
          onPress={() => router.push("/dashboard")}
          className="mt-4 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3"
        >
          <Text className="text-sm font-medium text-primary">
            Prejsť na organizátorský dashboard →
          </Text>
        </Pressable>
      ) : null}

      <Field label="Názov" value={title} onChangeText={setTitle} />
      <Field
        label="Krátky popis"
        value={shortDescription}
        onChangeText={setShortDescription}
      />
      <Field
        label="Popis"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text className="mb-2 mt-2 text-sm font-medium text-foreground">Kategória</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        {categories.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => setCategory(cat.id)}
            className={`mr-2 rounded-full border px-3 py-2 ${
              category === cat.id
                ? "border-primary bg-primary"
                : "border-border bg-card"
            }`}
          >
            <Text
              className={
                category === cat.id
                  ? "text-sm text-primary-foreground"
                  : "text-sm text-foreground"
              }
            >
              {cat.icon} {cat.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Field label="Dátum (YYYY-MM-DD)" value={date} onChangeText={setDate} />
      <Field label="Čas (HH:MM)" value={time} onChangeText={setTime} />
      <Field label="Miesto" value={venue} onChangeText={setVenue} />
      <Field label="Adresa" value={address} onChangeText={setAddress} />

      <Text className="mb-2 text-sm font-medium text-foreground">Mesto</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        {slovakCities.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCity(c)}
            className={`mr-2 rounded-full border px-3 py-2 ${
              city === c ? "border-primary bg-primary" : "border-border bg-card"
            }`}
          >
            <Text
              className={
                city === c ? "text-sm text-primary-foreground" : "text-sm"
              }
            >
              {c}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable
        onPress={() => {
          setIsFree(!isFree);
          if (!isFree) setPrice("Zadarmo");
        }}
        className="mb-3 flex-row items-center gap-2"
      >
        <View
          className={`h-5 w-5 rounded border ${
            isFree ? "border-primary bg-primary" : "border-border"
          }`}
        />
        <Text className="text-foreground">Zadarmo</Text>
      </Pressable>

      {!isFree ? (
        <Field label="Cena" value={price} onChangeText={setPrice} />
      ) : null}

      <Pressable
        onPress={submit}
        disabled={createMutation.isPending}
        className="mt-4 items-center rounded-xl bg-primary py-4"
      >
        {createMutation.isPending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="font-semibold text-primary-foreground">
            Vytvoriť podujatie
          </Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  multiline?: boolean;
}) {
  return (
    <View className="mb-3">
      <Text className="mb-1 text-sm font-medium text-foreground">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        className="rounded-xl border border-border bg-card px-3 py-3 text-foreground"
        placeholderTextColor="#9ca3af"
      />
    </View>
  );
}
