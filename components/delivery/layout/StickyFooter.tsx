import { StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";

interface Props {
  onContinue: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export default function StickyFooter({ onContinue, loading, disabled }: Props) {
  return (
    <View style={styles.container}>
      <AppButton
        title="Continue"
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
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderTopWidth: 1,
    borderColor: "#F1F1F1",
    backgroundColor: "#FFF9F5",
  },
});
