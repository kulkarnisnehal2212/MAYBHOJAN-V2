import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import AppInput from "@/components/common/AppInput";
import {
  businessInfoSchema,
  BusinessInfoFormData,
} from "@/validations/homemaker.validation";

import OnboardingLayout from "../layout/OnboardingLayout";
import SectionCard from "../common/SectionCard";
import UploadCard from "../common/UploadCard";
import InfoCard from "../common/InfoCard";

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
    console.log("Business Info:", data);

    // TODO:
    // Save to Zustand / Context / API

    router.push("/(homemaker)/bank-details");
  };

  return (
    <OnboardingLayout
      title="Join our Kitchens"
      subtitle="Share your culinary heritage with your neighborhood.\nLet's get your business profile set up."
      currentStep={1}
      onContinue={handleSubmit(onSubmit)}
    >
      <SectionCard title="Kitchen Information">
        <Controller
          control={control}
          name="kitchenName"
          render={({ field, fieldState }) => (
            <AppInput
              label="Kitchen Name"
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
              label="Owner Name"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      <SectionCard title="Business Address">
        <Controller
          control={control}
          name="house"
          render={({ field, fieldState }) => (
            <AppInput
              label="House / Flat"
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
              label="Area"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="city"
          render={({ field, fieldState }) => (
            <AppInput
              label="City"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="state"
          render={({ field, fieldState }) => (
            <AppInput
              label="State"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="pincode"
          render={({ field, fieldState }) => (
            <AppInput
              label="Pincode"
              keyboardType="number-pad"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      <SectionCard title="Food Safety">
        <Controller
          control={control}
          name="fssaiNumber"
          render={({ field, fieldState }) => (
            <AppInput
              label="FSSAI Number"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <UploadCard
          title="Upload FSSAI Certificate"
          onPress={() => {
            // TODO: Document Picker
          }}
        />
      </SectionCard>

      <InfoCard
        title="Kitchen Visibility"
        description="Customers will discover your kitchen using this information. You can update these details later from your profile."
      />
    </OnboardingLayout>
  );
}
