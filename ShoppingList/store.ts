import { configureStore } from "@reduxjs/toolkit";
import shoppingReducer from "./src/redux/shoppingSlice";

export const store = configureStore({
  reducer: {
    shopping: shoppingReducer,
  },
});

// Types for accessing Redux state and dispatching actions
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
