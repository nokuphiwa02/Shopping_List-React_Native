
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

export default function ShoppingStats() {
  const items = useSelector(
    (state: RootState) => state.shopping.items
  );

  const totalItems = items.length;

  const purchasedItems = items.filter(
    (item) => item.isPurchased
  ).length;

  const pendingItems = totalItems - purchasedItems;

  return (
    <View style={styles.container}>
      {/* Total Items */}
      <View style={styles.statCard}>
        <View style={styles.iconContainer}>
          <Ionicons name="cart-outline" size={22} color="#C76B91" />
        </View>

        <Text style={styles.number}>{totalItems}</Text>
        <Text style={styles.label}>Total Items</Text>
      </View>

      {/* Purchased Items */}
      <View style={styles.statCard}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#C76B91"
          />
        </View>

        <Text style={styles.number}>{purchasedItems}</Text>
        <Text style={styles.label}>Purchased</Text>
      </View>

      {/* Pending Items */}
      <View style={styles.statCard}>
        <View style={styles.iconContainer}>
          <Ionicons name="time-outline" size={22} color="#C76B91" />
        </View>

        <Text style={styles.number}>{pendingItems}</Text>
        <Text style={styles.label}>Pending</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8BCCD",
  },

  iconContainer: {
    backgroundColor: "#E8BCCD",
    padding: 9,
    borderRadius: 12,
    marginBottom: 10,
  },

  number: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4A263A",
  },

  label: {
    fontSize: 11,
    color: "#957587",
    marginTop: 4,
    textAlign: "center",
  },
});
