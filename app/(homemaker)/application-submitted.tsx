// app/(homemaker)/application-submitted.tsx

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

const STEPS = [
  { icon: "checkmark-circle", color: "#22C55E", label: "Application Submitted" },
  { icon: "search-outline", color: "#F28C28", label: "Admin Review (24–48 hrs)" },
  { icon: "star-outline", color: "#D1D5DB", label: "Account Activation" },
];

export default function ApplicationSubmitted() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.iconRing}>
          <View style={styles.iconInner}>
            <Ionicons name="checkmark" size={42} color="#FFFFFF" />
          </View>
        </View>
        <AppText variant="h2" weight="bold" align="center" style={styles.title}>
          You're All Set!
        </AppText>
        <AppText variant="body" align="center" color="#7A6E64" style={styles.subtitle}>
          Your kitchen application has been submitted successfully. Our team will review it shortly.
        </AppText>
      </View>

      {/* What happens next */}
      <View style={styles.card}>
        <AppText variant="title" weight="bold" color="#1C0A00" style={styles.cardTitle}>
          What happens next?
        </AppText>
        {STEPS.map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <View style={[styles.stepIcon, { backgroundColor: `${step.color}18` }]}>
              <Ionicons name={step.icon as any} size={20} color={step.color} />
            </View>
            <AppText variant="bodySmall" color="#374151" style={{ flex: 1 }}>
              {step.label}
            </AppText>
          </View>
        ))}
      </View>

      {/* Approval time badge */}
      <View style={styles.timeBadge}>
        <Ionicons name="time-outline" size={18} color="#F28C28" />
        <AppText variant="label" weight="bold" color="#B35A00" style={{ marginLeft: 8 }}>
          Estimated approval: 24–48 hours
        </AppText>
      </View>

      {/* Actions */}
      <View style={styles.footer}>
        <AppButton
          title="Track My Application"
          variant="primary"
          onPress={() => router.replace("/(homemaker)/verification-status")}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFF9F5",
    paddingHorizontal: 24,
  },
  hero: {
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 32,
  },
  iconRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  iconInner: {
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
  title: {
    marginBottom: 12,
    color: "#1C0A00",
  },
  subtitle: {
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F0E6DC",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 18,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 14,
  },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  timeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5E8",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#FFD9AC",
    marginBottom: 24,
  },
  footer: {
    marginTop: "auto",
    paddingBottom: 8,
  },
});
