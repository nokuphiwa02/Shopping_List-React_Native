import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ShoppingItemCard() {
  return (
    <View style={styles.card}>
      {/* Item information */}
      <View style={styles.leftSection}>
        <TouchableOpacity style={styles.checkbox}>
          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>Fresh Milk</Text>
          <Text style={styles.category}>Dairy</Text>
        </View>
      </View>

      {/* Quantity and price */}
      <View style={styles.rightSection}>
        <Text style={styles.quantity}>x2</Text>
        <Text style={styles.price}>R36.00</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8BCCD",
    marginBottom: 12,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: "#C76B91",
    alignItems: "center",
    justifyContent: "center",
  },

  itemInfo: {
    gap: 4,
  },

  itemName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#4A263A",
  },

  category: {
    fontSize: 12,
    color: "#957587",
  },

  rightSection: {
    alignItems: "flex-end",
    gap: 4,
  },

  quantity: {
    fontSize: 12,
    color: "#957587",
  },

  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#C76B91",
  },
});