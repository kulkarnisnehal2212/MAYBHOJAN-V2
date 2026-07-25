// components/homemaker/layout/StickyFooter.tsx

import AppButton from "@/components/common/AppButton";
import { StyleSheet, View } from "react-native";

interface Props {
  onContinue: () => void;
  onSaveDraft?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function StickyFooter({ onContinue, onSaveDraft, loading, disabled }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {onSaveDraft && (
          <AppButton
            title="Save Draft"
            variant="text"
            fullWidth={false}
            onPress={onSaveDraft}
            style={styles.draft}
          />
        )}
        <AppButton
          title="Save & Continue →"
          variant="primary"
          loading={loading}
          disabled={disabled}
          onPress={onContinue}
          style={onSaveDraft ? styles.continueWithDraft : styles.continueFull}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 28,
    shadowColor: "#7C3A00",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  draft: {
    flex: 1,
  },
  continueWithDraft: {
    flex: 2,
  },
  continueFull: {
    flex: 1,
  },
});
