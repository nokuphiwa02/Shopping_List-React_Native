import { View, StyleSheet, ScrollView } from "react-native";
import Header from "../components/Header";
import Welcome from "../components/Welcome";
import SearchBar from "../components/SearchBar";
import ShoppingStats from "../components/ShoppingStats";
import ShoppingItemCard from "../components/ShoppingItemCard";
import AddItemButton from "../components/AddItemButton";

export default function Home() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <Header />
        <Welcome />
        <SearchBar />
        <ShoppingStats />
        <ShoppingItemCard />
        <AddItemButton onPress={() => console.log("Add item pressed")} />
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