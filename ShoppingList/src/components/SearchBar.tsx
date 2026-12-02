import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar() {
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