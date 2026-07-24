import { Image, View } from "react-native";

import AppText from "@/components/common/AppText";

export default function LoginHeader() {
  return (
    <View
      style={{
        alignItems: "center",
        marginBottom: 25,
      }}
    >
      <Image
        source={require("@/assets/logo/maybhojan-logo.png")}
        style={{
          width: 72,
          height: 72,
          resizeMode: "contain",
        }}
      />

      <AppText
        variant="h1"
        style={{
          marginTop: 16,
          fontWeight: "700",
        }}
      >
        Welcome Back
      </AppText>

      <AppText
        variant="body"
        color="#6B7280"
        style={{
          marginTop: 6,
        }}
      >
        Log in to your account
      </AppText>
    </View>
  );
}
