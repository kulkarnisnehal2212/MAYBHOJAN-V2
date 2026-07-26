// components/delivery/forms/LicenseVerificationForm.tsx
// Step 2 — license upload with web-safe fallback.
// On native: picks an image from the gallery.
// On web: ImagePicker is unavailable — user confirms via a checkbox instead.

import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Platform, Pressable, StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";
import UploadLicenseCard from "../common/UploadLicenseCard";
import VerificationInfoCard from "../common/VerificationInfoCard";
import DeliveryLayout from "../layout/DeliveryLayout";

import { useApplicationStore } from "@/store/application.store";
import { useAuth } from "@/store/auth.store";

export default function LicenseVerificationForm() {
  const { user, updateVerification } = useAuth();
  const { submitDelivery } = useApplicationStore();

  const params = useLocalSearchParams<{
    fullName: string;
    phone: string;
    vehicleType: string;
    vehicleNumber: string;
    deliveryArea: string;
  }>();

  // Native: track the picked image asset
  const [license, setLicense] = useState<ImagePicker.ImagePickerAsset | null>(null);
  // Web: user confirms they have a valid license via checkbox
  const [webConfirmed, setWebConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isWeb = Platform.OS === "web";
  const isReady = isWeb ? webConfirmed : !!license;

  async function pickLicense() {
    if (isWeb) return; // handled by checkbox on web
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Please allow gallery access.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
    });
    if (!result.canceled) setLicense(result.assets[0]);
  }

  function handleContinue() {
    if (!isReady) {
      Alert.alert(
        isWeb ? "Confirmation Required" : "Driving License Required",
        isWeb
          ? "Please confirm you have a valid driving license."
          : "Please upload your Driving License photo.",
      );
      return;
    }

    try {
      setSubmitting(true);

      // Build a license identifier — filename on native, "confirmed" on web
      const licenseRef = isWeb
        ? "web_confirmed"
        : (license?.fileName ?? license?.uri?.split("/").pop() ?? "license_uploaded");

      submitDelivery({
        applicantId: user?.id ?? "DL_UNAUTH",
        applicantName: params.fullName ?? user?.name ?? "Delivery Partner",
        email: user?.email ?? "",
        phone: params.phone ?? user?.phone ?? "",
        vehicleType: params.vehicleType ?? "Bike",
        vehicleNumber: params.vehicleNumber ?? "",
        drivingLicense: licenseRef,
        deliveryArea: params.deliveryArea ?? "",
      });

      updateVerification("SUBMITTED");
      router.replace("/(delivery)/verification-pending");
    } catch {
      Alert.alert("Submission Failed", "Please try again.");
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
      {isWeb ? (
        // ── Web fallback: checkbox confirmation ───────────────────────────
        <View style={styles.webCard}>
          <View style={styles.webIconWrap}>
            <Ionicons name="card-outline" size={32} color="#F28C28" />
          </View>
          <AppText variant="title" weight="bold" style={styles.webTitle}>
            Driving License
          </AppText>
          <AppText variant="bodySmall" color="#6B7280" style={styles.webDesc}>
            Document upload is available on the mobile app. Please confirm
            below that you hold a valid driving license.
          </AppText>
          <Pressable
            style={styles.checkRow}
            onPress={() => setWebConfirmed((v) => !v)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: webConfirmed }}
          >
            <View style={[styles.checkbox, webConfirmed && styles.checkboxChecked]}>
              {webConfirmed && (
                <Ionicons name="checkmark" size={14} color="#FFFFFF" />
              )}
            </View>
            <AppText variant="bodySmall" style={{ flex: 1, marginLeft: 12, lineHeight: 20 }}>
              I confirm that I hold a valid driving license and will upload a
              photo on the mobile app.
            </AppText>
          </Pressable>
        </View>
      ) : (
        // ── Native: image picker ──────────────────────────────────────────
        <UploadLicenseCard
          uploaded={!!license}
          fileName={license?.fileName ?? (license ? "License selected" : undefined)}
          onPress={pickLicense}
        />
      )}

      <VerificationInfoCard />
    </DeliveryLayout>
  );
}

const styles = StyleSheet.create({
  webCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#EFE5DB",
    alignItems: "center",
    marginTop: 8,
  },
  webIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  webTitle: {
    marginBottom: 10,
  },
  webDesc: {
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  checkRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    width: "100%",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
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
});
