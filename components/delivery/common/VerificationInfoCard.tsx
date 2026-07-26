import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

export default function VerificationInfoCard() {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Ionicons name="shield-checkmark" size={18} color="#FFFFFF" />
      </View>

      <View style={{ flex: 1 }}>
        <AppText variant="label" weight="bold">
          Secure Verification
        </AppText>

        <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 4 }}>
          Your license is encrypted and securely stored. It is only used for
          identity verification.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    backgroundColor: "#EEF8F2",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
  },

  icon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#34A853",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
});
