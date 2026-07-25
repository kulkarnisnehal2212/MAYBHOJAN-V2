// app/(admin)/_layout.tsx
// Stack layout for the admin section.
// Uses declarative <Redirect> instead of router.replace() in useEffect —
// navigating inside useEffect on a layout fires before the root navigator
// is mounted and causes "Attempted to navigate before mounting" crash.

import { useAuth } from "@/store/auth.store";
import { Redirect, Stack } from "expo-router";

export default function AdminLayout() {
  const { user, isAuthenticated } = useAuth();

  // Declarative redirect — evaluated during render, never before navigator mounts
  if (!isAuthenticated || user?.role !== "ADMIN") {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tab roots */}
      <Stack.Screen name="index"              options={{ animation: "none" }} />
      <Stack.Screen name="applications/index" options={{ animation: "none" }} />
      <Stack.Screen name="orders/index"       options={{ animation: "none" }} />
      <Stack.Screen name="analytics/index"    options={{ animation: "none" }} />
      <Stack.Screen name="profile/index"      options={{ animation: "none" }} />

      {/* Detail screens — slide in */}
      <Stack.Screen name="applications/[id]"  options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="orders/[id]"        options={{ animation: "slide_from_right" }} />
    </Stack>
  );
}
