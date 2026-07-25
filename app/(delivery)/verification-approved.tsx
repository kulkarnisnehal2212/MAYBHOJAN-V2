import VerificationApproved from "@/components/delivery/status/VerificationApproved";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerificationApprovedScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF9F5" }}>
      <VerificationApproved />
    </SafeAreaView>
  );
}
