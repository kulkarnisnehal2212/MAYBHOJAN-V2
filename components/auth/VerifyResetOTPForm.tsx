// components/auth/VerifyResetOTPForm.tsx
// Any 6-digit OTP passes (mock). Carries email forward to create-new-password.

import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import OTPInput from "./OTPInput";
import ResendTimer from "./ResendTimer";

export default function VerifyResetOTPForm() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = () => {
    setError("");
    if (otp.length !== 6) {
      setError("Please enter the 6-digit code.");
      return;
    }
    // Mock: any 6 digits pass
    router.push({
      pathname: "/(auth)/create-new-password",
      params: { email },
    });
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#1C0A00" />
      </Pressable>

      <View style={styles.iconWrap}>
        <Ionicons name="shield-checkmark-outline" size={38} color="#F28C28" />
      </View>

      <AppText variant="h2" weight="bold" align="center" color="#1C0A00" style={styles.title}>
        Verify OTP
      </AppText>
      <AppText variant="body" align="center" color="#6B7280" style={styles.subtitle}>
        Enter the 6-digit code sent to
      </AppText>
      {email ? (
        <AppText variant="body" weight="bold" align="center" color="#1C0A00" style={{ marginBottom: 28 }}>
          {email}
        </AppText>
      ) : null}

      <OTPInput length={6} onComplete={(v) => { setOtp(v); setError(""); }} />

      {error ? (
        <AppText variant="caption" color="#EF4444" style={styles.error}>{error}</AppText>
      ) : null}

      <AppButton
        title="Verify Code"
        disabled={otp.length !== 6}
        style={styles.btn}
        onPress={handleVerify}
      />

      <ResendTimer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F3EDE8",
    justifyContent: "center",
    alignItems: "center",
  },
  iconWrap: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 36,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#FFD9AC",
  },
  title: { marginBottom: 10 },
  subtitle: { lineHeight: 24 },
  error: { textAlign: "center", marginTop: 10 },
  btn: { marginTop: 28 },
});
