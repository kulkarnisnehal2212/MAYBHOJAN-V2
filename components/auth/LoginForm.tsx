import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import { LoginSchema, LoginFormData } from "@/validations/auth.validation";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      console.log("Login Data:", data);

      router.replace("/(customer)");
    } catch (error) {
      console.log(error);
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
            placeholder="name@gmail.com"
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
        style={{
          alignSelf: "flex-end",
          marginTop: 12,
        }}
        onPress={() => router.push("/(auth)/forgot-password")}
      >
        <AppText variant="bodySmall" color="#FF6B35">
          Forgot Password?
        </AppText>
      </Pressable>

      <AppButton
        title="Log In"
        loading={isSubmitting}
        style={{
          marginTop: 28,
        }}
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  );
}
