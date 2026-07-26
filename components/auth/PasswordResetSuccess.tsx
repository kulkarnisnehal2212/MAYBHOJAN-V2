// components/auth/PasswordResetSuccess.tsx

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

export default function PasswordResetSuccess() {
  return (
    <View style={styles.container}>
      {/* Success ring */}
      <View style={styles.outerRing}>
        <View style={styles.innerCircle}>
          <Ionicons name="checkmark" size={40} color="#FFFFFF" />
        </View>
      </View>

      <AppText variant="h2" weight="bold" align="center" color="#1C0A00" style={styles.title}>
        Password Reset!
      </AppText>

      <AppText variant="body" align="center" color="#6B7280" style={styles.subtitle}>
        Your password has been updated successfully.{"\n"}
        You can now log in with your new password.
      </AppText>

      {/* What's next card */}
      <View style={styles.card}>
        {[
          { icon: "lock-closed-outline",   text: "Your account is now secured with the new password." },
          { icon: "shield-checkmark-outline", text: "Never share your password with anyone." },
          { icon: "notifications-outline",  text: "You'll be notified of any suspicious activity." },
        ].map((item, i) => (
          <View key={i} style={styles.tipRow}>
            <View style={styles.tipIcon}>
              <Ionicons name={item.icon as any} size={16} color="#F28C28" />
            </View>
            <AppText variant="bodySmall" color="#4B5563" style={{ flex: 1, lineHeight: 20 }}>
              {item.text}
            </AppText>
          </View>
        ))}
      </View>

      <AppButton
        title="Back to Login"
        variant="primary"
        onPress={() => router.replace("/(auth)/login")}
        style={styles.btn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  outerRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
  },
  innerCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#22C55E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  title: { marginBottom: 12 },
  subtitle: { lineHeight: 26, marginBottom: 32, paddingHorizontal: 8 },
  card: {
    width: "100%",
    backgroundColor: "#FFF9F5",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F0E6DC",
    marginBottom: 32,
    gap: 14,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  tipIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  btn: { width: "100%" },
});
