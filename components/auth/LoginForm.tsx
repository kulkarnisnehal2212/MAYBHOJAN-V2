import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import { useAuth } from "@/store/auth.store";
import authService from "@/services/auth.service";
import { LoginFormData, LoginSchema } from "@/validations/auth.validation";

export default function LoginForm() {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await authService.login({
        email: data.email,
        password: data.password,
      });

      const user = response.data;
      if (!user) {
        throw new Error("Invalid response from server.");
      }

      login({
        id: user.email,
        name: user.fullName || "User",
        email: user.email,
        role: user.role === "DELIVERY_PARTNER" ? "DELIVERY" : (user.role as any),
        verificationStatus: user.accountStatus as any,
      });

      // Route based on role & account status
      if (user.role === "ADMIN") {
        router.replace("/(admin)");
        return;
      }

      if (user.role === "CUSTOMER") {
        router.replace("/(customer)");
        return;
      }

      if (user.role === "HOMEMAKER") {
        switch (user.accountStatus) {
          case "PROFILE_INCOMPLETE":
            router.replace("/(homemaker)/business-info");
            break;
          case "PROFILE_PENDING_APPROVAL":
          case "REJECTED":
            router.replace("/(homemaker)/verification-status");
            break;
          case "ACTIVE":
          case "APPROVED":
          default:
            router.replace("/(homemaker)");
            break;
        }
        return;
      }

      if (user.role === "DELIVERY_PARTNER" || (user.role as string) === "DELIVERY") {
        switch (user.accountStatus) {
          case "PROFILE_INCOMPLETE":
            router.replace("/(delivery)/personal-info");
            break;
          case "PROFILE_PENDING_APPROVAL":
            router.replace("/(delivery)/verification-pending");
            break;
          case "REJECTED":
            router.replace("/(delivery)/verification-rejected");
            break;
          case "ACTIVE":
          case "APPROVED":
          default:
            router.replace("/(delivery)");
            break;
        }
        return;
      }

      router.replace("/(customer)");
    } catch (err: any) {
      setError("email", { message: err?.message || "Invalid email or password." });
      setError("password", { message: " " });
    }
  };

  return (
    <View>
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <AppInput
            label="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="name@example.com"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <View style={{ marginTop: 20 }}>
        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <AppInput
              label="Password"
              secureTextEntry={!showPassword}
              placeholder="Enter your password"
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
      </View>

      <Pressable
        style={{ alignSelf: "flex-end", marginTop: 12 }}
        onPress={() => router.push("/(auth)/forgot-password")}
      >
        <AppText variant="bodySmall" color="#FF6B35">
          Forgot Password?
        </AppText>
      </Pressable>

      <AppButton
        title="Log In"
        loading={isSubmitting}
        style={{ marginTop: 28 }}
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  );
}
