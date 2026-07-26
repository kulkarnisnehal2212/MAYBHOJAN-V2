// components/auth/HomemakerRegister.tsx
// Registration form for homemakers.
// Collects name + email + phone + password → saves to userRegistry → OTP verify.

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import { registerUser } from "@/store/userRegistry";
import { RegisterSchema, RegisterFormData } from "@/validations/auth.validation";

export default function HomemakerRegister() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      accepted: false,
    },
  });

  const accepted = watch("accepted");

  const onSubmit = (data: RegisterFormData) => {
    try {
      registerUser({
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: "HOMEMAKER",
      });

      // Navigate to email OTP verification, carry role + email so
      // VerifyEmail can route correctly after verification.
      router.push({
        pathname: "/(auth)/verify-email",
        params: { email: data.email, role: "homemaker" },
      });
    } catch (e: any) {
      if (e?.message === "EMAIL_TAKEN") {
        Alert.alert(
          "Email Already Registered",
          "An account with this email already exists. Please log in instead.",
        );
      } else {
        Alert.alert("Registration Failed", "Please try again.");
      }
    }
  };

  return (
    <View>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.roleTag}>
          <Ionicons name="storefront-outline" size={14} color="#B35A00" />
          <AppText variant="caption" weight="bold" color="#B35A00" style={{ marginLeft: 5 }}>
            HOMEMAKER
          </AppText>
        </View>
        <AppText variant="h2" weight="bold" style={styles.title}>
          Create Your Account
        </AppText>
        <AppText variant="bodySmall" color="#6B7280" style={styles.subtitle}>
          Join MayBhojan and share your home cooking with your neighbourhood.
        </AppText>
      </View>

      {/* Fields */}
      <Controller
        control={control}
        name="fullName"
        render={({ field, fieldState }) => (
          <AppInput
            label="Full Name"
            placeholder="Your full name"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            autoCapitalize="words"
            error={fieldState.error?.message}
          />
        )}
      />

      <View style={styles.gap}>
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
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </View>

      <View style={styles.gap}>
        <Controller
          control={control}
          name="phone"
          render={({ field, fieldState }) => (
            <AppInput
              label="Mobile Number"
              placeholder="+91 98765 43210"
              keyboardType="phone-pad"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </View>

      <View style={styles.gap}>
        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <AppInput
              label="Create Password"
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              secureTextEntry={!showPassword}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              rightIcon={
                <Pressable onPress={() => setShowPassword((v) => !v)}>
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

      {/* Terms */}
      <Pressable
        style={styles.termsRow}
        onPress={() => setValue("accepted", !accepted)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: accepted }}
      >
        <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
          {accepted && (
            <Ionicons name="checkmark" size={13} color="#FFFFFF" />
          )}
        </View>
        <AppText variant="bodySmall" color="#4B5563" style={styles.termsText}>
          I agree to the{" "}
          <AppText variant="bodySmall" color="#F28C28" weight="bold">
            Terms of Service
          </AppText>{" "}
          and{" "}
          <AppText variant="bodySmall" color="#F28C28" weight="bold">
            Privacy Policy
          </AppText>
        </AppText>
      </Pressable>

      <AppButton
        title="Create Account"
        loading={isSubmitting}
        disabled={!accepted}
        style={styles.btn}
        onPress={handleSubmit(onSubmit)}
      />

      {/* Sign in link */}
      <View style={styles.signinRow}>
        <AppText variant="bodySmall" color="#6B7280">
          Already have an account?
        </AppText>
        <Pressable onPress={() => router.push("/(auth)/login")}>
          <AppText variant="bodySmall" weight="bold" color="#F28C28" style={{ marginLeft: 5 }}>
            Sign In
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 24,
  },
  roleTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0E0",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },
  title: {
    marginBottom: 6,
    color: "#1C0A00",
  },
  subtitle: {
    lineHeight: 20,
    color: "#6B7280",
  },
  gap: {
    marginTop: 16,
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 20,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 1,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: "#F28C28",
    borderColor: "#F28C28",
  },
  termsText: {
    flex: 1,
    marginLeft: 10,
    lineHeight: 20,
  },
  btn: {
    marginTop: 24,
  },
  signinRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
});
