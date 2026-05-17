import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useMutation, useQuery } from "@tanstack/react-query";

import { ConfirmActionModal } from "~/components/profile/ConfirmActionModal";
import { SettingsList } from "~/components/profile/SettingsList";
import { UserHeader } from "~/components/profile/UserHeader";
import { queryClient, trpc } from "~/utils/api";
import { authClient } from "~/utils/auth";
import { APP_VERSION } from "../../../app.config";

export default function ProfileScreen() {
  const { data: session } = authClient.useSession();
  const insets = useSafeAreaInsets();
  const user = session?.user;
  const isAuthenticated = !!user;

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const organizerQuery = useQuery({
    ...trpc.event.isOrganizer.queryOptions(),
    enabled: isAuthenticated,
  });

  const deleteAccountMutation = useMutation(
    trpc.user.deleteMyAccount.mutationOptions({
      onSuccess: async () => {
        setDeleteModalOpen(false);
        await authClient.signOut();
        await queryClient.cancelQueries();
        queryClient.clear();
        router.replace("/login");
      },
    }),
  );

  const runLogout = async () => {
    setLogoutModalOpen(false);
    await authClient.signOut();
    await queryClient.cancelQueries();
    queryClient.clear();
  };

  const onRefresh = useCallback(async () => {
    if (!isAuthenticated) return;
    setRefreshing(true);
    try {
      await queryClient.invalidateQueries({
        queryKey: trpc.event.isOrganizer.queryKey(),
      });
    } finally {
      setRefreshing(false);
    }
  }, [isAuthenticated]);

  const bottomPadding = 88 + insets.bottom;
  const emailVerified = user?.emailVerified ?? false;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ paddingBottom: bottomPadding }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => void onRefresh()}
          tintColor="#E8734A"
        />
      }
    >
      <View className="px-5 pb-6" style={{ paddingTop: insets.top + 16 }}>
        <Text className="text-3xl font-bold text-foreground">Profil</Text>
      </View>

      {user ? (
        <UserHeader
          user={{
            name: user.name ?? "",
            email: user.email ?? "",
            image: user.image ?? null,
          }}
          emailVerified={emailVerified}
        />
      ) : null}

      {isAuthenticated && organizerQuery.data ? (
        <Pressable
          onPress={() => router.push("/dashboard")}
          className="mx-5 mb-4 rounded-xl border border-border bg-card px-4 py-4"
        >
          <Text className="font-semibold text-foreground">
            Organizátorský dashboard
          </Text>
          <Text className="mt-1 text-sm text-muted-foreground">
            Spravujte svoje podujatia a propagáciu
          </Text>
        </Pressable>
      ) : null}

      <SettingsList
        isAuthenticated={isAuthenticated}
        onNotificationsPress={() => router.push("/notifications")}
        onLogoutPress={() => setLogoutModalOpen(true)}
        onDeleteAccountPress={() => {
          if (!emailVerified) {
            Alert.alert(
              "E-mail nie je overený",
              "Pred zmazaním účtu overte e-mailovú adresu.",
            );
            return;
          }
          deleteAccountMutation.reset();
          setDeleteModalOpen(true);
        }}
        onLogin={() => router.push("/login")}
        canDeleteAccount={emailVerified}
      />

      <ConfirmActionModal
        visible={logoutModalOpen}
        title="Odhlásiť sa?"
        message="Ukončíte reláciu na tomto zariadení."
        confirmLabel="Odhlásiť sa"
        variant="default"
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={() => void runLogout()}
      />

      <ConfirmActionModal
        visible={deleteModalOpen}
        title="Zmazať účet?"
        message="Táto akcia je nezvratná."
        confirmLabel="Zmazať účet"
        variant="destructive"
        confirmLoading={deleteAccountMutation.isPending}
        errorText={
          deleteAccountMutation.isError
            ? deleteAccountMutation.error.message
            : null
        }
        onClose={() =>
          !deleteAccountMutation.isPending && setDeleteModalOpen(false)
        }
        onConfirm={() => deleteAccountMutation.mutate()}
      />

      <View className="mt-6 items-center px-5">
        <Text className="text-sm text-muted-foreground">
          Verzia {APP_VERSION}
        </Text>
        <View className="mt-3 flex-row items-center gap-2">
          <Pressable onPress={() => router.push("/terms")}>
            <Text className="text-sm text-primary">Podmienky</Text>
          </Pressable>
          <Text className="text-muted-foreground">•</Text>
          <Pressable onPress={() => router.push("/privacy")}>
            <Text className="text-sm text-primary">Súkromie</Text>
          </Pressable>
        </View>
        <Text className="mt-4 text-xs text-muted-foreground">cokdekam.sk</Text>
      </View>
    </ScrollView>
  );
}
