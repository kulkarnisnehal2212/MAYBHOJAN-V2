// components/delivery/common/VerificationInfoCard.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

export default function VerificationInfoCard() {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name="lock-closed" size={18} color="#FFFFFF" />
      </View>
      <View style={styles.text}>
        <AppText variant="label" weight="bold" color="#1C4A30" style={{ marginBottom: 3 }}>
          Secure Verification
        </AppText>
        <AppText variant="caption" color="#2D6A4F" style={{ lineHeight: 18 }}>
          Your license is encrypted and only reviewed by the MayBhojan
          verification team. It is never shared with third parties.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#ECFDF5",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#A7F3D0",
    marginTop: 16,
    alignItems: "flex-start",
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    flexShrink: 0,
  },
  text: { flex: 1 },
});
