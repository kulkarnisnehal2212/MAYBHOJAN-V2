// app/(homemaker)/_layout.tsx
// Stack layout for the homemaker section.
// Tab-root screens use animation:"none" for instant tab switching.

import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/store/auth.store";

export default function HomemakerLayout() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || user?.role !== "HOMEMAKER") {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tab roots */}
      <Stack.Screen name="index"       options={{ animation: "none" }} />
      <Stack.Screen name="menu"        options={{ animation: "none" }} />
      <Stack.Screen name="orders"      options={{ animation: "none" }} />
      <Stack.Screen name="earnings"    options={{ animation: "none" }} />
      <Stack.Screen name="hm-profile"  options={{ animation: "none" }} />

      {/* Onboarding (slide in) */}
      <Stack.Screen name="business-info"         options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="bank-details"          options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="application-submitted" options={{ animation: "fade" }} />
      <Stack.Screen name="verification-status"   options={{ animation: "none" }} />
    </Stack>
  );
}
