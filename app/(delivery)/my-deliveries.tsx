// app/(delivery)/my-deliveries.tsx — Active + completed deliveries for this partner

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import DeliveryBottomBar from "@/components/delivery/layout/DeliveryBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import {
  getOrdersByDeliveryPartner,
  markDelivered,
  orderEvents,
  type Order,
  type OrderStatus,
} from "@/store/orderRegistry";

type FilterKey = "All" | "Active" | "Delivered";

const STATUS_CFG: Record<OrderStatus, { label: string; color: string; bg: string; icon: string }> = {
  PENDING:          { label: "Pending",      color: "#D97706", bg: "#FFFBEB", icon: "clock-outline"           },
  ACCEPTED:         { label: "Accepted",     color: "#2563EB", bg: "#EFF6FF", icon: "check-circle-outline"    },
  PREPARING:        { label: "Preparing",    color: "#7C3AED", bg: "#F5F3FF", icon: "chef-hat"                },
  READY:            { label: "Ready",        color: "#F28C28", bg: "#FFF5EB", icon: "package-variant-outline" },
  OUT_FOR_DELIVERY: { label: "On the Way",   color: "#3B82F6", bg: "#EFF6FF", icon: "motorbike"              },
  DELIVERED:        { label: "Delivered",    color: "#16A34A", bg: "#F0FDF4", icon: "check-circle"            },
  CANCELLED:        { label: "Cancelled",    color: "#DC2626", bg: "#FEF2F2", icon: "close-circle-outline"    },
};

function DeliveryCard({ order, onMarkDelivered, marking }: {
  order: Order; onMarkDelivered: () => void; marking: boolean;
}) {
  const cfg = STATUS_CFG[order.status];
  const isActive = order.status === "OUT_FOR_DELIVERY";
  const earning  = Math.round(order.total * 0.1);

  return (
    <View style={[dc.card, isActive && dc.cardActive]}>
      {/* Header */}
      <View style={dc.header}>
        <View style={dc.idBadge}>
          <AppText variant="caption" weight="bold" color="#3B82F6">#{order.id.slice(-5)}</AppText>
        </View>
        <View style={[dc.statusBadge, { backgroundColor: cfg.bg }]}>
          <MaterialCommunityIcons name={cfg.icon as any} size={12} color={cfg.color} />
          <AppText variant="caption" weight="bold" color={cfg.color} style={{ marginLeft: 4 }}>{cfg.label}</AppText>
        </View>
        <AppText variant="caption" color="#9CA3AF" style={{ marginLeft: "auto" }}>{order.createdAt}</AppText>
      </View>

      <View style={dc.divider} />

      {/* Route */}
      <View style={dc.routeBox}>
        <View style={dc.routeRow}>
          <View style={dc.routeDotBlue} />
          <View style={{ flex: 1 }}>
            <AppText variant="caption" color="#9CA3AF">PICKUP</AppText>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00">{order.kitchenName}</AppText>
          </View>
        </View>
        <View style={dc.routeLine} />
        <View style={dc.routeRow}>
          <View style={dc.routeDotRed} />
          <View style={{ flex: 1 }}>
            <AppText variant="caption" color="#9CA3AF">DELIVER TO</AppText>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00" numberOfLines={2}>{order.address}</AppText>
          </View>
        </View>
      </View>

      <View style={dc.divider} />

      {/* Customer + earnings */}
      <View style={dc.footer}>
        <View style={dc.footerLeft}>
          <View style={dc.footerRow}>
            <MaterialCommunityIcons name="account-outline" size={14} color="#9CA3AF" />
            <AppText variant="caption" color="#6B7280" style={{ marginLeft: 5 }}>{order.customerName}</AppText>
          </View>
          {order.customerPhone ? (
            <View style={dc.footerRow}>
              <MaterialCommunityIcons name="phone-outline" size={14} color="#9CA3AF" />
              <AppText variant="caption" color="#6B7280" style={{ marginLeft: 5 }}>{order.customerPhone}</AppText>
            </View>
          ) : null}
        </View>
        <View style={dc.earningBox}>
          <AppText variant="caption" color="#9CA3AF">Earning</AppText>
          <AppText variant="label" weight="bold" color="#16A34A">₹{earning}</AppText>
        </View>
      </View>

      {/* Mark delivered button */}
      {isActive && (
        <View style={dc.actionRow}>
          <AppButton
            title="Mark as Delivered ✓"
            loading={marking}
            onPress={onMarkDelivered}
          />
        </View>
      )}
    </View>
  );
}

const dc = StyleSheet.create({
  card:       { backgroundColor: "#FFFFFF", borderRadius: 20, marginBottom: 14, borderWidth: 1, borderColor: "#EFF6FF", shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2, overflow: "hidden" },
  cardActive: { borderColor: "#3B82F6", borderWidth: 1.5 },
  header:     { flexDirection: "row", alignItems: "center", padding: 14, gap: 8 },
  idBadge:    { backgroundColor: "#EFF6FF", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  statusBadge:{ flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  divider:    { height: 1, backgroundColor: "#F0F6FF" },
  routeBox:   { padding: 14 },
  routeRow:   { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  routeLine:  { width: 2, height: 18, backgroundColor: "#BFDBFE", marginLeft: 5, marginVertical: 3 },
  routeDotBlue: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#3B82F6", marginTop: 4, flexShrink: 0 },
  routeDotRed:  { width: 12, height: 12, borderRadius: 6, backgroundColor: "#EF4444", marginTop: 4, flexShrink: 0 },
  footer:     { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", paddingHorizontal: 14, paddingVertical: 12 },
  footerLeft: { flex: 1, gap: 5 },
  footerRow:  { flexDirection: "row", alignItems: "center" },
  earningBox: { alignItems: "flex-end" },
  actionRow:  { padding: 14, paddingTop: 0 },
});

// ── Main ───────────────────────────────────────────────────────────────────
export default function MyDeliveriesScreen() {
  const { user } = useAuth();
  const [orders, setOrders]   = useState<Order[]>([]);
  const [marking, setMarking] = useState<string | null>(null);
  const [filter, setFilter]   = useState<FilterKey>("All");

  useEffect(() => {
    if (!user) return;
    const refresh = () => setOrders(getOrdersByDeliveryPartner(user.id));
    refresh();
    const unsub = orderEvents.subscribe(refresh);
    return () => { unsub(); };
  }, [user?.id]);

  if (!user || user.role !== "DELIVERY") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "DELIVERY");
  if (!app || app.status !== "APPROVED") return <Redirect href="/(delivery)/verification-pending" />;

  const FILTERS: { key: FilterKey; label: string; activeBg: string }[] = [
    { key: "All",       label: "All",       activeBg: "#1C0A00" },
    { key: "Active",    label: "Active",    activeBg: "#3B82F6" },
    { key: "Delivered", label: "Delivered", activeBg: "#22C55E" },
  ];

  const filtered = orders.filter((o) => {
    if (filter === "Active")    return o.status === "OUT_FOR_DELIVERY";
    if (filter === "Delivered") return o.status === "DELIVERED";
    return true;
  });

  const handleMarkDelivered = (orderId: string) => {
    setMarking(orderId);
    markDelivered(orderId);
    setMarking(null);
  };

  const active    = orders.filter((o) => o.status === "OUT_FOR_DELIVERY").length;
  const delivered = orders.filter((o) => o.status === "DELIVERED").length;
  const earnings  = orders.filter((o) => o.status === "DELIVERED").reduce((s, o) => s + Math.round(o.total * 0.1), 0);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="#1C0A00">My Deliveries</AppText>
        <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
          {orders.length} total · ₹{earnings} earned
        </AppText>
      </View>

      {/* Summary pills */}
      <View style={styles.summaryRow}>
        {[
          { label: "Active",    value: active,    color: "#3B82F6", bg: "#EFF6FF" },
          { label: "Delivered", value: delivered, color: "#22C55E", bg: "#F0FDF4" },
          { label: "Earnings",  value: `₹${earnings}`, color: "#F59E0B", bg: "#FFFBEB" },
        ].map((s) => (
          <View key={s.label} style={[styles.summaryCard, { borderTopColor: s.color }]}>
            <AppText variant="h3" weight="bold" color={s.color}>{s.value}</AppText>
            <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>{s.label}</AppText>
          </View>
        ))}
      </View>

      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.key}
            style={[styles.chip, filter === f.key && { backgroundColor: f.activeBg }]}
            onPress={() => setFilter(f.key)}
          >
            <AppText
              variant="caption"
              weight={filter === f.key ? "bold" : "regular"}
              color={filter === f.key ? "#FFFFFF" : "#9CA3AF"}
            >
              {f.label}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <MaterialCommunityIcons name="motorbike" size={44} color="#D1C4B8" />
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 14 }}>
              {filter === "All" ? "No deliveries yet" : `No ${filter.toLowerCase()} deliveries`}
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
              {filter === "All"
                ? "Accept an order from Available tab to start delivering."
                : `You have no ${filter.toLowerCase()} deliveries right now.`}
            </AppText>
          </View>
        ) : (
          filtered.map((order) => (
            <DeliveryCard
              key={order.id}
              order={order}
              marking={marking === order.id}
              onMarkDelivered={() => handleMarkDelivered(order.id)}
            />
          ))
        )}
      </ScrollView>

      <DeliveryBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: "#F5F9FF" },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  summaryRow: { flexDirection: "row", gap: 10, paddingHorizontal: 20, marginBottom: 12 },
  summaryCard: {
    flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16,
    padding: 12, alignItems: "center",
    borderTopWidth: 3, borderWidth: 1, borderColor: "#EFF6FF",
  },
  filterRow: { gap: 8, paddingHorizontal: 20, paddingBottom: 14 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: "#EFF6FF" },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  empty:  { alignItems: "center", paddingTop: 40, paddingHorizontal: 32 },
  emptyText: { marginTop: 8, lineHeight: 20 },
});
