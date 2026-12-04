
import { useState } from "react";
import {View,StyleSheet, ScrollView, Text,
} from "react-native";
import { router } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import Header from "../components/Header";
import Welcome from "../components/Welcome";
import SearchBar from "../components/SearchBar";
import ShoppingStats from "../components/ShoppingStats";
import ShoppingItemCard from "../components/ShoppingItemCard";
import AddItemButton from "../components/AddItemButton";

export default function Home() {
  const [searchText, setSearchText] = useState("");

  const items = useSelector(
    (state: RootState) => state.shopping.items
  );

  // Filter shopping items by name
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleAddItem = () => {
    router.push("/action");
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <Header />

        <Welcome />

        <SearchBar
          value={searchText}
          onChangeText={setSearchText}
        />

        <ShoppingStats />

        {/* Shopping List */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>
            My Shopping List
          </Text>

          {filteredItems.length === 0 ? (
            <Text style={styles.emptyText}>
              {searchText.trim()
                ? "No matching items found."
                : "Your shopping list is empty. Add your first item!"}
            </Text>
          ) : (
            filteredItems.map((item) => (
              <ShoppingItemCard
                key={item.id}
                item={item}
              />
            ))
          )}
        </View>

        <AddItemButton onPress={handleAddItem} />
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

  listSection: {
    gap: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4A263A",
  },

  emptyText: {
    fontSize: 14,
    color: "#4A263A",
    textAlign: "center",
    paddingVertical: 25,
    paddingHorizontal: 10,
    backgroundColor: "#FFF9FC",
    borderRadius: 16,
  },
});
