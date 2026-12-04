
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../../store";
import { useEffect } from "react";
import { loadItemsFromStorage } from "../redux/shoppingSlice";

export default function RootLayout() {
  useEffect(() => {
    store.dispatch(loadItemsFromStorage());
  }, []);

  return (
    <Provider store={store}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
      </Stack>
    </Provider>
  );
}
