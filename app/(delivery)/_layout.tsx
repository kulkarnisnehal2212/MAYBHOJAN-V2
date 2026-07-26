// app/(delivery)/_layout.tsx

import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/store/auth.store";

export default function DeliveryLayout() {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated && user?.role !== "DELIVERY") {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Dashboard tabs */}
      <Stack.Screen name="index"             options={{ animation: "none" }} />
      <Stack.Screen name="available-orders"  options={{ animation: "none" }} />
      <Stack.Screen name="my-deliveries"     options={{ animation: "none" }} />
      <Stack.Screen name="dp-profile"        options={{ animation: "none" }} />

      {/* Onboarding / verification */}
      <Stack.Screen name="personal-info"        options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="license-verification" options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="verification-pending" options={{ animation: "none" }} />
      <Stack.Screen name="verification-approved" options={{ animation: "fade" }} />
      <Stack.Screen name="verification-rejected" options={{ animation: "none" }} />
    </Stack>
  );
}
