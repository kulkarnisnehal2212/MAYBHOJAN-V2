import { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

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
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
        >
          <View style={styles.wrapper}>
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
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
    width: "100%",
  },

  scroll: {
    paddingBottom: 130,
  },

  wrapper: {
    paddingHorizontal: 15,
    paddingTop: 14,
  },
});
