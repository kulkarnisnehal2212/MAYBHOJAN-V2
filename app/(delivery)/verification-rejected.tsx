import VerificationRejected from "@/components/delivery/status/VerificationRejected";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerificationRejectedScreen() {
  const { reason } = useLocalSearchParams<{ reason: string }>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF9F5" }}>
      <VerificationRejected reason={reason} />
    </SafeAreaView>
  );
}
