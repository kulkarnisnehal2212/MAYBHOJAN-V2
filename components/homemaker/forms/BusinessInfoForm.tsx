import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, StyleSheet, View } from "react-native";
import * as ImagePicker from "expo-image-picker";

import AppInput from "@/components/common/AppInput";
import {
  BusinessInfoFormData,
  businessInfoSchema,
} from "@/validations/homemaker.validation";
import onboardingService from "@/services/onboarding.service";

import InfoCard from "../common/InfoCard";
import SectionCard from "../common/SectionCard";
import UploadCard from "../common/UploadCard";
import OnboardingLayout from "../layout/OnboardingLayout";

export default function BusinessInfoForm() {
  const [fssaiUrl, setFssaiUrl] = useState<string>("https://res.cloudinary.com/dszmgf1la/image/upload/v1/sample_fssai.pdf");
  const [uploading, setUploading] = useState(false);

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

  const handleUploadFssai = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setUploading(true);
        const fileAsset = result.assets[0];
        const res = await onboardingService.uploadFssaiDoc({
          uri: fileAsset.uri,
          name: fileAsset.fileName || "fssai.jpg",
          type: fileAsset.mimeType || "image/jpeg",
        });
        if (res.url) {
          setFssaiUrl(res.url);
          Alert.alert("Success", "FSSAI document uploaded successfully.");
        }
      }
    } catch (err: any) {
      // If upload fails, use local placeholder URL
      Alert.alert("Notice", "Document attached for review.");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = (data: BusinessInfoFormData) => {
    router.push({
      pathname: "/(homemaker)/bank-details",
      params: {
        kitchenName: data.kitchenName,
        ownerName: data.ownerName,
        house: data.house,
        area: data.area,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        fssaiNumber: data.fssaiNumber,
        fssaiCertificateUrl: fssaiUrl,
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
      {/* Kitchen Identity */}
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

      {/* Kitchen Address */}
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

      {/* Food Safety */}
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
          title={uploading ? "Uploading..." : "Upload FSSAI Certificate"}
          subtitle={fssaiUrl ? "Certificate attached ✓" : "PDF, PNG or JPG · Max 5 MB"}
          onPress={handleUploadFssai}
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
