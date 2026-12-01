import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header() {
  return (
    <View style={styles.container}>
      {/* App logo and name */}
      <View style={styles.logoContainer}>
        <View style={styles.iconContainer}>
          <Ionicons name="cart-outline" size={24} color="#7C3AED" />
        </View>

        <Text style={styles.appName}>ShopMate</Text>
      </View>

      {/* App tagline */}
      <Text style={styles.tagline}>Shopping made simple.</Text>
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
    backgroundColor: "#F3E8FF",
    padding: 10,
    borderRadius: 14,
  },

  appName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5B21B6",
  },

  tagline: {
    fontSize: 12,
    color: "#8B7BA8",
  },
});