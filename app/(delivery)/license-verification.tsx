import { SafeAreaView } from "react-native-safe-area-context";

import LicenseVerificationForm from "@/components/delivery/forms/LicenseVerificationForm";

export default function LicenseVerificationScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF9F5",
      }}
    >
      <LicenseVerificationForm />
    </SafeAreaView>
  );
}
