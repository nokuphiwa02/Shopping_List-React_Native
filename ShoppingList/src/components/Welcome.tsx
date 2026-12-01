import { View, Text, StyleSheet } from "react-native";

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, Shopper! 👋</Text>

      <Text style={styles.subtitle}>
        Ready to get everything you need?
      </Text>

      <Text style={styles.description}>
        Keep track of your shopping, stay organized, and never forget an item.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4A263A",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#C76B91",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#957587",
    lineHeight: 21,
  },
});