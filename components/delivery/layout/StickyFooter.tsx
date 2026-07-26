// components/delivery/layout/StickyFooter.tsx

import AppButton from "@/components/common/AppButton";
import { StyleSheet, View } from "react-native";

interface Props {
  onContinue: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function StickyFooter({ onContinue, loading, disabled }: Props) {
  return (
    <View style={styles.container}>
      <AppButton
        title="Continue →"
        variant="primary"
        loading={loading}
        disabled={disabled}
        onPress={onContinue}
      />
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
});
