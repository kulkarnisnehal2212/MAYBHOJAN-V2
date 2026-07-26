import { SafeAreaView } from "react-native-safe-area-context";

import CreateNewPasswordForm from "@/components/auth/CreateNewPasswordForm";

export default function CreateNewPasswordScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF",
      }}
    >
      <CreateNewPasswordForm />
    </SafeAreaView>
  );
}
