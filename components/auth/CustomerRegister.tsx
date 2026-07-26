import { View, Pressable, Alert } from "react-native";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";
import authService from "@/services/auth.service";

import {
  RegisterSchema,
  RegisterFormData,
} from "@/validations/auth.validation";

export default function CustomerRegister() {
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

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await authService.registerCustomer({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });

      router.push({
        pathname: "/(auth)/verify-email",
        params: { email: data.email, role: "customer", password: data.password },
      });
    } catch (e: any) {
      Alert.alert("Registration Failed", e?.message || "Could not complete registration.");
    }
  };

  return (
    <View>
      <AppText variant="h1" align="center">
        Create Account
      </AppText>

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={{ marginTop: 8, marginBottom: 30 }}
      >
        Join our community of home-food lovers.
      </AppText>

      <Controller
        control={control}
        name="fullName"
        render={({ field, fieldState }) => (
          <AppInput
            label="Full Name"
            placeholder="Asha Sharma"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <AppInput
            label="Email"
            placeholder="asha@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="phone"
        render={({ field, fieldState }) => (
          <AppInput
            label="Mobile Number"
            placeholder="9876543210"
            keyboardType="phone-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AppInput
            label="Create Password"
            placeholder="••••••••"
            secureTextEntry
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Pressable
        onPress={() => setValue("accepted", !accepted)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: 12,
        }}
      >
        <View
          style={{
            width: 20,
            height: 20,
            borderWidth: 1,
            borderRadius: 4,
            borderColor: "#FF6B35",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: accepted ? "#FF6B35" : "#FFF",
          }}
        >
          {accepted && (
            <AppText color="#FFF" style={{ fontSize: 12 }}>
              ✓
            </AppText>
          )}
        </View>

        <AppText
          variant="bodySmall"
          style={{
            marginLeft: 10,
            flex: 1,
          }}
        >
          I agree to the Terms & Privacy Policy
        </AppText>
      </Pressable>

      <AppButton
        title="Create Account"
        loading={isSubmitting}
        disabled={!accepted}
        style={{ marginTop: 30 }}
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  );
}
