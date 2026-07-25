import { StyleSheet, View } from "react-native";
import AppText from "@/components/common/AppText";

interface DetailRowProps {
  label: string;
  value?: string | number | null;
}

export default function DetailRow({ label, value }: DetailRowProps) {
  return (
    <View style={styles.container}>
      <AppText variant="bodySmall" style={styles.label}>
        {label}
      </AppText>

      <AppText variant="body" style={styles.value}>
        {value || "-"}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  label: {
    color: "#6B7280",
    marginBottom: 4,
  },

  value: {
    color: "#111827",
  },
});
