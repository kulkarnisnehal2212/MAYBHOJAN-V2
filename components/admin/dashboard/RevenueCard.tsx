import { StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";
import SectionTitle from "../common/SectionTitle";

interface Props {
  amount: number;
  growth: number;
}

export default function RevenueCard({ amount, growth }: Props) {
  return (
    <View style={styles.card}>
      <SectionTitle title="Revenue Summary" />

      <AppText variant="display">₹{amount.toLocaleString()}</AppText>

      <AppText variant="bodySmall" color="#16A34A">
        ▲ {growth}% Today
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
});
