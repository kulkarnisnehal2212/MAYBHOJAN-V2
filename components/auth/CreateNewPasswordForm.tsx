// components/auth/CreateNewPasswordForm.tsx
// Updates the password in userRegistry then navigates to success screen.

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import { updatePassword } from "@/store/userRegistry";
import { ResetPasswordFormData, ResetPasswordSchema } from "@/validations/auth.validation";

function Req({ met, text }: { met: boolean; text: string }) {
  return (
    <View style={styles.reqRow}>
      <Ionicons
        name={met ? "checkmark-circle" : "ellipse-outline"}
        size={16}
        color={met ? "#22C55E" : "#D1D5DB"}
      />
      <AppText
        variant="caption"
        color={met ? "#16A34A" : "#9CA3AF"}
        style={{ marginLeft: 8 }}
      >
        {text}
      </AppText>
    </View>
  );
}

export default function CreateNewPasswordForm() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const pwd = watch("password");
  const hasLength  = pwd.length >= 8;
  const hasUpper   = /[A-Z]/.test(pwd);
  const hasNumber  = /\d/.test(pwd);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);

  const onSubmit = (data: ResetPasswordFormData) => {
    if (email) updatePassword(email, data.password);
    router.replace("/(auth)/password-reset-success");
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#1C0A00" />
      </Pressable>

      <View style={styles.iconWrap}>
        <Ionicons name="lock-closed" size={38} color="#F28C28" />
      </View>

      <AppText variant="h2" weight="bold" align="center" color="#1C0A00" style={styles.title}>
        Create New Password
      </AppText>
      <AppText variant="body" align="center" color="#6B7280" style={styles.subtitle}>
        Your new password must be different from your previous one.
      </AppText>

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AppInput
            label="New Password"
            placeholder="Enter new password"
            secureTextEntry={!showPwd}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            rightIcon={
              <Pressable onPress={() => setShowPwd((v) => !v)}>
                <Ionicons name={showPwd ? "eye-off" : "eye"} size={22} color="#6B7280" />
              </Pressable>
            }
          />
        )}
      />

      <View style={styles.reqs}>
        <Req met={hasLength}  text="Minimum 8 characters" />
        <Req met={hasUpper}   text="One uppercase letter" />
        <Req met={hasNumber}  text="One number" />
        <Req met={hasSpecial} text="One special character" />
      </View>

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <AppInput
            label="Confirm New Password"
            placeholder="Re-enter password"
            secureTextEntry={!showConfirm}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            rightIcon={
              <Pressable onPress={() => setShowConfirm((v) => !v)}>
                <Ionicons name={showConfirm ? "eye-off" : "eye"} size={22} color="#6B7280" />
              </Pressable>
            }
          />
        )}
      />

      <AppButton
        title="Reset Password"
        loading={isSubmitting}
        style={styles.btn}
        onPress={handleSubmit(onSubmit)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#FFFFFF" },
  content: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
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
  subtitle: { lineHeight: 24, marginBottom: 32, paddingHorizontal: 8 },
  reqs: {
    backgroundColor: "#FAFAF9",
    borderRadius: 14,
    padding: 14,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    gap: 8,
  },
  reqRow: { flexDirection: "row", alignItems: "center" },
  btn: { marginTop: 28 },
});
