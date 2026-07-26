// components/delivery/status/VerificationApproved.tsx

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

export default function VerificationApproved() {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="checkmark-circle" size={80} color="#22C55E" />
      </View>

      <AppText variant="h2" weight="bold" align="center" style={styles.title}>
        You're Approved!
      </AppText>

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={styles.subtitle}
      >
        Welcome to the MayBhojan delivery team.{"\n"}
        You can now start accepting delivery orders near you.
      </AppText>

      <View style={styles.benefitsCard}>
        <BenefitRow icon="cash-outline" label="Competitive per-delivery earnings" />
        <BenefitRow icon="time-outline" label="Flexible hours — work whenever you want" />
        <BenefitRow icon="star-outline" label="Performance bonuses & student incentives" />
        <BenefitRow icon="location-outline" label="Choose your delivery zones" />
      </View>

      <AppButton
        title="Go to Dashboard"
        variant="primary"
        onPress={() => router.replace("/(delivery)")}
        style={styles.btn}
      />
    </View>
  );
}

function BenefitRow({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.benefitRow}>
      <View style={styles.benefitIcon}>
        <Ionicons name={icon as any} size={18} color="#F28C28" />
      </View>
      <AppText variant="bodySmall" style={styles.benefitLabel}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  title: {
    marginBottom: 12,
  },
  subtitle: {
    lineHeight: 24,
    marginBottom: 32,
  },
  benefitsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 16,
    marginBottom: 32,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  benefitIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  benefitLabel: {
    flex: 1,
    color: "#374151",
  },
  btn: {},
});
