import { SafeAreaView } from "react-native-safe-area-context";

import VerifyResetOTPForm from "@/components/auth/VerifyResetOTPForm";

export default function VerifyResetOTPScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF",
      }}
    >
      <VerifyResetOTPForm />
    </SafeAreaView>
  );
}
