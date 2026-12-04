
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchBar({
  value,
  onChangeText,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={22}
        color="#C76B91"
      />

      <TextInput
        placeholder="Search your shopping list..."
        placeholderTextColor="#957587"
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8BCCD",
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 55,
    gap: 10,
    borderWidth: 1,
    borderColor: "#DFA3BD",
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#4A263A",
  },
});
