import { SafeAreaView } from "react-native-safe-area-context";

import VerificationPending from "@/components/delivery/status/VerificationPending";

export default function VerificationPendingScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF9F5",
      }}
    >
      <VerificationPending />
    </SafeAreaView>
  );
}
