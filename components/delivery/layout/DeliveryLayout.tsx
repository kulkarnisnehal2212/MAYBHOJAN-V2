import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import AppText from "@/components/common/AppText";

import DeliveryHeader from "./DeliveryHeader";
import DeliveryStepper from "./DeliveryStepper";
import StickyFooter from "./StickyFooter";

interface Props {
  children: React.ReactNode;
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
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <DeliveryHeader title={title} />

        <AppText
          variant="caption"
          color="#C56A18"
          weight="bold"
          style={styles.stepText}
        >
          Step {currentStep} of 2
        </AppText>

        <DeliveryStepper currentStep={currentStep} />

        <AppText variant="h2" weight="bold">
          {title}
        </AppText>

        <AppText variant="body" color="#6B7280" style={styles.subtitle}>
          {subtitle}
        </AppText>

        <View style={styles.body}>{children}</View>
      </ScrollView>

      <StickyFooter
        onContinue={onContinue}
        loading={loading}
        disabled={disabled}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFF9F5",
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
  },

  stepText: {
    marginBottom: 10,
  },

  subtitle: {
    marginTop: 8,
    lineHeight: 24,
  },

  body: {
    marginTop: 28,
  },
});
