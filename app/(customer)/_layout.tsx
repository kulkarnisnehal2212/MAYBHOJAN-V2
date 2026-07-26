// app/(customer)/_layout.tsx

import { useAuth } from "@/store/auth.store";
import { Redirect, Stack } from "expo-router";

export default function CustomerLayout() {
  const { user, isAuthenticated } = useAuth();

  // Only redirect if authenticated as a different role
  if (isAuthenticated && user?.role !== "CUSTOMER") {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index"        options={{ animation: "none" }} />
      <Stack.Screen name="my-orders"    options={{ animation: "none" }} />
      <Stack.Screen name="cart"         options={{ animation: "none" }} />
      <Stack.Screen name="c-profile"    options={{ animation: "none" }} />
      <Stack.Screen name="kitchen/[id]" options={{ animation: "slide_from_right" }} />
    </Stack>
  );
}
