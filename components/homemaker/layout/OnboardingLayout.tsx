// components/homemaker/layout/OnboardingLayout.tsx

import { ReactNode } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import OnboardingHeader from "./OnboardingHeader";
import StickyFooter from "./StickyFooter";

interface Props {
  title: string;
  subtitle: string;
  currentStep: number;
  children: ReactNode;
  onContinue: () => void;
  onSaveDraft?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function OnboardingLayout({
  title,
  subtitle,
  currentStep,
  children,
  onContinue,
  onSaveDraft,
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
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
        >
          <View style={styles.inner}>
            <OnboardingHeader
              title={title}
              subtitle={subtitle}
              currentStep={currentStep}
            />
            {children}
          </View>
        </ScrollView>

        <StickyFooter
          onContinue={onContinue}
          onSaveDraft={onSaveDraft}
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
  flex: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 24,
  },
  inner: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
});
