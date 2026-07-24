import { Stack } from "expo-router";
import RootProvider from "../providers/RootProvider";

export default function RootLayout() {
  return (
    <RootProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      />
    </RootProvider>
  );
}
