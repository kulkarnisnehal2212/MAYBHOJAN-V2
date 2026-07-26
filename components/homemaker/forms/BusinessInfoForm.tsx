// components/homemaker/forms/BusinessInfoForm.tsx
// Step 1 of homemaker onboarding — kitchen info, address, FSSAI.

import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";

import AppInput from "@/components/common/AppInput";
import {
    BusinessInfoFormData,
    businessInfoSchema,
} from "@/validations/homemaker.validation";

import InfoCard from "../common/InfoCard";
import SectionCard from "../common/SectionCard";
import UploadCard from "../common/UploadCard";
import OnboardingLayout from "../layout/OnboardingLayout";

export default function BusinessInfoForm() {
  const { control, handleSubmit } = useForm<BusinessInfoFormData>({
    resolver: zodResolver(businessInfoSchema),
    defaultValues: {
      kitchenName: "",
      ownerName: "",
      house: "",
      area: "",
      city: "",
      state: "",
      pincode: "",
      fssaiNumber: "",
    },
  });

  const onSubmit = (data: BusinessInfoFormData) => {
    router.push({
      pathname: "/(homemaker)/bank-details",
      params: {
        kitchenName: data.kitchenName,
        ownerName: data.ownerName,
        fssaiNumber: data.fssaiNumber,
        address: `${data.house}, ${data.area}, ${data.city}, ${data.state} - ${data.pincode}`,
      },
    });
  };

  return (
    <OnboardingLayout
      title="Set Up Your Kitchen"
      subtitle="Tell us about your home kitchen. This helps customers find and trust you."
      currentStep={1}
      onContinue={handleSubmit(onSubmit)}
    >
      {/* ── Kitchen Identity ── */}
      <SectionCard
        title="Kitchen Identity"
        subtitle="How customers will see you on the app"
        icon="storefront-outline"
      >
        <Controller
          control={control}
          name="kitchenName"
          render={({ field, fieldState }) => (
            <AppInput
              label="Kitchen Name"
              placeholder="e.g. Aai's Home Kitchen"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="ownerName"
          render={({ field, fieldState }) => (
            <AppInput
              label="Owner / Chef Name"
              placeholder="Your full name"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              autoCapitalize="words"
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      {/* ── Business Address ── */}
      <SectionCard
        title="Kitchen Address"
        subtitle="Where orders will be prepared"
        icon="location-outline"
      >
        <Controller
          control={control}
          name="house"
          render={({ field, fieldState }) => (
            <AppInput
              label="Flat / House No."
              placeholder="e.g. 12B, Sunrise Apartments"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="area"
          render={({ field, fieldState }) => (
            <AppInput
              label="Area / Locality"
              placeholder="e.g. Koregaon Park"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
        {/* City + State side by side */}
        <View style={styles.row}>
          <View style={styles.half}>
            <Controller
              control={control}
              name="city"
              render={({ field, fieldState }) => (
                <AppInput
                  label="City"
                  placeholder="Pune"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
          </View>
          <View style={styles.half}>
            <Controller
              control={control}
              name="state"
              render={({ field, fieldState }) => (
                <AppInput
                  label="State"
                  placeholder="Maharashtra"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
          </View>
        </View>
        <Controller
          control={control}
          name="pincode"
          render={({ field, fieldState }) => (
            <AppInput
              label="Pincode"
              placeholder="411001"
              keyboardType="number-pad"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      {/* ── Food Safety ── */}
      <SectionCard
        title="Food Safety"
        subtitle="Required by FSSAI regulations"
        icon="shield-checkmark-outline"
      >
        <Controller
          control={control}
          name="fssaiNumber"
          render={({ field, fieldState }) => (
            <AppInput
              label="FSSAI License Number"
              placeholder="14-digit registration number"
              keyboardType="number-pad"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
        <UploadCard
          title="Upload FSSAI Certificate"
          subtitle="PDF, PNG or JPG · Max 5 MB"
          onPress={() => {}}
        />
      </SectionCard>

      <InfoCard
        title="Kitchen Visibility"
        description="Customers will discover your kitchen using this information. You can update these details anytime from your profile settings."
      />
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 12,
  },
  half: {
    flex: 1,
  },
});
