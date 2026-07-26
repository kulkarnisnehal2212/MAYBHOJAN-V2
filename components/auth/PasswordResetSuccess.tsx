import { View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

export default function PasswordResetSuccess() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 28,
      }}
    >
      {/* Success Icon */}

      <View
        style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          alignSelf: "center",
          backgroundColor: "#E8FFF0",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name="checkmark-circle" size={70} color="#22C55E" />
      </View>

      {/* Heading */}

      <AppText
        variant="h1"
        align="center"
        style={{
          marginTop: 34,
        }}
      >
        Password Updated
      </AppText>

      {/* Subtitle */}

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={{
          marginTop: 14,
          lineHeight: 24,
          paddingHorizontal: 10,
        }}
      >
        Your password has been successfully updated. You can now sign in using
        your new password.
      </AppText>

      {/* Button */}

      <AppButton
        title="Back to Login"
        style={{
          marginTop: 42,
          height: 56,
          borderRadius: 18,
        }}
        onPress={() => router.replace("/(auth)/login")}
      />
    </View>
  );
}
