import { View, StyleSheet } from "react-native";

import StatCard from "../common/StatCard";
import SectionTitle from "../common/SectionTitle";

interface Props {
  preparing: number;
  ready: number;
  delivered: number;
}

export default function OrdersCard({ preparing, ready, delivered }: Props) {
  return (
    <View style={styles.container}>
      <SectionTitle title="Today's Orders" />

      <View style={styles.row}>
        <StatCard
          title="Preparing"
          value={preparing}
          icon="chef-hat"
          iconColor="#F59E0B"
        />

        <StatCard
          title="Ready"
          value={ready}
          icon="package-variant"
          iconColor="#2563EB"
        />

        <StatCard
          title="Delivered"
          value={delivered}
          icon="check-circle"
          iconColor="#16A34A"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 26,
  },

  row: {
    flexDirection: "row",
  },
});
