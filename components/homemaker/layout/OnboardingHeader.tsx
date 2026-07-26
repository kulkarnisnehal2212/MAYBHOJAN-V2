import { Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";
import StepIndicator from "../common/StepIndicator";

interface Props {
  title: string;
  subtitle: string;
  currentStep: number;
}

export default function OnboardingHeader({
  title,
  subtitle,
  currentStep,
}: Props) {
  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        {/* <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={20} color="#6B3B12" />
        </Pressable> */}

        <AppText variant="title" align="center" weight="bold" color="#A65600">
          MAYBHOJAN
        </AppText>

        {/* <View style={styles.avatar}>
          <Ionicons name="person" size={15} color="#FFFFFF" />
        </View> */}
      </View>

      {/* Step Indicator */}
      <StepIndicator currentStep={currentStep} />

      {/* Heading */}
      <AppText variant="h2" weight="bold" style={styles.title}>
        {title}
      </AppText>

      {/* Subtitle */}
      <AppText variant="body" color="#7A6E64" style={styles.subtitle}>
        {subtitle}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#E9D5C5",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    marginTop: 28,
  },

  subtitle: {
    marginTop: 10,
    lineHeight: 22,
  },
});
