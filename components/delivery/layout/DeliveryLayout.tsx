// components/delivery/layout/DeliveryLayout.tsx

import { ReactNode } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import DeliveryHeader from "./DeliveryHeader";
import DeliveryStepper from "./DeliveryStepper";
import StickyFooter from "./StickyFooter";

interface Props {
  children: ReactNode;
  title: string;
  subtitle: string;
  currentStep: number;
  onContinue: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function DeliveryLayout({
  children,
  title,
  subtitle,
  currentStep,
  onContinue,
  loading,
  disabled,
}: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>
            {/* Brand header + back button */}
            <DeliveryHeader title={title} />

            {/* Step indicator */}
            <DeliveryStepper currentStep={currentStep} />

            {/* Step badge */}
            <View style={styles.badge}>
              <View style={styles.badgeDot} />
              <AppText variant="caption" weight="bold" color="#B35A00">
                Step {currentStep} of 2
              </AppText>
            </View>

            {/* Screen title */}
            <AppText variant="h2" weight="bold" style={styles.title}>
              {title}
            </AppText>
            <AppText variant="body" color="#7A6E64" style={styles.subtitle}>
              {subtitle}
            </AppText>

            {/* Form content */}
            <View style={styles.body}>{children}</View>
          </View>
        </ScrollView>

        <StickyFooter
          onContinue={onContinue}
          loading={loading}
          disabled={disabled}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFF9F5",
  },
  flex: { flex: 1 },
  scroll: { paddingBottom: 24 },
  inner: {
    paddingHorizontal: 20,
    paddingTop: 16,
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
  body: {
    marginTop: 24,
  },
});
