// components/auth/LoginForm.tsx
// Login handler:
//   admin@gmail.com / Admin@123  → admin panel (hardcoded, no registration)
//   All other roles              → looked up in userRegistry (registered by the user)
// After successful login, routing is based on role + current application status.

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import { validateCredentials } from "@/store/userRegistry";
import { LoginFormData, LoginSchema } from "@/validations/auth.validation";

// Determine where to send a homemaker after login based on their application
function homemakerRoute(userId: string): string {
  const app = findByApplicant(userId, "HOMEMAKER");
  if (!app) return "/(homemaker)/business-info";
  switch (app.status) {
    case "APPROVED":
      return "/(homemaker)";
    case "SUBMITTED":
    case "UNDER_REVIEW":
    case "DOCUMENT_VERIFICATION":
    case "CHANGES_REQUESTED":
    case "REJECTED":
      return "/(homemaker)/verification-status";
    default:
      return "/(homemaker)/business-info";
  }
}

// Determine where to send a delivery partner after login
function deliveryRoute(userId: string): string {
  const app = findByApplicant(userId, "DELIVERY");
  if (!app) return "/(delivery)/personal-info";
  switch (app.status) {
    case "APPROVED":
      return "/(delivery)";
    case "SUBMITTED":
    case "UNDER_REVIEW":
    case "DOCUMENT_VERIFICATION":
    case "CHANGES_REQUESTED":
      return "/(delivery)/verification-pending";
    case "REJECTED":
      return "/(delivery)/verification-rejected";
    default:
      return "/(delivery)/personal-info";
  }
}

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
    const { email, password } = data;

    // ── Admin — hardcoded, no registration path ───────────────────────────
    if (email === "admin@gmail.com" && password === "Admin@123") {
      login({
        id: "ADMIN001",
        name: "Admin",
        email,
        role: "ADMIN",
        verificationStatus: "APPROVED",
      });
      router.replace("/(admin)");
      return;
    }

    // ── Homemaker / Delivery / Customer — look up in userRegistry ─────────
    const registered = validateCredentials(email, password);

    if (!registered) {
      setError("email", { message: "Invalid email or password." });
      setError("password", { message: " " }); // highlights field without duplicate msg
      return;
    }

    // Build the app status from the registry so verificationStatus is accurate
    let verificationStatus: "NONE" | "SUBMITTED" | "UNDER_REVIEW" | "APPROVED" | "REJECTED" | "CHANGES_REQUESTED" = "NONE";

    if (registered.role === "HOMEMAKER" || registered.role === "DELIVERY") {
      const appRole = registered.role as "HOMEMAKER" | "DELIVERY";
      const app = findByApplicant(registered.id, appRole);
      if (app) {
        verificationStatus = app.status as typeof verificationStatus;
      }
    } else {
      verificationStatus = "APPROVED"; // customers are always active
    }

    login({
      id: registered.id,
      name: registered.name,
      email: registered.email,
      phone: registered.phone,
      role: registered.role,
      verificationStatus,
    });

    // Route based on role
    switch (registered.role) {
      case "HOMEMAKER":
        router.replace(homemakerRoute(registered.id) as any);
        break;
      case "DELIVERY":
        router.replace(deliveryRoute(registered.id) as any);
        break;
      case "CUSTOMER":
      default:
        router.replace("/(customer)");
        break;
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
