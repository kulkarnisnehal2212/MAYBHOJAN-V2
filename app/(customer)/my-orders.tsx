// app/(customer)/my-orders.tsx — Live order tracking

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import CustomerBottomBar from "@/components/customer/layout/CustomerBottomBar";
import { useAuth } from "@/store/auth.store";
import { cancelOrder, getOrdersByCustomer, orderEvents, type Order, type OrderStatus } from "@/store/orderRegistry";

// ── Status config ──────────────────────────────────────────────────────────
const STATUS_CFG: Record<OrderStatus, { label: string; icon: string; color: string; bg: string }> = {
  PENDING:          { label: "Order Placed",      icon: "clock-outline",           color: "#D97706", bg: "#FFFBEB" },
  ACCEPTED:         { label: "Accepted",           icon: "check-circle-outline",    color: "#2563EB", bg: "#EFF6FF" },
  PREPARING:        { label: "Preparing",          icon: "chef-hat",               color: "#7C3AED", bg: "#F5F3FF" },
  READY:            { label: "Ready for Pickup",   icon: "package-variant-outline", color: "#F28C28", bg: "#FFF5EB" },
  OUT_FOR_DELIVERY: { label: "On the Way",         icon: "motorbike",              color: "#F28C28", bg: "#FFF5EB" },
  DELIVERED:        { label: "Delivered",          icon: "check-circle",           color: "#16A34A", bg: "#F0FDF4" },
  CANCELLED:        { label: "Cancelled",          icon: "close-circle-outline",   color: "#DC2626", bg: "#FEF2F2" },
};

// ── Status timeline for active orders ─────────────────────────────────────
const TIMELINE: OrderStatus[] = ["PENDING", "ACCEPTED", "PREPARING", "READY", "OUT_FOR_DELIVERY", "DELIVERED"];

function StatusTimeline({ status }: { status: OrderStatus }) {
  if (status === "CANCELLED") return null;
  const currentIdx = TIMELINE.indexOf(status);
  return (
    <View style={tl.container}>
      {TIMELINE.map((s, i) => {
        const cfg   = STATUS_CFG[s];
        const done  = i < currentIdx;
        const active = i === currentIdx;
        return (
          <View key={s} style={tl.step}>
            <View style={tl.left}>
              <View style={[tl.dot, done && tl.dotDone, active && tl.dotActive]}>
                {done ? (
                  <MaterialCommunityIcons name="check" size={10} color="#FFFFFF" />
                ) : active ? (
                  <MaterialCommunityIcons name={cfg.icon as any} size={10} color="#FFFFFF" />
                ) : null}
              </View>
              {i < TIMELINE.length - 1 && (
                <View style={[tl.line, done && tl.lineDone]} />
              )}
            </View>
            <AppText
              variant="caption"
              weight={active ? "bold" : "regular"}
              color={active ? cfg.color : done ? "#9CA3AF" : "#C4B5A0"}
              style={tl.label}
            >
              {cfg.label}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const tl = StyleSheet.create({
  container: { paddingVertical: 6 },
  step: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 0 },
  left: { alignItems: "center", width: 20 },
  dot: {
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: "#E5E7EB",
    justifyContent: "center", alignItems: "center",
  },
  dotDone:   { backgroundColor: "#22C55E" },
  dotActive: { backgroundColor: "#FF6B35" },
  line: {
    width: 2, height: 28,
    backgroundColor: "#E5E7EB", borderRadius: 1,
    marginVertical: 2,
  },
  lineDone: { backgroundColor: "#22C55E" },
  label: { paddingBottom: 26, paddingTop: 1 },
});

// ── Order card ─────────────────────────────────────────────────────────────
function OrderCard({ order }: { order: Order }) {
  const cfg = STATUS_CFG[order.status];
  const isActive = order.status !== "DELIVERED" && order.status !== "CANCELLED";
  return (
    <View style={oc.card}>
      {/* Header */}
      <View style={oc.header}>
        <View style={oc.idBadge}>
          <AppText variant="caption" weight="bold" color="#FF6B35">#{order.id.slice(-6)}</AppText>
        </View>
        <View style={[oc.statusBadge, { backgroundColor: cfg.bg }]}>
          <MaterialCommunityIcons name={cfg.icon as any} size={12} color={cfg.color} />
          <AppText variant="caption" weight="bold" color={cfg.color} style={{ marginLeft: 4 }}>
            {cfg.label}
          </AppText>
        </View>
        <AppText variant="caption" color="#9CA3AF" style={{ marginLeft: "auto" }}>
          {order.createdAt}
        </AppText>
      </View>

      <View style={oc.divider} />

      {/* Kitchen + items */}
      <View style={oc.body}>
        <View style={oc.kitchenRow}>
          <MaterialCommunityIcons name="storefront-outline" size={14} color="#B35A00" />
          <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginLeft: 6 }}>
            {order.kitchenName}
          </AppText>
        </View>
        {order.items.map((item, i) => (
          <View key={i} style={oc.itemRow}>
            <AppText variant="caption" color="#9CA3AF">{item.qty}× {item.name}</AppText>
            <AppText variant="caption" color="#6B7280">₹{item.price * item.qty}</AppText>
          </View>
        ))}
        {order.address && (
          <View style={oc.addressRow}>
            <MaterialCommunityIcons name="map-marker-outline" size={13} color="#9CA3AF" />
            <AppText variant="caption" color="#9CA3AF" numberOfLines={1} style={{ flex: 1, marginLeft: 4 }}>
              {order.address}
            </AppText>
          </View>
        )}
      </View>

      <View style={oc.divider} />

      {/* Total + delivery partner */}
      <View style={oc.footer}>
        <AppText variant="label" weight="bold" color="#FF6B35">₹{order.total}</AppText>
        {order.status === "OUT_FOR_DELIVERY" && order.deliveryPartnerName && (
          <View style={oc.partnerPill}>
            <MaterialCommunityIcons name="bicycle" size={13} color="#3B82F6" />
            <AppText variant="caption" weight="bold" color="#1D4ED8" style={{ marginLeft: 5 }}>
              {order.deliveryPartnerName} · On the Way
            </AppText>
          </View>
        )}
      </View>

      {/* Delivery partner contact card */}
      {order.status === "OUT_FOR_DELIVERY" && order.deliveryPartnerName && (
        <View style={oc.deliveryCard}>
          <View style={oc.deliveryLeft}>
            <View style={oc.deliveryAvatar}>
              <MaterialCommunityIcons name="bicycle" size={18} color="#FFFFFF" />
            </View>
            <View>
              <AppText variant="label" weight="bold" color="#1C0A00">{order.deliveryPartnerName}</AppText>
              <AppText variant="caption" color="#6B7280" style={{ marginTop: 2 }}>Delivery Partner · En route to you</AppText>
            </View>
          </View>
        </View>
      )}

      {/* Timeline for active orders */}
      {isActive && (
        <View style={oc.timeline}>
          <StatusTimeline status={order.status} />
        </View>
      )}

      {/* Cancel button for pending orders */}
      {order.status === "PENDING" && (
        <Pressable style={oc.cancelBtn} onPress={() => cancelOrder(order.id)}>
          <AppText variant="caption" weight="bold" color="#DC2626">Cancel Order</AppText>
        </Pressable>
      )}
    </View>
  );
}

const oc = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF", borderRadius: 20,
    marginBottom: 14, borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2, overflow: "hidden",
  },
  header: { flexDirection: "row", alignItems: "center", padding: 14, gap: 8 },
  idBadge: { backgroundColor: "#FFF2ED", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  statusBadge: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10,
  },
  divider: { height: 1, backgroundColor: "#F8F4F0" },
  body: { padding: 14, gap: 6 },
  kitchenRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  itemRow: { flexDirection: "row", justifyContent: "space-between" },
  addressRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  footer:     { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12, backgroundColor: "#FAFAF9" },
  partnerPill:{ flexDirection: "row", alignItems: "center", backgroundColor: "#EFF6FF", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, borderWidth: 1, borderColor: "#BFDBFE" },
  deliveryCard: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 14, paddingVertical: 12,
    backgroundColor: "#EFF6FF",
    borderTopWidth: 1, borderTopColor: "#DBEAFE",
  },
  deliveryLeft:  { flexDirection: "row", alignItems: "center", gap: 12 },
  deliveryAvatar:{ width: 36, height: 36, borderRadius: 11, backgroundColor: "#3B82F6", justifyContent: "center", alignItems: "center" },
  timeline: { paddingHorizontal: 14, paddingTop: 4, paddingBottom: 10 },
  cancelBtn: {
    alignItems: "center", paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: "#FEE2E2",
    backgroundColor: "#FEF2F2",
  },
});

// ── Main ───────────────────────────────────────────────────────────────────
type FilterKey = "All" | "Active" | "Delivered" | "Cancelled";

export default function MyOrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<FilterKey>("All");

  useEffect(() => {
    if (!user) return;
    const refresh = () => setOrders(getOrdersByCustomer(user.id));
    refresh();
    const unsub = orderEvents.subscribe(refresh);
    return () => { unsub(); };
  }, [user?.id]);

  if (!user || user.role !== "CUSTOMER") return <Redirect href="/(auth)/login" />;

  const FILTERS: { key: FilterKey; label: string; color: string; activeBg: string }[] = [
    { key: "All",       label: "All",       color: "#FFFFFF", activeBg: "#1C0A00" },
    { key: "Active",    label: "Active",    color: "#FFFFFF", activeBg: "#FF6B35" },
    { key: "Delivered", label: "Delivered", color: "#FFFFFF", activeBg: "#22C55E" },
    { key: "Cancelled", label: "Cancelled", color: "#FFFFFF", activeBg: "#EF4444" },
  ];

  const filtered = orders.filter((o) => {
    if (filter === "Active")    return o.status !== "DELIVERED" && o.status !== "CANCELLED";
    if (filter === "Delivered") return o.status === "DELIVERED";
    if (filter === "Cancelled") return o.status === "CANCELLED";
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="#1C0A00">My Orders</AppText>
        <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
          {orders.length} order{orders.length !== 1 ? "s" : ""} total
        </AppText>
      </View>

      {/* Filter chips */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {FILTERS.map((f) => (
          <Pressable
            key={f.key}
            style={[styles.chip, filter === f.key && { backgroundColor: f.activeBg }]}
            onPress={() => setFilter(f.key)}
          >
            <AppText
              variant="caption"
              weight={filter === f.key ? "bold" : "regular"}
              color={filter === f.key ? f.color : "#9CA3AF"}
            >
              {f.label}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <MaterialCommunityIcons name="receipt-text-outline" size={44} color="#D1C4B8" />
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 16 }}>
              {filter === "All" ? "No orders yet" : `No ${filter.toLowerCase()} orders`}
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
              {filter === "All"
                ? "Your orders will appear here after you place one."
                : `You have no ${filter.toLowerCase()} orders right now.`}
            </AppText>
            {filter === "All" && (
              <Pressable style={styles.browseBtn} onPress={() => router.replace("/(customer)" as any)}>
                <AppText variant="bodySmall" weight="bold" color="#FF6B35">Browse Kitchens</AppText>
              </Pressable>
            )}
          </View>
        ) : (
          filtered.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </ScrollView>

      <CustomerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  filterRow: { gap: 8, paddingHorizontal: 20, paddingBottom: 14 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: "#F3EDE8" },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  empty: { alignItems: "center", paddingTop: 48, paddingHorizontal: 32 },
  emptyText: { marginTop: 8, lineHeight: 20 },
  browseBtn: {
    marginTop: 20, paddingHorizontal: 24, paddingVertical: 12,
    borderRadius: 14, borderWidth: 1.5, borderColor: "#FF6B35", backgroundColor: "#FFF2ED",
  },
});
