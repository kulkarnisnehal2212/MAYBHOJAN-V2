import { Pressable, View } from "react-native";
import { router } from "expo-router";

import AppText from "@/components/common/AppText";

export default function AuthFooter() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 32,
      }}
    >
      <AppText variant="bodySmall">New here?</AppText>

      <Pressable onPress={() => router.push("/(auth)/role-selection")}>
        <AppText
          variant="bodySmall"
          style={{
            marginLeft: 6,
            fontWeight: "700",
            color: "#FF6B35",
          }}
        >
          Create an Account
        </AppText>
      </Pressable>
    </View>
  );
}
