import { View, Pressable } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import {
  ForgotPasswordSchema,
  ForgotPasswordFormData,
} from "@/validations/auth.validation";

export default function ForgotPasswordForm() {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    console.log(data);

    router.push("/(auth)/verify-reset-otp");
  };

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 18,
      }}
    >
      {/* Back Button */}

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

      {/* Icon */}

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
        <Ionicons name="lock-closed-outline" size={46} color="#FF6B35" />
      </View>

      {/* Heading */}

      <AppText
        variant="h1"
        align="center"
        style={{
          marginTop: 32,
        }}
      >
        Forgot Password?
      </AppText>

      {/* Subtitle */}

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={{
          marginTop: 12,
          lineHeight: 24,
          marginBottom: 42,
          paddingHorizontal: 12,
        }}
      >
        Enter the email address linked to your account. We'll send you a secure
        password reset link.
      </AppText>

      {/* Email */}

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <AppInput
            label="Email Address"
            placeholder="example@gmail.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      {/* Button */}

      <AppButton
        title="Send Reset Link"
        loading={isSubmitting}
        style={{
          marginTop: 34,
          height: 56,
          borderRadius: 18,
        }}
        onPress={handleSubmit(onSubmit)}
      />

      {/* Bottom */}

      <View
        style={{
          marginTop: 34,
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <AppText color="#6B7280">Remember your password?</AppText>

        <Pressable onPress={() => router.back()}>
          <AppText
            style={{
              color: "#FF6B35",
              fontWeight: "700",
              marginLeft: 6,
            }}
          >
            Log In
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}
