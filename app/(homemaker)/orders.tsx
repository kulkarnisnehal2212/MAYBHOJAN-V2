// app/(homemaker)/orders.tsx — Orders tab
// Reads from orderRegistry; filter chips are fully interactive.

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import {
    getOrdersByKitchen,
    orderEvents,
    type Order,
    type OrderStatus,
} from "@/store/orderRegistry";

// ── types ──────────────────────────────────────────────────────────────────

type FilterKey = "All" | "Pending" | "Accepted" | "Preparing" | "Ready" | "Delivered" | "Cancelled";

const FILTERS: { key: FilterKey; color: string; bg: string }[] = [
  { key: "All",       color: "#1C0A00", bg: "#F3EDE8" },
  { key: "Pending",   color: "#FFFFFF", bg: "#F59E0B" },
  { key: "Accepted",  color: "#FFFFFF", bg: "#3B82F6" },
  { key: "Preparing", color: "#FFFFFF", bg: "#8B5CF6" },
  { key: "Ready",     color: "#FFFFFF", bg: "#F28C28" },
  { key: "Delivered", color: "#FFFFFF", bg: "#22C55E" },
  { key: "Cancelled", color: "#FFFFFF", bg: "#EF4444" },
];

const STATUS_COLOR: Record<OrderStatus, { bg: string; text: string }> = {
  PENDING:          { bg: "#FFFBEB", text: "#D97706" },
  ACCEPTED:         { bg: "#EFF6FF", text: "#2563EB" },
  PREPARING:        { bg: "#F5F3FF", text: "#7C3AED" },
  READY:            { bg: "#FFF5EB", text: "#F28C28" },
  OUT_FOR_DELIVERY: { bg: "#FFF5EB", text: "#F28C28" },
  DELIVERED:        { bg: "#F0FDF4", text: "#16A34A" },
  CANCELLED:        { bg: "#FEF2F2", text: "#DC2626" },
};

// ── OrderCard ──────────────────────────────────────────────────────────────

function OrderCard({ order }: { order: Order }) {
  const sc = STATUS_COLOR[order.status];
  return (
    <View style={oc.card}>
      <View style={oc.topRow}>
        <View style={oc.idBadge}>
          <AppText variant="caption" weight="bold" color="#F28C28">#{order.id.slice(-5)}</AppText>
        </View>
        <View style={[oc.statusBadge, { backgroundColor: sc.bg }]}>
          <AppText variant="caption" weight="bold" color={sc.text}>
            {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
          </AppText>
        </View>
        <AppText variant="caption" color="#9CA3AF" style={oc.time}>{order.createdAt}</AppText>
      </View>

      <View style={oc.divider} />

      <View style={oc.itemsList}>
        {order.items.map((item, i) => (
          <View key={i} style={oc.itemRow}>
            <View style={oc.qty}>
              <AppText variant="caption" weight="bold" color="#F28C28">{item.qty}×</AppText>
            </View>
            <AppText variant="bodySmall" color="#374151" style={{ flex: 1 }}>{item.name}</AppText>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00">₹{item.price * item.qty}</AppText>
          </View>
        ))}
      </View>

      <View style={oc.footer}>
        <View>
          <AppText variant="caption" color="#9CA3AF">Customer</AppText>
          <AppText variant="label" weight="bold" color="#1C0A00">{order.customerName}</AppText>
        </View>
        <View style={oc.totalBox}>
          <AppText variant="caption" color="#9CA3AF">Total</AppText>
          <AppText variant="title" weight="bold" color="#F28C28">₹{order.total}</AppText>
        </View>
      </View>
    </View>
  );
}

const oc = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF", borderRadius: 20, marginBottom: 14,
    borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
    overflow: "hidden",
  },
  topRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 8 },
  idBadge: {
    backgroundColor: "#FFF5EB", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10,
  },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  time: { marginLeft: "auto" },
  divider: { height: 1, backgroundColor: "#F8F4F0" },
  itemsList: { padding: 14, gap: 8 },
  itemRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  qty: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: "#FFF5EB", justifyContent: "center", alignItems: "center",
  },
  footer: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 14, paddingVertical: 12,
    backgroundColor: "#FAFAF9", borderTopWidth: 1, borderTopColor: "#F8F4F0",
  },
  totalBox: { alignItems: "flex-end" },
});

// ── Main ───────────────────────────────────────────────────────────────────

export default function OrdersTab() {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [orders, setOrders] = useState<Order[]>([]);

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app || app.status !== "APPROVED") return <Redirect href="/(homemaker)/verification-status" />;

  // Sync from orderRegistry
  useEffect(() => {
    const refresh = () => setOrders(getOrdersByKitchen(user.id));
    refresh();
    const unsub = orderEvents.subscribe(refresh);
    return () => { unsub(); };
  }, [user.id]);

  const filtered = activeFilter === "All"
    ? orders
    : orders.filter((o) => o.status === activeFilter.toUpperCase());

  // Summary counts
  const counts = {
    pending:   orders.filter((o) => o.status === "PENDING").length,
    preparing: orders.filter((o) => o.status === "PREPARING").length,
    done:      orders.filter((o) => o.status === "DELIVERED").length,
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <AppText variant="h2" weight="bold" color="#1C0A00">Orders</AppText>
          <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
            {orders.length} total orders
          </AppText>
        </View>

        {/* Today summary */}
        <View style={styles.summaryRow}>
          {[
            { label: "New",       value: counts.pending,   color: "#F28C28", bg: "#FFF5EB" },
            { label: "Preparing", value: counts.preparing, color: "#3B82F6", bg: "#EFF6FF" },
            { label: "Done",      value: counts.done,      color: "#22C55E", bg: "#F0FDF4" },
          ].map((s) => (
            <View key={s.label} style={[styles.summaryCard, { borderTopColor: s.color }]}>
              <View style={[styles.summaryIcon, { backgroundColor: s.bg }]}>
                <MaterialCommunityIcons
                  name={s.label === "New" ? "bell-outline" : s.label === "Preparing" ? "chef-hat" : "check-circle-outline"}
                  size={18} color={s.color}
                />
              </View>
              <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 8 }}>{s.value}</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>{s.label}</AppText>
            </View>
          ))}
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => (
            <Pressable
              key={f.key}
              style={[
                styles.chip,
                activeFilter === f.key
                  ? { backgroundColor: f.bg }
                  : { backgroundColor: "#F3EDE8" },
              ]}
              onPress={() => setActiveFilter(f.key)}
            >
              <AppText
                variant="caption"
                weight={activeFilter === f.key ? "bold" : "regular"}
                color={activeFilter === f.key ? f.color : "#9CA3AF"}
              >
                {f.key}
                {f.key !== "All" && orders.filter((o) => o.status === f.key.toUpperCase()).length > 0
                  ? ` (${orders.filter((o) => o.status === f.key.toUpperCase()).length})`
                  : ""}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>

        {/* Orders or empty state */}
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIconWrap}>
              <MaterialCommunityIcons name="receipt-text-outline" size={40} color="#D1C4B8" />
            </View>
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 16 }}>
              {activeFilter === "All" ? "No Orders Yet" : `No ${activeFilter} Orders`}
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
              {activeFilter === "All"
                ? "When customers order from your kitchen, they'll appear here."
                : `No orders with status "${activeFilter}" right now.`}
            </AppText>
          </View>
        ) : (
          filtered.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </ScrollView>

      <HomemakerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  header: { marginBottom: 16 },

  summaryRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  summaryCard: {
    flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18,
    padding: 14, alignItems: "center",
    borderTopWidth: 3, borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 6, elevation: 1,
  },
  summaryIcon: {
    width: 38, height: 38, borderRadius: 11,
    justifyContent: "center", alignItems: "center",
  },

  filterRow: { gap: 8, paddingBottom: 16 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },

  empty: {
    backgroundColor: "#FFFFFF", borderRadius: 20,
    padding: 32, alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  emptyIconWrap: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: "#FAF6F2", justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  emptyText: { marginTop: 8, lineHeight: 20, paddingHorizontal: 16 },
});
