
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ShoppingItem } from "./types";

const STORAGE_KEY = "shopmate_shopping_items";

// Save shopping items
export const saveShoppingItems = async (
  items: ShoppingItem[]
): Promise<void> => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items)
    );
  } catch (error) {
    console.error("Error saving shopping items:", error);
    throw error;
  }
};

// Load shopping items
export const loadShoppingItems = async (): Promise<ShoppingItem[]> => {
  try {
    const storedItems = await AsyncStorage.getItem(STORAGE_KEY);

    return storedItems ? JSON.parse(storedItems) as ShoppingItem[] : [];
  } catch (error) {
    console.error("Error loading shopping items:", error);
    throw error;
  }
};
