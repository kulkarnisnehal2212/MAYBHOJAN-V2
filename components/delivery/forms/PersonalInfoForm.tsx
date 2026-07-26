import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import DeliveryLayout from "../layout/DeliveryLayout";
import FormSection from "../common/FormSection";
import VehicleSelector from "../common/VehicleSelector";
import InfoBanner from "../common/InfoBanner";

import {
  personalInfoSchema,
  PersonalInfoFormData,
} from "./personalInfo.schema";

export default function PersonalInfoForm() {
  const { control, handleSubmit } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),

    defaultValues: {
      fullName: "",
      phone: "",
      //   email: "",
      city: "",
      vehicleType: "",
      vehicleNumber: "",
    },
  });

  function onSubmit(data: PersonalInfoFormData) {
    console.log(data);

    router.push("/(delivery)/license-verification");
  }

  return (
    <DeliveryLayout
      title="Become a Delivery Partner"
      subtitle="Complete your profile to start earning with MayBhojan."
      currentStep={1}
      onContinue={handleSubmit(onSubmit)}
    >
      {/* ---------------- Personal Details ---------------- */}

      <FormSection
        title="Personal Details"
        subtitle="Tell us who you are"
        icon="person-outline"
      >
        <Controller
          control={control}
          name="fullName"
          render={({ field, fieldState }) => (
            <>
              <AppText variant="label" weight="bold">
                Full Name
              </AppText>

              <AppInput
                placeholder="Enter your full name"
                leftIcon={
                  <Ionicons name="person-outline" size={20} color="#8A8A8A" />
                }
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            </>
          )}
        />

        <Controller
          control={control}
          name="phone"
          render={({ field, fieldState }) => (
            <>
              <AppText variant="label" weight="bold">
                Mobile Number
              </AppText>

              <AppInput
                placeholder="9876543210"
                keyboardType="phone-pad"
                leftIcon={
                  <Ionicons name="call-outline" size={20} color="#8A8A8A" />
                }
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            </>
          )}
        />

        {/* <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <>
              <AppText variant="label" weight="bold">
                Email Address
              </AppText>

              <AppInput
                placeholder="example@gmail.com"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon={
                  <Ionicons name="mail-outline" size={20} color="#8A8A8A" />
                }
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            </>
          )}
        /> */}
      </FormSection>

      {/* ---------------- Vehicle Details ---------------- */}

      <FormSection
        title="Vehicle Details"
        subtitle="Choose your delivery vehicle"
        icon="bicycle-outline"
      >
        <Controller
          control={control}
          name="vehicleType"
          render={({ field, fieldState }) => (
            <>
              <VehicleSelector value={field.value} onChange={field.onChange} />

              {fieldState.error && (
                <AppText
                  variant="caption"
                  color="#DC2626"
                  style={{ marginTop: 8 }}
                >
                  {fieldState.error.message}
                </AppText>
              )}
            </>
          )}
        />

        <Controller
          control={control}
          name="vehicleNumber"
          render={({ field, fieldState }) => (
            <>
              <AppText variant="label" weight="bold">
                Vehicle Registration Number
              </AppText>

              <AppInput
                placeholder="MH12AB1234"
                autoCapitalize="characters"
                leftIcon={
                  <Ionicons
                    name="car-sport-outline"
                    size={20}
                    color="#8A8A8A"
                  />
                }
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            </>
          )}
        />
      </FormSection>

      {/* ---------------- Delivery Area ---------------- */}

      <FormSection
        title="Delivery Area"
        subtitle="Where will you deliver?"
        icon="location-outline"
      >
        <Controller
          control={control}
          name="city"
          render={({ field, fieldState }) => (
            <>
              <AppText variant="label" weight="bold">
                City
              </AppText>

              <AppInput
                placeholder="Pune"
                leftIcon={
                  <Ionicons name="location-outline" size={20} color="#8A8A8A" />
                }
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            </>
          )}
        />
      </FormSection>

      <InfoBanner />
    </DeliveryLayout>
  );
}
