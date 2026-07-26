// app/(homemaker)/_layout.tsx
// Stack layout for the homemaker section.
//
// Guard strategy:
//   - Unauthenticated users can still reach onboarding screens
//     (business-info, bank-details) because they arrive here right
//     after OTP verification — before the application is approved.
//   - Individual tab screens (index, menu, orders, earnings, hm-profile)
//     carry their own declarative <Redirect> guards.
//   - Only hard-redirect if the user has a completely wrong role
//     (e.g. an admin accidentally hits a homemaker route).

import { useAuth } from "@/store/auth.store";
import { Redirect, Stack } from "expo-router";

export default function HomemakerLayout() {
  const { user, isAuthenticated } = useAuth();

  // Only redirect if authenticated as a different role
  if (isAuthenticated && user?.role !== "HOMEMAKER") {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* ── Dashboard tabs (animation: none for instant switching) ── */}
      <Stack.Screen name="index"      options={{ animation: "none" }} />
      <Stack.Screen name="menu"       options={{ animation: "none" }} />
      <Stack.Screen name="orders"     options={{ animation: "none" }} />
      <Stack.Screen name="earnings"   options={{ animation: "none" }} />
      <Stack.Screen name="hm-profile" options={{ animation: "none" }} />

      {/* ── Onboarding (slide in, accessible before APPROVED) ── */}
      <Stack.Screen name="business-info"         options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="bank-details"          options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="application-submitted" options={{ animation: "fade" }} />
      <Stack.Screen name="verification-status"   options={{ animation: "none" }} />
    </Stack>
  );
}
