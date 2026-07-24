import { SafeAreaView } from "react-native-safe-area-context";

import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF",
      }}
    >
      <ForgotPasswordForm />
    </SafeAreaView>
  );
}
