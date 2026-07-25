// components/delivery/forms/PersonalInfoForm.tsx
// Step 1 — personal details + vehicle info.

import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";

import AppInput from "@/components/common/AppInput";
import FormSection from "../common/FormSection";
import InfoBanner from "../common/InfoBanner";
import VehicleSelector from "../common/VehicleSelector";
import DeliveryLayout from "../layout/DeliveryLayout";

import {
    PersonalInfoFormData,
    personalInfoSchema,
} from "@/validations/delivery.validation";

export default function PersonalInfoForm() {
  const { control, handleSubmit } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      vehicleType: "",
      vehicleNumber: "",
      deliveryArea: "",
    },
  });

  const onSubmit = (data: PersonalInfoFormData) => {
    router.push({
      pathname: "/(delivery)/license-verification",
      params: {
        fullName: data.fullName,
        phone: data.phone,
        vehicleType: data.vehicleType,
        vehicleNumber: data.vehicleNumber,
        deliveryArea: data.deliveryArea,
      },
    });
  };

  return (
    <DeliveryLayout
      title="Personal Info"
      subtitle="Tell us about yourself and your vehicle. This is used for delivery assignment."
      currentStep={1}
      onContinue={handleSubmit(onSubmit)}
    >
      {/* Personal Details */}
      <FormSection
        title="Personal Details"
        subtitle="Used for account setup and order dispatch"
        icon="person-outline"
      >
        <Controller
          control={control}
          name="fullName"
          render={({ field, fieldState }) => (
            <AppInput
              label="Full Name"
              placeholder="As on your driving license"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              autoCapitalize="words"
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
              placeholder="+91 98765 43210"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              keyboardType="phone-pad"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="deliveryArea"
          render={({ field, fieldState }) => (
            <AppInput
              label="Delivery Area"
              placeholder="City or locality (e.g. Koregaon Park)"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </FormSection>

      {/* Vehicle Details */}
      <FormSection
        title="Vehicle Details"
        subtitle="Select your vehicle type"
        icon="bicycle-outline"
      >
        <Controller
          control={control}
          name="vehicleType"
          render={({ field, fieldState }) => (
            <>
              <VehicleSelector value={field.value} onChange={field.onChange} />
              {fieldState.error && (
                <AppInput
                  value=""
                  onChangeText={() => {}}
                  error={fieldState.error.message}
                  style={{ height: 0, borderWidth: 0, padding: 0, margin: 0 }}
                />
              )}
            </>
          )}
        />
        <Controller
          control={control}
          name="vehicleNumber"
          render={({ field, fieldState }) => (
            <AppInput
              label="Vehicle Registration Number"
              placeholder="e.g. MH12AB1234"
              value={field.value}
              onChangeText={(t) => field.onChange(t.toUpperCase())}
              onBlur={field.onBlur}
              autoCapitalize="characters"
              error={fieldState.error?.message}
            />
          )}
        />
      </FormSection>

      <InfoBanner />
    </DeliveryLayout>
  );
}
