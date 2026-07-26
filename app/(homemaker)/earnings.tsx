// app/(homemaker)/earnings.tsx — Earnings tab

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const FEATURES = [
  { icon: "cash-multiple",    title: "Weekly Payouts",      desc: "Earnings settled every Monday to your bank account." },
  { icon: "receipt-outline",  title: "Order Breakdown",     desc: "See earnings per order, including platform fees." },
  { icon: "download-outline", title: "Withdraw Anytime",    desc: "Request early withdrawals (feature coming soon)." },
  { icon: "chart-line",       title: "Earnings Trends",     desc: "Track your revenue growth week over week." },
];

export default function EarningsTab() {
  const { user } = useAuth();

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app || app.status !== "APPROVED")  return <Redirect href="/(homemaker)/verification-status" />;

  const bankName = app.homemakerProfile?.bankName ?? "—";
  const accountNumber = app.homemakerProfile?.accountNumber;
  const maskedAccount = accountNumber
    ? `•••• ${accountNumber.slice(-4)}`
    : "Not set";

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <AppText variant="h2" weight="bold" color="#1C0A00">Earnings</AppText>
          <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
            Track your revenue and payouts
          </AppText>
        </View>

        {/* Balance card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceTop}>
            <View>
              <AppText variant="caption" color="#6B7280">Total Earnings</AppText>
              <AppText variant="h1" weight="bold" color="#1C0A00" style={{ marginTop: 4 }}>
                ₹0.00
              </AppText>
            </View>
            <View style={styles.balanceBadge}>
              <MaterialCommunityIcons name="trending-up" size={14} color="#16A34A" />
              <AppText variant="caption" weight="bold" color="#16A34A" style={{ marginLeft: 4 }}>
                +0%
              </AppText>
            </View>
          </View>
          <View style={styles.balanceDivider} />
          <View style={styles.balanceStats}>
            {[
              { label: "This Week", value: "₹0" },
              { label: "Pending",   value: "₹0" },
              { label: "Withdrawn", value: "₹0" },
            ].map((s) => (
              <View key={s.label} style={styles.balanceStat}>
                <AppText variant="bodySmall" weight="bold" color="#1C0A00">{s.value}</AppText>
                <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>{s.label}</AppText>
              </View>
            ))}
          </View>
        </View>

        {/* Weekly chart skeleton */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <AppText variant="label" weight="bold" color="#1C0A00">This Week</AppText>
            <AppText variant="caption" color="#9CA3AF">Revenue per day</AppText>
          </View>
          <View style={styles.chart}>
            {DAYS.map((d) => (
              <View key={d} style={styles.chartCol}>
                <View style={styles.barBg}>
                  <View style={[styles.bar, { height: "0%" }]} />
                </View>
                <AppText variant="caption" color="#C4B5A0" style={{ marginTop: 6 }}>{d}</AppText>
              </View>
            ))}
          </View>
          <AppText variant="caption" color="#C4B5A0" align="center" style={{ marginTop: 4 }}>
            Chart will fill as orders come in
          </AppText>
        </View>

        {/* Bank account card */}
        <View style={styles.bankCard}>
          <View style={styles.bankHeader}>
            <View style={styles.bankIcon}>
              <MaterialCommunityIcons name="bank-outline" size={18} color="#F28C28" />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="label" weight="bold" color="#1C0A00">Payout Account</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
                Earnings deposited every Monday
              </AppText>
            </View>
          </View>
          <View style={styles.bankDetails}>
            <DetailRow label="Bank"    value={bankName} />
            <DetailRow label="Account" value={maskedAccount} />
            <DetailRow label="IFSC"    value={app.homemakerProfile?.ifscCode ?? "—"} />
          </View>
        </View>

        {/* Coming features */}
        <View style={styles.featureCard}>
          <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginBottom: 16 }}>
            Earnings Features Coming Soon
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

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={dr.row}>
      <AppText variant="caption" color="#9CA3AF" style={dr.label}>{label}</AppText>
      <AppText variant="bodySmall" weight="bold" color="#1C0A00">{value}</AppText>
    </View>
  );
}
const dr = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F8F4F0" },
  label: { flex: 1 },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },

  header: { marginBottom: 20 },

  // balance
  balanceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 16,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  balanceTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  balanceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },
  balanceDivider: { height: 1, backgroundColor: "#F8F4F0", marginVertical: 16 },
  balanceStats: { flexDirection: "row", justifyContent: "space-between" },
  balanceStat: { alignItems: "center" },

  // chart
  chartCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 16,
  },
  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  chart: { flexDirection: "row", alignItems: "flex-end", height: 90, gap: 6 },
  chartCol: { flex: 1, alignItems: "center" },
  barBg: {
    width: "100%",
    height: 72,
    backgroundColor: "#FAF6F2",
    borderRadius: 8,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  bar: { width: "100%", backgroundColor: "#F28C28", borderRadius: 8 },

  // bank
  bankCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 16,
  },
  bankHeader: { flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 14 },
  bankIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
  },
  bankDetails: {},

  // features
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
