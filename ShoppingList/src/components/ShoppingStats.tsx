import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ShoppingStats() {
  return (
    <View style={styles.container}>
      <View style={styles.statCard}>
        <View style={styles.iconContainer}>
          <Ionicons name="cart-outline" size={22} color="#C76B91" />
        </View>

        <Text style={styles.number}>12</Text>
        <Text style={styles.label}>Total Items</Text>
      </View>

      <View style={styles.statCard}>
        <View style={styles.iconContainer}>
          <Ionicons name="checkmark-circle-outline" size={22} color="#C76B91" />
        </View>

        <Text style={styles.number}>5</Text>
        <Text style={styles.label}>Purchased</Text>
      </View>

      <View style={styles.statCard}>
        <View style={styles.iconContainer}>
          <Ionicons name="time-outline" size={22} color="#C76B91" />
        </View>

        <Text style={styles.number}>7</Text>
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