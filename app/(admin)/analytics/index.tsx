// app/(admin)/analytics/index.tsx

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AdminBottomBar from "@/components/admin/layout/AdminBottomBar";
import AppText from "@/components/common/AppText";
import { useApplicationStore } from "@/store/application.store";

const UPCOMING = [
  { icon: "cash-multiple",          label: "Revenue Reports",      desc: "Daily, weekly and monthly revenue breakdowns." },
  { icon: "account-group-outline",  label: "Homemaker Metrics",    desc: "Ratings, order volume and earnings per kitchen." },
  { icon: "motorbike",              label: "Delivery Performance",  desc: "On-time rate, distance covered and partner stats." },
  { icon: "trending-up",            label: "Growth Trends",        desc: "Customer acquisition and retention over time." },
];

export default function AnalyticsScreen() {
  const { applications } = useApplicationStore();

  const stats = useMemo(() => {
    const total     = applications.length;
    const approved  = applications.filter((a) => a.status === "APPROVED").length;
    const pending   = applications.filter((a) => a.status === "SUBMITTED" || a.status === "UNDER_REVIEW").length;
    const rejected  = applications.filter((a) => a.status === "REJECTED").length;
    const homemakers = applications.filter((a) => a.role === "HOMEMAKER").length;
    const delivery   = applications.filter((a) => a.role === "DELIVERY").length;
    return { total, approved, pending, rejected, homemakers, delivery };
  }, [applications]);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="#1C0A00">Analytics</AppText>
        <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
          Platform insights
        </AppText>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Live application stats — real data */}
        <AppText variant="title" weight="bold" color="#1C0A00" style={styles.sectionTitle}>
          Application Overview
        </AppText>
        <View style={styles.grid}>
          {[
            { label: "Total",      value: stats.total,      icon: "file-document-multiple-outline", color: "#6B7280", bg: "#F9FAFB" },
            { label: "Approved",   value: stats.approved,   icon: "check-circle-outline",           color: "#22C55E", bg: "#F0FDF4" },
            { label: "Pending",    value: stats.pending,    icon: "clock-outline",                  color: "#F59E0B", bg: "#FFFBEB" },
            { label: "Rejected",   value: stats.rejected,   icon: "close-circle-outline",           color: "#EF4444", bg: "#FEF2F2" },
            { label: "Homemakers", value: stats.homemakers, icon: "storefront-outline",             color: "#F28C28", bg: "#FFF5EB" },
            { label: "Delivery",   value: stats.delivery,   icon: "motorbike",                      color: "#3B82F6", bg: "#EFF6FF" },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { borderLeftColor: s.color }]}>
              <View style={[styles.statIcon, { backgroundColor: s.bg }]}>
                <MaterialCommunityIcons name={s.icon as any} size={18} color={s.color} />
              </View>
              <AppText variant="h2" weight="bold" color="#1C0A00" style={{ marginTop: 10, marginBottom: 3 }}>
                {s.value}
              </AppText>
              <AppText variant="caption" color="#9CA3AF">{s.label}</AppText>
            </View>
          ))}
        </View>

        {/* Approval rate */}
        {stats.total > 0 && (
          <View style={styles.rateCard}>
            <View style={styles.rateLeft}>
              <AppText variant="label" weight="bold" color="#1C0A00">Approval Rate</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>
                Based on {stats.total} application{stats.total !== 1 ? "s" : ""}
              </AppText>
            </View>
            <View style={styles.ratePill}>
              <AppText variant="h3" weight="bold" color="#16A34A">
                {stats.total > 0
                  ? `${Math.round((stats.approved / stats.total) * 100)}%`
                  : "—"}
              </AppText>
            </View>
          </View>
        )}

        {/* Upcoming features */}
        <AppText variant="title" weight="bold" color="#1C0A00" style={styles.sectionTitle}>
          Coming Soon
        </AppText>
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
      </ScrollView>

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
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 120,
    paddingTop: 8,
  },
  sectionTitle: { marginBottom: 14, marginTop: 8 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 14,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    borderLeftWidth: 4,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  rateCard: {
    backgroundColor: "#F0FDF4",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#BBF7D0",
    marginBottom: 28,
  },
  rateLeft: { flex: 1 },
  ratePill: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
  },
  featureList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    gap: 16,
    marginBottom: 20,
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
});
