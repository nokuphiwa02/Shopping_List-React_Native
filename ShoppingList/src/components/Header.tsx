import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.iconContainer}>
          <Ionicons name="cart-outline" size={24} color="#C76B91" />
        </View>

        <Text style={styles.appName}>ShopMate</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconContainer: {
    backgroundColor: "#E8BCCD",
    padding: 10,
    borderRadius: 14,
  },

  appName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4A263A",
  },

  tagline: {
    fontSize: 12,
    color: "#957587",
  },
});