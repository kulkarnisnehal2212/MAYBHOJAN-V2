// components/auth/ForgotPasswordForm.tsx
// Collects email, validates it exists in userRegistry, then routes to OTP step.

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import { findUserByEmail } from "@/store/userRegistry";
import { ForgotPasswordFormData, ForgotPasswordSchema } from "@/validations/auth.validation";

export default function ForgotPasswordForm() {
  const [notFound, setNotFound] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: { email: "" },
    mode: "onTouched",
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    setNotFound(false);
    const user = findUserByEmail(data.email);
    if (!user) {
      setNotFound(true);
      return;
    }
    // Carry email to OTP step
    router.push({
      pathname: "/(auth)/verify-reset-otp",
      params: { email: data.email },
    });
  };

  return (
    <View style={styles.container}>
      {/* Back */}
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#1C0A00" />
      </Pressable>

      {/* Icon */}
      <View style={styles.iconWrap}>
        <Ionicons name="lock-closed-outline" size={38} color="#F28C28" />
      </View>

      <AppText variant="h2" weight="bold" align="center" color="#1C0A00" style={styles.title}>
        Forgot Password?
      </AppText>
      <AppText variant="body" align="center" color="#6B7280" style={styles.subtitle}>
        Enter the email address linked to your account and we'll send you a reset code.
      </AppText>

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <AppInput
            label="Email Address"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={field.value}
            onChangeText={(t) => { field.onChange(t); setNotFound(false); }}
            onBlur={field.onBlur}
            error={notFound ? "No account found with this email." : fieldState.error?.message}
          />
        )}
      />

      <AppButton
        title="Send Reset Code"
        loading={isSubmitting}
        style={styles.btn}
        onPress={handleSubmit(onSubmit)}
      />

      <View style={styles.footer}>
        <AppText variant="bodySmall" color="#6B7280">Remember your password?</AppText>
        <Pressable onPress={() => router.back()}>
          <AppText variant="bodySmall" weight="bold" color="#F28C28" style={{ marginLeft: 6 }}>
            Log In
          </AppText>
        </Pressable>
      </View>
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
  subtitle: { lineHeight: 24, marginBottom: 36, paddingHorizontal: 8 },
  btn: { marginTop: 28 },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 28 },
});
