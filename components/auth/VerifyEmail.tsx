import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import OTPInput from "./OTPInput";
import ResendTimer from "./ResendTimer";
import authService from "@/services/auth.service";
import { useAuth } from "@/store/auth.store";

export default function VerifyEmail() {
  const { email, role, password } = useLocalSearchParams<{
    email: string;
    role: string;
    password?: string;
  }>();

  const { login } = useAuth();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setError("");
    if (otp.length !== 6) {
      setError("Please enter the 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      await authService.verifyOtp({
        email: email ?? "",
        otp,
      });

      // Automatically log in user if password is provided
      if (password) {
        try {
          const loginRes = await authService.login({
            email: email ?? "",
            password,
          });

          const u = loginRes.data;
          if (u) {
            login({
              id: u.email,
              name: u.fullName || "User",
              email: u.email,
              role: u.role === "DELIVERY_PARTNER" ? "DELIVERY" : (u.role as any),
              verificationStatus: u.accountStatus as any,
            });
          }

          setLoading(false);
          // Route immediately to profile setup screen
          switch (role) {
            case "homemaker":
              router.replace("/(homemaker)/business-info");
              return;
            case "delivery":
              router.replace("/(delivery)/personal-info");
              return;
            case "customer":
            default:
              router.replace("/(customer)");
              return;
          }
        } catch {
          // Fallback to login screen if auto-login fails
        }
      }

      setLoading(false);
      Alert.alert(
        "Email Verified",
        "Your email has been verified successfully. Please log in to complete your account.",
        [
          {
            text: "Go to Login",
            onPress: () => router.replace("/(auth)/login"),
          },
        ]
      );
    } catch (err: any) {
      setLoading(false);
      const msg = err?.message || "";
      if (msg.includes("already verified") || msg.includes("OTP not found")) {
        // If already verified, attempt auto-login if password available
        if (password) {
          try {
            const loginRes = await authService.login({
              email: email ?? "",
              password,
            });
            const u = loginRes.data;
            if (u) {
              login({
                id: u.email,
                name: u.fullName || "User",
                email: u.email,
                role: u.role === "DELIVERY_PARTNER" ? "DELIVERY" : (u.role as any),
                verificationStatus: u.accountStatus as any,
              });

              switch (role) {
                case "homemaker":
                  router.replace("/(homemaker)/business-info");
                  return;
                case "delivery":
                  router.replace("/(delivery)/personal-info");
                  return;
                default:
                  router.replace("/(customer)");
                  return;
              }
            }
          } catch {
            // fallback below
          }
        }

        Alert.alert(
          "Already Verified",
          "This email is already verified. Please log in to your account.",
          [
            {
              text: "Go to Login",
              onPress: () => router.replace("/(auth)/login"),
            },
          ]
        );
      } else {
        setError(msg || "OTP verification failed.");
      }
    }
  };

  const handleResend = async () => {
    try {
      await authService.resendOtp({ email: email ?? "" });
      Alert.alert("Success", "A new OTP code has been sent to your email.");
    } catch (err: any) {
      Alert.alert("Error", err?.message || "Failed to resend OTP.");
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color="#1F2937" />
      </Pressable>

      {/* Icon */}
      <View style={styles.iconContainer}>
        <Ionicons name="mail-open" size={38} color="#FFFFFF" />
      </View>

      <AppText variant="h2" weight="bold" align="center" style={styles.title}>
        Verify Your Email
      </AppText>

      <AppText variant="body" align="center" color="#6B7280" style={styles.subtitle}>
        We've sent a 6-digit verification code to
      </AppText>

      <AppText variant="body" weight="bold" align="center" style={styles.email}>
        {email}
      </AppText>

      {/* Role badge */}
      {role && role !== "customer" && (
        <View
          style={[
            styles.roleBadge,
            { backgroundColor: role === "homemaker" ? "#FFF0E0" : "#EFF6FF" },
          ]}
        >
          <Ionicons
            name={role === "homemaker" ? "storefront-outline" : "bicycle-outline"}
            size={13}
            color={role === "homemaker" ? "#B35A00" : "#1D4ED8"}
          />
          <AppText
            variant="caption"
            weight="bold"
            color={role === "homemaker" ? "#B35A00" : "#1D4ED8"}
            style={{ marginLeft: 5 }}
          >
            {role === "homemaker" ? "HOMEMAKER" : "DELIVERY PARTNER"}
          </AppText>
        </View>
      )}

      {/* OTP input */}
      <OTPInput
        length={6}
        onComplete={(v) => {
          setOtp(v);
          setError("");
        }}
      />

      {error ? (
        <AppText variant="caption" color="#EF4444" style={styles.errorText}>
          {error}
        </AppText>
      ) : null}

      <AppButton
        title="Verify & Continue"
        loading={loading}
        disabled={otp.length !== 6}
        style={styles.button}
        onPress={handleVerify}
      />

      <ResendTimer onResend={handleResend} />

      {/* Trust badges */}
      <View style={styles.badges}>
        <View style={[styles.badge, { backgroundColor: "#F0FFF5" }]}>
          <Ionicons name="shield-checkmark-outline" size={22} color="#2E7D32" />
          <AppText variant="caption" style={{ marginTop: 8 }}>
            Secure
          </AppText>
        </View>
        <View style={[styles.badge, { backgroundColor: "#F5FAFF" }]}>
          <Ionicons name="flash-outline" size={22} color="#2563EB" />
          <AppText variant="caption" style={{ marginTop: 8 }}>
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
    padding: 4,
  },
  iconContainer: {
    width: 82,
    height: 82,
    borderRadius: 22,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 24,
  },
  title: {
    marginBottom: 10,
    color: "#1C0A00",
  },
  subtitle: {
    color: "#6B7280",
  },
  email: {
    marginTop: 4,
    color: "#1F2937",
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 12,
  },
  errorText: {
    textAlign: "center",
    marginTop: 8,
  },
  button: {
    marginTop: 24,
  },
  badges: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 40,
    gap: 12,
  },
  badge: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: "center",
  },
});
