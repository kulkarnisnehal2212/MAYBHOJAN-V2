// app/(homemaker)/orders.tsx — Orders tab

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";

const STATUS_TABS = ["All", "Pending", "Preparing", "Delivered", "Cancelled"];

const FEATURES = [
  { icon: "bell-outline",          title: "Instant Notifications",  desc: "Get alerted the moment a new order arrives." },
  { icon: "clock-fast",            title: "Accept or Decline",      desc: "Accept new orders or decline with a reason." },
  { icon: "map-marker-path",       title: "Live Delivery Tracking", desc: "Track your delivery partner in real time." },
  { icon: "star-outline",          title: "Customer Ratings",       desc: "View per-order ratings and customer feedback." },
];

export default function OrdersTab() {
  const { user } = useAuth();

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app || app.status !== "APPROVED")  return <Redirect href="/(homemaker)/verification-status" />;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <AppText variant="h2" weight="bold" color="#1C0A00">Orders</AppText>
          <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
            Manage your incoming orders
          </AppText>
        </View>

        {/* Filter tabs row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {STATUS_TABS.map((t, i) => (
            <View key={t} style={[styles.filterChip, i === 0 && styles.filterChipActive]}>
              <AppText
                variant="caption"
                weight={i === 0 ? "bold" : "regular"}
                color={i === 0 ? "#FFFFFF" : "#9CA3AF"}
              >
                {t}
              </AppText>
            </View>
          ))}
        </ScrollView>

        {/* Today summary */}
        <View style={styles.summaryRow}>
          {[
            { label: "New",       value: "0", color: "#F28C28", bg: "#FFF5EB" },
            { label: "Preparing", value: "0", color: "#3B82F6", bg: "#EFF6FF" },
            { label: "Done",      value: "0", color: "#22C55E", bg: "#F0FDF4" },
          ].map((s) => (
            <View key={s.label} style={[styles.summaryCard, { borderTopColor: s.color }]}>
              <AppText variant="h3" weight="bold" color="#1C0A00">{s.value}</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>{s.label}</AppText>
            </View>
          ))}
        </View>

        {/* Empty state */}
        <View style={styles.emptyCard}>
          <View style={styles.emptyIconWrap}>
            <MaterialCommunityIcons name="receipt-text-outline" size={40} color="#D1C4B8" />
          </View>
          <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 16 }}>
            No Orders Yet
          </AppText>
          <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
            When customers place orders from your kitchen, they'll appear here in real time.
          </AppText>
        </View>

        {/* Upcoming features */}
        <View style={styles.featureCard}>
          <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginBottom: 16 }}>
            Coming in Orders Module
          </AppText>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <MaterialCommunityIcons name={f.icon as any} size={16} color="#F28C28" />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="label" weight="bold" color="#1C0A00">{f.title}</AppText>
                <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2, lineHeight: 17 }}>
                  {f.desc}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <HomemakerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },

  header: { marginBottom: 18 },

  filterRow: { gap: 8, paddingBottom: 20 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F3EDE8",
  },
  filterChipActive: { backgroundColor: "#F28C28" },

  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    borderTopWidth: 3,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 16,
  },
  emptyIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#FAF6F2",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
  },
  emptyText: { marginTop: 8, lineHeight: 20, paddingHorizontal: 16 },

  featureCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    gap: 14,
  },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  featureIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
});
