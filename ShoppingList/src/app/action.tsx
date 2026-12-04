
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router } from "expo-router";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../store";
import { addItem, updateItem } from "../redux/shoppingSlice";

export default function Action() {
  const dispatch = useDispatch<AppDispatch>();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const item = useSelector((state: RootState) =>
    state.shopping.items.find((item) => item.id === id)
  );

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");

  const isEditing = Boolean(id);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setQuantity(String(item.quantity));
      setPrice(String(item.price ?? ""));
    } else {
      setName("");
      setQuantity("1");
      setPrice("");
    }
  }, [item]);

  const handleSave = () => {
    const trimmedName = name.trim();
    const itemQuantity = Number(quantity);
    const itemPrice = Number(price);

    if (!trimmedName) {
      Alert.alert("Missing item name", "Please enter an item name.");
      return;
    }

    if (
      !Number.isInteger(itemQuantity) ||
      itemQuantity <= 0
    ) {
      Alert.alert("Invalid quantity", "Enter a quantity greater than zero.");
      return;
    }

    if (
      price.trim() === "" ||
      !Number.isFinite(itemPrice) ||
      itemPrice < 0
    ) {
      Alert.alert("Invalid price", "Please enter a valid price.");
      return;
    }

    if (isEditing && item) {
      dispatch(
        updateItem({
          id: item.id,
          name: trimmedName,
          quantity: itemQuantity,
          price: itemPrice,
        })
      );
    } else {
      dispatch(addItem(trimmedName, itemQuantity, itemPrice));
    }

    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={22} color="#4A263A" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            {isEditing ? "Edit Item" : "Add Item"}
          </Text>

          <View style={styles.placeholder} />
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>
            {isEditing ? "Update your item" : "What do you need?"}
          </Text>

          <Text style={styles.subtitle}>
            {isEditing
              ? "Make changes to your shopping item."
              : "Add something to your shopping list."}
          </Text>
        </View>

        {/* Item name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Item name</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Milk, Bread, Apples"
            placeholderTextColor="#B59BA9"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Quantity */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Quantity</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter quantity"
            placeholderTextColor="#B59BA9"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
          />
        </View>

        {/* Price */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Price (R)</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. 25.99"
            placeholderTextColor="#B59BA9"
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
          />
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>
            {isEditing ? "Save Changes" : "Add to List"}
          </Text>

          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9FC",
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#F7E8EF",
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4A263A",
  },

  placeholder: {
    width: 42,
  },

  intro: {
    marginTop: 45,
    marginBottom: 35,
  },

  title: {
    fontSize: 27,
    fontWeight: "700",
    color: "#4A263A",
  },

  subtitle: {
    fontSize: 14,
    color: "#957587",
    marginTop: 8,
  },

  inputGroup: {
    marginBottom: 24,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#4A263A",
    marginBottom: 10,
  },

  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "#E8BCCD",
    borderRadius: 14,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    fontSize: 15,
    color: "#4A263A",
  },

  saveButton: {
    height: 55,
    backgroundColor: "#C76B91",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
