
import {
  createSlice,
  createAsyncThunk,
  nanoid,
  PayloadAction,
} from "@reduxjs/toolkit";

import type { ShoppingItem } from "./types";
import { loadShoppingItems } from "./storage";

export const loadItemsFromStorage = createAsyncThunk(
  "shopping/loadItemsFromStorage",
  async () => {
    return await loadShoppingItems();
  }
);

interface ShoppingState {
  items: ShoppingItem[];
}

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,

  reducers: {
    // Add a new shopping item
    addItem: {
      reducer: (state, action: PayloadAction<ShoppingItem>) => {
        state.items.push(action.payload);
      },

      prepare: (name: string, quantity: number, price: number) => ({
        payload: {
          id: nanoid(),
          name,
          quantity,
          price,
          isPurchased: false,
        },
      }),
    },

    // Edit an existing item
    updateItem: (
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        quantity: number;
        price: number;
      }>
    ) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (item) {
        item.name = action.payload.name;
        item.quantity = action.payload.quantity;
        item.price = action.payload.price;
      }
    },

    // Delete an item
    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Mark an item as purchased
    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.isPurchased = !item.isPurchased;
      }
    },

    // Load shopping items into Redux state
    setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(
      loadItemsFromStorage.fulfilled,
      (state, action) => {
        state.items = action.payload;
      }
    );
  },
});

export const {
  addItem,
  updateItem,
  deleteItem,
  togglePurchased,
  setItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
