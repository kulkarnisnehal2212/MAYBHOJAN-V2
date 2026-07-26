import { StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";

interface Props {
  onContinue: () => void;
  onSaveDraft?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function StickyFooter({
  onContinue,
  onSaveDraft,
  loading,
  disabled,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <AppButton
          title="Save Draft"
          variant="text"
          fullWidth={false}
          onPress={onSaveDraft}
          style={styles.draftButton}
        />

        <AppButton
          title="Save & Continue"
          variant="primary"
          loading={loading}
          disabled={disabled}
          onPress={onContinue}
          style={styles.continueButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",

    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,

    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    elevation: 15,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  draftButton: {
    flex: 1,
    backgroundColor: "transparent",
    borderWidth: 0,
  },

  continueButton: {
    flex: 2,
    borderRadius: 16,
  },
});
