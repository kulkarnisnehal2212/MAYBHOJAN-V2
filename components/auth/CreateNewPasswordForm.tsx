import { useState } from "react";
import { ScrollView, View, Pressable } from "react-native";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import {
  ResetPasswordSchema,
  ResetPasswordFormData,
} from "@/validations/auth.validation";

export default function CreateNewPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    control,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = (data: ResetPasswordFormData) => {
    console.log(data);

    router.replace("/(auth)/password-reset-success");
  };

  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFF" }}
      contentContainerStyle={{
        paddingHorizontal: 24,
        paddingTop: 18,
        paddingBottom: 40,
        flexGrow: 1,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={() => router.back()}>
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
        <Ionicons name="lock-closed" size={46} color="#FF6B35" />
      </View>

      <AppText
        variant="h1"
        align="center"
        style={{
          marginTop: 28,
        }}
      >
        Create New Password
      </AppText>

      <AppText
        align="center"
        color="#6B7280"
        style={{
          marginTop: 10,
          marginBottom: 36,
          lineHeight: 24,
        }}
      >
        Your new password must be different from your previous password.
      </AppText>

      {/* <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AppInput
            label="New Password"
            secureTextEntry={!showPassword}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder="Enter new password"
          />
        )}
      /> */}

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AppInput
            label="New Password"
            placeholder="Enter new password"
            secureTextEntry={!showPassword}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            rightIcon={
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={22}
                  color="#6B7280"
                />
              </Pressable>
            }
          />
        )}
      />

      {/* <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <AppInput
            label="Confirm Password"
            secureTextEntry={!showConfirm}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder="Re-enter password"
          />
        )}
      /> */}

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <AppInput
            label="Confirm Password"
            placeholder="Re-enter password"
            secureTextEntry={!showConfirm}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            rightIcon={
              <Pressable onPress={() => setShowConfirm(!showConfirm)}>
                <Ionicons
                  name={showConfirm ? "eye-off" : "eye"}
                  size={22}
                  color="#6B7280"
                />
              </Pressable>
            }
          />
        )}
      />

      <AppText
        variant="label"
        style={{
          marginBottom: 14,
        }}
      >
        Password Requirements
      </AppText>

      <PasswordItem checked={hasLength} text="Minimum 8 characters" />
      <PasswordItem checked={hasUpper} text="One uppercase letter" />
      <PasswordItem checked={hasNumber} text="One number" />
      <PasswordItem checked={hasSpecial} text="One special character" />

      <AppButton
        title="Reset Password"
        loading={isSubmitting}
        style={{
          marginTop: 36,
          height: 56,
          borderRadius: 18,
        }}
        onPress={handleSubmit(onSubmit)}
      />
    </ScrollView>
  );
}

function PasswordItem({ checked, text }: { checked: boolean; text: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
      }}
    >
      <Ionicons
        name={checked ? "checkmark-circle" : "ellipse-outline"}
        size={18}
        color={checked ? "#22C55E" : "#D1D5DB"}
      />

      <AppText
        style={{
          marginLeft: 10,
          color: checked ? "#22C55E" : "#6B7280",
        }}
      >
        {text}
      </AppText>
    </View>
  );
}
