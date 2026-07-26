import { SafeAreaView } from "react-native-safe-area-context";

import PasswordResetSuccess from "@/components/auth/PasswordResetSuccess";

export default function PasswordResetSuccessScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
      }}
    >
      <PasswordResetSuccess />
    </SafeAreaView>
  );
}
