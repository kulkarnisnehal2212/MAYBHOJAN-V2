import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

// Next module
import OTPInput from "./OTPInput";
import ResendTimer from "./ResendTimer";

export default function VerifyEmail() {
  const { email, role } = useLocalSearchParams<{
    email: string;
    role: string;
  }>();

  const otp = "123456"; // Temporary

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color="#1F2937" />
      </Pressable>

      <View style={styles.iconContainer}>
        <Ionicons name="mail-open" size={38} color="#FFFFFF" />
      </View>

      <AppText variant="h2" align="center">
        Verify Your Email
      </AppText>

      <AppText variant="body" align="center" style={styles.subtitle}>
        We've sent a 6-digit verification
        {"\n"}
        code to
      </AppText>

      <AppText variant="body" align="center" style={styles.email}>
        {email}
      </AppText>

      <OTPInput />

      <AppButton
        title="Verify"
        disabled={otp.length !== 6}
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/(auth)/complete-profile",
            params: {
              role,
            },
          })
        }
      />

      <ResendTimer />

      <View style={styles.bottom}>
        <View style={[styles.card, { backgroundColor: "#F0FFF5" }]}>
          <Ionicons name="shield-checkmark-outline" size={22} color="#2E7D32" />

          <AppText variant="caption" style={{ marginTop: 10 }}>
            Secure
          </AppText>
        </View>

        <View style={[styles.card, { backgroundColor: "#F5FAFF" }]}>
          <Ionicons name="flash-outline" size={22} color="#2563EB" />

          <AppText variant="caption" style={{ marginTop: 10 }}>
            Fast
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },

  back: {
    position: "absolute",
    top: 0,
    left: 0,
  },

  iconContainer: {
    width: 82,
    height: 82,
    borderRadius: 22,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 28,
  },

  subtitle: {
    marginTop: 10,
    color: "#6B7280",
  },

  email: {
    marginTop: 6,
    fontWeight: "700",
  },

  button: {
    marginTop: 30,
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 50,
  },

  card: {
    width: "47%",
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: "center",
  },
});
