import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type AddItemButtonProps = {
  onPress: () => void;
};

export default function AddItemButton({ onPress }: AddItemButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />

      <Text style={styles.buttonText}>Add New Item</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#C76B91",
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 10,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});