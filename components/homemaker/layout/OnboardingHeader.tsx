// components/homemaker/layout/OnboardingHeader.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import StepIndicator from "../common/StepIndicator";

interface Props {
  title: string;
  subtitle: string;
  currentStep: number;
}

export default function OnboardingHeader({ title, subtitle, currentStep }: Props) {
  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#7C3A00" />
        </Pressable>
        <AppText variant="label" weight="bold" color="#F28C28" style={styles.brand}>
          MAYBHOJAN
        </AppText>
        <View style={styles.placeholder} />
      </View>

      {/* Step indicator */}
      <StepIndicator currentStep={currentStep} />

      {/* Step badge */}
      <View style={styles.badge}>
        <View style={styles.badgeDot} />
        <AppText variant="caption" weight="bold" color="#B35A00">
          Step {currentStep} of 2
        </AppText>
      </View>

      {/* Title */}
      <AppText variant="h2" weight="bold" style={styles.title}>
        {title}
      </AppText>
      <AppText variant="body" color="#7A6E64" style={styles.subtitle}>
        {subtitle}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFF0E4",
    justifyContent: "center",
    alignItems: "center",
  },
  brand: {
    letterSpacing: 1.5,
  },
  placeholder: {
    width: 38,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0E4",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 14,
    gap: 6,
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F28C28",
  },
  title: {
    marginBottom: 8,
    color: "#1C0A00",
  },
  subtitle: {
    lineHeight: 22,
  },
});
