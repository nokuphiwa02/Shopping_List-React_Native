import { View, StyleSheet, ScrollView } from "react-native";
import Header from "../components/Header";
import Welcome from "../components/Welcome";

export default function Home() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <Header />
        <Welcome />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8BCCD", 
  },

  scrollView: {
    gap: 15,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },
});