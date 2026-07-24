import { View, Pressable } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

import OTPInput from "@/components/auth/OTPInput";
import ResendTimer from "@/components/auth/ResendTimer";

export default function VerifyResetOTPForm() {
  const handleVerify = () => {
    router.push("/(auth)/create-new-password");
  };

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 18,
      }}
    >
      <Pressable
        onPress={() => router.back()}
        style={{
          width: 42,
          height: 42,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name="arrow-back" size={24} color="#111827" />
      </Pressable>

      <View
        style={{
          alignSelf: "center",
          marginTop: 36,
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: "#FFF4EF",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name="shield-checkmark-outline" size={46} color="#FF6B35" />
      </View>

      <AppText
        variant="h1"
        align="center"
        style={{
          marginTop: 30,
        }}
      >
        Verify OTP
      </AppText>

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={{
          marginTop: 12,
          lineHeight: 24,
          marginBottom: 40,
          paddingHorizontal: 16,
        }}
      >
        Enter the 6-digit verification code sent to your email address.
      </AppText>

      <OTPInput />

      <View
        style={{
          marginTop: 28,
          alignItems: "center",
        }}
      >
        <ResendTimer />
      </View>

      <AppButton
        title="Verify OTP"
        style={{
          marginTop: 38,
          height: 56,
          borderRadius: 18,
        }}
        onPress={handleVerify}
      />

      <View
        style={{
          marginTop: 30,
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <AppText color="#6B7280">Didn't receive the code?</AppText>

        <Pressable>
          <AppText
            style={{
              color: "#FF6B35",
              fontWeight: "700",
              marginLeft: 6,
            }}
          >
            Resend
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}
