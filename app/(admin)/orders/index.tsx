// app/(admin)/orders/index.tsx

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AdminBottomBar from "@/components/admin/layout/AdminBottomBar";
import AppText from "@/components/common/AppText";

const UPCOMING = [
  { icon: "receipt-outline",        label: "Live Order Tracking",    desc: "See all active orders on a real-time map." },
  { icon: "account-multiple-outline", label: "Assign Delivery",       desc: "Assign verified delivery partners to orders." },
  { icon: "check-circle-outline",   label: "Status Management",      desc: "Move orders through preparing → ready → delivered." },
  { icon: "chart-line",             label: "Order Analytics",        desc: "Revenue and volume trends by day, week, month." },
];

export default function OrdersScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="#1C0A00">Orders</AppText>
        <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
          Order management
        </AppText>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <MaterialCommunityIcons name="package-variant" size={40} color="#F28C28" />
        </View>
        <AppText variant="h3" weight="bold" color="#1C0A00" style={styles.heroTitle}>
          Coming Soon
        </AppText>
        <AppText variant="bodySmall" color="#6B7280" align="center" style={styles.heroSub}>
          The full order management module is under active development. Here's what's coming:
        </AppText>
      </View>

      {/* Feature list */}
      <View style={styles.featureList}>
        {UPCOMING.map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <MaterialCommunityIcons name={f.icon as any} size={18} color="#F28C28" />
            </View>
            <View style={styles.featureText}>
              <AppText variant="label" weight="bold" color="#1C0A00">{f.label}</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2, lineHeight: 18 }}>
                {f.desc}
              </AppText>
            </View>
          </View>
        ))}
      </View>

      {/* Zero stats row */}
      <View style={styles.statsRow}>
        {[
          { label: "Today",     value: "0",  icon: "calendar-today" },
          { label: "Preparing", value: "0",  icon: "chef-hat" },
          { label: "Delivered", value: "0",  icon: "check-circle-outline" },
        ].map((s) => (
          <View key={s.label} style={styles.statCard}>
            <MaterialCommunityIcons name={s.icon as any} size={20} color="#D1C4B8" />
            <AppText variant="h3" weight="bold" color="#9CA3AF" style={{ marginTop: 8 }}>
              {s.value}
            </AppText>
            <AppText variant="caption" color="#C4B5A0" style={{ marginTop: 2 }}>
              {s.label}
            </AppText>
          </View>
        ))}
      </View>

      <AdminBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F6F2" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  hero: {
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 32,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#FFD9AC",
  },
  heroTitle: { marginBottom: 8 },
  heroSub: { lineHeight: 22 },
  featureList: {
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    gap: 16,
    marginBottom: 16,
  },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 14 },
  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  featureText: { flex: 1 },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    alignItems: "center",
  },
});
