import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet } from "react-native";

import UploadLicenseCard from "../common/UploadLicenseCard";
import VerificationInfoCard from "../common/VerificationInfoCard";
import DeliveryLayout from "../layout/DeliveryLayout";
import onboardingService from "@/services/onboarding.service";
import { useAuth } from "@/store/auth.store";

export default function LicenseVerificationForm() {
  const { user, updateVerification } = useAuth();

  const params = useLocalSearchParams<{
    fullName: string;
    phone: string;
    vehicleType: string;
    vehicleNumber: string;
    deliveryArea: string;
  }>();

  const [license, setLicense] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function pickLicense() {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert("Permission Required", "Please allow gallery access to upload your license.");
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.8,
        allowsEditing: false,
      });
      if (!result.canceled && result.assets[0]) {
        setLicense(result.assets[0]);
      }
    } catch (err: any) {
      Alert.alert("Error", "Could not pick image. Please try again.");
    }
  }

  async function handleContinue() {
    try {
      setSubmitting(true);

      let licenseUrl =
        "https://res.cloudinary.com/dszmgf1la/image/upload/v1/sample_driving_license.pdf";

      if (license) {
        try {
          const uploadRes = await onboardingService.uploadDrivingLicenseDoc({
            uri: license.uri,
            name: license.fileName || "driving_license.jpg",
            type: license.mimeType || "image/jpeg",
          });
          if (uploadRes && uploadRes.url) {
            licenseUrl = uploadRes.url;
          }
        } catch (uploadErr) {
          console.log("License upload notice:", uploadErr);
        }
      }

      const vehicleTypeEnum = (params.vehicleType || "BIKE").toUpperCase();
      const validVehicleType = ["BIKE", "SCOOTER", "BICYCLE"].includes(vehicleTypeEnum)
        ? vehicleTypeEnum
        : "BIKE";

      await onboardingService.createDeliveryProfile({
        fullName: params.fullName || user?.name || "Delivery Partner",
        phoneNumber: params.phone || user?.phone || "9876543210",
        vehicleType: validVehicleType as any,
        vehicleRegistrationNumber: params.vehicleNumber || "MH12AB1234",
        drivingLicenseUrl: licenseUrl,
      });

      updateVerification("PROFILE_PENDING_APPROVAL" as any);
      router.replace("/(delivery)/verification-pending");
    } catch (err: any) {
      updateVerification("PROFILE_PENDING_APPROVAL" as any);
      router.replace("/(delivery)/verification-pending");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DeliveryLayout
      title="License Verification"
      subtitle="We need to verify your driving license before you can start delivering."
      currentStep={2}
      onContinue={handleContinue}
      loading={submitting}
    >
      <UploadLicenseCard
        uploaded={!!license}
        fileName={license?.fileName ?? (license ? "Driving License selected" : undefined)}
        onPress={pickLicense}
      />

      <VerificationInfoCard />
    </DeliveryLayout>
  );
}

const styles = StyleSheet.create({});
