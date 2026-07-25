import { StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";
import SectionTitle from "../common/SectionTitle";

interface Props {
  pendingApplications: number;
  todayOrders: number;
  todayRevenue: number;
}

export default function OverviewCard({
  pendingApplications,
  todayOrders,
  todayRevenue,
}: Props) {
  return (
    <View style={styles.card}>
      <SectionTitle title="Marketplace Overview" />

      <View style={styles.item}>
        <AppText variant="body">Pending Applications</AppText>

        <AppText variant="h3">{pendingApplications}</AppText>
      </View>

      <View style={styles.divider} />

      <View style={styles.item}>
        <AppText variant="body">Today's Orders</AppText>

        <AppText variant="h3">{todayOrders}</AppText>
      </View>

      <View style={styles.divider} />

      <View style={styles.item}>
        <AppText variant="body">Revenue Today</AppText>

        <AppText variant="h3">₹{todayRevenue.toLocaleString()}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },

  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
  },
});
