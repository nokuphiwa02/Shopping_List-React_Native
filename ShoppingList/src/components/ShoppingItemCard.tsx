
import {View,Text,StyleSheet,TouchableOpacity,Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import type { ShoppingItem } from "../redux/types";
import type { AppDispatch } from "../../store";

import {
  togglePurchased,
  deleteItem,
} from "../redux/shoppingSlice";

type ShoppingItemCardProps = {
  item: ShoppingItem;
};

export default function ShoppingItemCard({
  item,
}: ShoppingItemCardProps) {
  const dispatch = useDispatch<AppDispatch>();

  const handleToggle = () => {
    dispatch(togglePurchased(item.id));
  };

  const handleEdit = () => {
    router.push({
      pathname: "/action",
      params: { id: item.id },
    });
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Item",
      `Are you sure you want to delete ${item.name}?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => dispatch(deleteItem(item.id)),
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      {/* Item information */}
      <View style={styles.leftSection}>
        <TouchableOpacity
          style={[
            styles.checkbox,
            item.isPurchased && styles.checkedCheckbox,
          ]}
          onPress={handleToggle}
        >
          {item.isPurchased && (
            <Ionicons
              name="checkmark"
              size={16}
              color="#FFFFFF"
            />
          )}
        </TouchableOpacity>

        <View style={styles.itemInfo}>
          <Text
            style={[
              styles.itemName,
              item.isPurchased && styles.purchasedText,
            ]}
          >
            {item.name}
          </Text>

          <Text style={styles.quantity}>
            Quantity: {item.quantity}
          </Text>
          <Text style={styles.price}>
          Price: R{(item.price ?? 0).toFixed(2)}
        </Text>
        </View>
      </View>

      {/* Edit and Delete buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleEdit}
        >
          <Ionicons
            name="create-outline"
            size={20}
            color="#C76B91"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleDelete}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color="#C76B91"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8BCCD",
    marginBottom: 12,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#C76B91",
    alignItems: "center",
    justifyContent: "center",
  },

  checkedCheckbox: {
    backgroundColor: "#C76B91",
  },

  itemInfo: {
    gap: 4,
    flex: 1,
  },

  itemName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#4A263A",
  },

  purchasedText: {
    textDecorationLine: "line-through",
    color: "#957587",
  },

  quantity: {
    fontSize: 12,
    color: "#957587",
  },
  price: {
  fontSize: 12,
  color: "#C76B91",
  fontWeight: "600",
},

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  actionButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F7E8EF",
    alignItems: "center",
    justifyContent: "center",
  },
});
