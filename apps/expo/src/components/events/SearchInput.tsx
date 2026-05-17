import { TextInput, View } from "react-native";
import { Search } from "lucide-react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export function SearchInput({
  value,
  onChangeText,
  placeholder = "Hľadať podujatia…",
}: Props) {
  return (
    <View className="mx-4 flex-row items-center rounded-xl border border-border bg-card px-3 py-2">
      <Search size={20} color="#6b7280" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        className="ml-2 flex-1 text-base text-foreground"
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
}
