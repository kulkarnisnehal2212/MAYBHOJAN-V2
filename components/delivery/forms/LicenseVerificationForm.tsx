import { useState } from "react";
import { router } from "expo-router";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

import DeliveryLayout from "../layout/DeliveryLayout";
import UploadLicenseCard from "../common/UploadLicenseCard";
import VerificationInfoCard from "../common/VerificationInfoCard";

export default function LicenseVerificationForm() {
  const [license, setLicense] = useState<ImagePicker.ImagePickerAsset | null>(
    null,
  );

  async function pickLicense() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required", "Please allow gallery permission.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
    });

    if (!result.canceled) {
      setLicense(result.assets[0]);
    }
  }

  function handleContinue() {
    if (!license) {
      Alert.alert(
        "Driving License Required",
        "Please upload your Driving License.",
      );
      return;
    }

    router.push("/(delivery)/verification-pending");
  }

  return (
    <DeliveryLayout
      title="License Verification"
      subtitle="Upload a clear photo of your driving license for verification."
      currentStep={2}
      onContinue={handleContinue}
    >
      <UploadLicenseCard
        uploaded={!!license}
        fileName={license?.fileName}
        onPress={pickLicense}
      />

      <VerificationInfoCard />
    </DeliveryLayout>
  );
}
