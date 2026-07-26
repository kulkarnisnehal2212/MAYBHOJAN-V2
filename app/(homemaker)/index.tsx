// app/(homemaker)/index.tsx — Homemaker Home Dashboard

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import { isKitchenOnline, kitchenStatusEvents, toggleKitchen } from "@/store/kitchenStatusRegistry";
import { getDishesByKitchen, menuEvents } from "@/store/menuRegistry";
import { getOrdersByKitchen, orderEvents, type Order } from "@/store/orderRegistry";

// ── Quick action card ──────────────────────────────────────────────────────
function QuickAction({
  icon, label, color, bg, onPress,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  color: string;
  bg: string;
  onPress?: () => void;
}) {
  return (
    <Pressable style={styles.qa} onPress={onPress}>
      <View style={[styles.qaIcon, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={22} color={color} />
      </View>
      <AppText variant="caption" weight="bold" color="#1C0A00" style={styles.qaLabel}>
        {label}
      </AppText>
    </Pressable>
  );
}

// ── Stat card ──────────────────────────────────────────────────────────────
function StatCard({
  icon, label, value, color, bg,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  value: string;
  color: string;
  bg: string;
}) {
  return (
    <View style={[styles.statCard, { borderTopColor: color }]}>
      <View style={[styles.statIcon, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={18} color={color} />
      </View>
      <AppText variant="h3" weight="bold" color="#1C0A00" style={styles.statValue}>
        {value}
      </AppText>
      <AppText variant="caption" color="#9CA3AF">{label}</AppText>
    </View>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function HomemakerHome() {
  const { user } = useAuth();
  const [orders, setOrders]       = useState<Order[]>([]);
  const [dishCount, setDishCount] = useState(0);
  const [isOnline, setIsOnline]   = useState(true);

  // All hooks must be before any conditional returns
  useEffect(() => {
    if (!user) return undefined;
    const syncOrders = () => setOrders(getOrdersByKitchen(user.id));
    const syncMenu   = () => setDishCount(getDishesByKitchen(user.id).length);
    const syncStatus = () => setIsOnline(isKitchenOnline(user.id));
    syncOrders();
    syncMenu();
    syncStatus();
    const u1 = orderEvents.subscribe(syncOrders);
    const u2 = menuEvents.subscribe(syncMenu);
    const u3 = kitchenStatusEvents.subscribe(syncStatus);
    return () => { u1(); u2(); u3(); };
  }, [user?.id]);

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;

  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app)                      return <Redirect href="/(homemaker)/business-info" />;
  if (app.status !== "APPROVED") return <Redirect href="/(homemaker)/verification-status" />;

  const kitchenName  = app.homemakerProfile?.kitchenName ?? "My Kitchen";
  const hour         = new Date().getHours();
  const greeting     = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const initial      = (user.name ?? "H")[0].toUpperCase();
  const todayOrders  = orders.filter((o) => o.status !== "CANCELLED").length;
  const todayRevenue = orders.filter((o) => o.status === "DELIVERED").reduce((s, o) => s + o.total, 0);
  const pending      = orders.filter((o) => o.status === "PENDING").length;
  const recentOrders = orders.slice(0, 3);

  const STATUS_COLOR: Record<string, string> = {
    PENDING: "#F59E0B", ACCEPTED: "#3B82F6", PREPARING: "#8B5CF6",
    READY: "#F28C28", DELIVERED: "#22C55E", CANCELLED: "#EF4444",
    OUT_FOR_DELIVERY: "#F28C28",
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <AppText variant="caption" color="#9CA3AF">{greeting} 👋</AppText>
            <AppText variant="h2" weight="bold" color="#1C0A00" style={{ marginTop: 2 }}>
              {user.name}
            </AppText>
            <View style={styles.kitchenTag}>
              <MaterialCommunityIcons name="storefront-outline" size={12} color="#B35A00" />
              <AppText variant="caption" weight="bold" color="#B35A00" style={{ marginLeft: 4 }}>
                {kitchenName}
              </AppText>
            </View>
          </View>
          <Pressable
            style={styles.avatar}
            onPress={() => router.replace("/(homemaker)/hm-profile" as any)}
          >
            <AppText variant="title" weight="bold" color="#FFFFFF">{initial}</AppText>
          </Pressable>
        </View>

        {/* ── Kitchen Status Banner ── */}
        <Pressable
          style={[styles.liveBanner, !isOnline && styles.offlineBanner]}
          onPress={() => toggleKitchen(user.id)}
          accessibilityRole="switch"
          accessibilityState={{ checked: isOnline }}
        >
          <View style={styles.liveLeft}>
            <View style={[styles.liveDot, !isOnline && styles.offlineDot]} />
            <View>
              <AppText variant="label" weight="bold" color={isOnline ? "#16A34A" : "#6B7280"}>
                {isOnline ? "Kitchen is Live" : "Kitchen is Offline"}
              </AppText>
              <AppText
                variant="caption"
                color={isOnline ? "#4ADE80" : "#9CA3AF"}
                style={{ marginTop: 2 }}
              >
                {isOnline
                  ? "Accepting orders · Customers can find you"
                  : "Not accepting orders · Tap to go online"}
              </AppText>
            </View>
          </View>
          {/* Toggle pill */}
          <View style={[styles.togglePill, !isOnline && styles.togglePillOff]}>
            <View style={[styles.toggleThumb, isOnline && styles.toggleThumbOn]} />
          </View>
        </Pressable>

        {/* ── Pending alert ── */}
        {pending > 0 && (
          <Pressable
            style={styles.pendingAlert}
            onPress={() => router.replace("/(homemaker)/orders" as any)}
          >
            <View style={styles.pendingPulse}>
              <View style={styles.pendingDot} />
            </View>
            <AppText variant="label" weight="bold" color="#B35A00" style={{ flex: 1 }}>
              🔔 {pending} new order{pending > 1 ? "s" : ""} waiting — tap to respond!
            </AppText>
            <MaterialCommunityIcons name="chevron-right" size={18} color="#F28C28" />
          </Pressable>
        )}

        {/* ── Today's Stats ── */}
        <AppText variant="title" weight="bold" color="#1C0A00" style={styles.sectionTitle}>
          Today's Overview
        </AppText>
        <View style={styles.statsRow}>
          <StatCard icon="receipt-outline"      label="Orders"  value={String(todayOrders)}  color="#F28C28" bg="#FFF5EB" />
          <StatCard icon="wallet-outline"        label="Revenue" value={`₹${todayRevenue}`}   color="#22C55E" bg="#F0FDF4" />
          <StatCard icon="silverware-fork-knife" label="Dishes"  value={String(dishCount)}    color="#3B82F6" bg="#EFF6FF" />
        </View>

        {/* ── Quick Actions ── */}
        <AppText variant="title" weight="bold" color="#1C0A00" style={styles.sectionTitle}>
          Quick Actions
        </AppText>
        <View style={styles.qaGrid}>
          <QuickAction icon="plus-circle-outline"   label="Add Dish" color="#F28C28" bg="#FFF5EB" onPress={() => router.replace("/(homemaker)/menu" as any)} />
          <QuickAction icon="silverware-fork-knife" label="My Menu"  color="#3B82F6" bg="#EFF6FF" onPress={() => router.replace("/(homemaker)/menu" as any)} />
          <QuickAction icon="receipt-text-outline"  label="Orders"   color="#22C55E" bg="#F0FDF4" onPress={() => router.replace("/(homemaker)/orders" as any)} />
          <QuickAction icon="wallet-outline"        label="Earnings" color="#F59E0B" bg="#FFFBEB" onPress={() => router.replace("/(homemaker)/earnings" as any)} />
        </View>

        {/* ── Recent Orders ── */}
        <View style={styles.sectionRow}>
          <AppText variant="title" weight="bold" color="#1C0A00">Recent Orders</AppText>
          {orders.length > 0 && (
            <Pressable onPress={() => router.replace("/(homemaker)/orders" as any)}>
              <AppText variant="bodySmall" weight="bold" color="#F28C28">View All</AppText>
            </Pressable>
          )}
        </View>

        {recentOrders.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <MaterialCommunityIcons name="receipt-text-outline" size={36} color="#D1C4B8" />
            </View>
            <AppText variant="label" weight="bold" color="#9C8070" style={{ marginTop: 14 }}>
              No orders yet
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
              Your first order will appear here once a customer places one from your kitchen.
            </AppText>
          </View>
        ) : (
          recentOrders.map((order) => (
            <Pressable
              key={order.id}
              style={styles.orderRow}
              onPress={() => router.replace("/(homemaker)/orders" as any)}
            >
              <View style={styles.orderIdBadge}>
                <AppText variant="caption" weight="bold" color="#F28C28">
                  #{order.id.slice(-4)}
                </AppText>
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <AppText variant="label" weight="bold" color="#1C0A00" numberOfLines={1}>
                  {order.customerName}
                </AppText>
                <AppText variant="caption" color="#9CA3AF">
                  {order.items.length} item{order.items.length > 1 ? "s" : ""} · ₹{order.total}
                </AppText>
              </View>
              <View style={[
                styles.orderStatusBadge,
                { backgroundColor: `${STATUS_COLOR[order.status] ?? "#9CA3AF"}18` },
              ]}>
                <AppText
                  variant="caption"
                  weight="bold"
                  color={STATUS_COLOR[order.status] ?? "#9CA3AF"}
                >
                  {order.status.charAt(0) + order.status.slice(1).toLowerCase().replace(/_/g, " ")}
                </AppText>
              </View>
            </Pressable>
          ))
        )}

        {/* ── Kitchen Card ── */}
        <AppText variant="title" weight="bold" color="#1C0A00" style={[styles.sectionTitle, { marginTop: 8 }]}>
          Kitchen Details
        </AppText>
        <View style={styles.kitchenCard}>
          <View style={styles.kitchenCardHeader}>
            <View style={styles.kitchenAvatar}>
              <MaterialCommunityIcons name="storefront" size={26} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="label" weight="bold" color="#1C0A00">{kitchenName}</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
                {app.homemakerProfile?.ownerName}
              </AppText>
            </View>
            <View style={styles.approvedPill}>
              <AppText variant="caption" weight="bold" color="#16A34A">Approved</AppText>
            </View>
          </View>
          <View style={styles.kitchenMeta}>
            {[
              { icon: "food-variant",   val: app.homemakerProfile?.category ?? "Veg" },
              { icon: "barcode-scan",   val: `FSSAI: ${app.homemakerProfile?.fssaiNumber ?? "—"}` },
              { icon: "bank-outline",   val: app.homemakerProfile?.bankName ?? "—" },
            ].map((m, i) => (
              <View key={i} style={styles.metaRow}>
                <MaterialCommunityIcons name={m.icon as any} size={14} color="#B0A090" />
                <AppText variant="caption" color="#6B7280" style={{ marginLeft: 8 }}>{m.val}</AppText>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>

      <HomemakerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },

  header: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "flex-start", marginBottom: 20,
  },
  kitchenTag: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFF0E0", alignSelf: "flex-start",
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginTop: 6,
  },
  avatar: {
    width: 48, height: 48, borderRadius: 16,
    backgroundColor: "#F28C28", justifyContent: "center", alignItems: "center",
    shadowColor: "#F28C28", shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },

  liveBanner: {
    backgroundColor: "#F0FDF4", borderRadius: 18, padding: 16,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    borderWidth: 1, borderColor: "#BBF7D0", marginBottom: 20,
  },
  offlineBanner: {
    backgroundColor: "#F9FAFB",
    borderColor: "#E5E7EB",
  },
  liveLeft: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  liveDot: {
    width: 10, height: 10, borderRadius: 5, backgroundColor: "#22C55E",
    shadowColor: "#22C55E", shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8, shadowRadius: 4, elevation: 4,
  },
  offlineDot: {
    backgroundColor: "#9CA3AF",
    shadowColor: "transparent",
    elevation: 0,
  },
  // Custom toggle pill
  togglePill: {
    width: 52, height: 30, borderRadius: 15,
    backgroundColor: "#22C55E", padding: 3,
    justifyContent: "center",
    shadowColor: "#22C55E", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3, shadowRadius: 4, elevation: 3,
  },
  togglePillOff: {
    backgroundColor: "#E5E7EB",
    shadowColor: "transparent",
    elevation: 0,
  },
  toggleThumb: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15, shadowRadius: 2, elevation: 2,
    alignSelf: "flex-start",
  },
  toggleThumbOn: {
    alignSelf: "flex-end",
  },

  pendingAlert: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFF5EB", borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: "#FFD9AC", marginBottom: 20, gap: 10,
  },
  pendingPulse: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: "#FFDABD",
    justifyContent: "center", alignItems: "center",
  },
  pendingDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#F59E0B" },
  sectionTitle: { marginBottom: 12 },
  sectionRow: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 12,
  },

  statsRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  statCard: {
    flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18,
    padding: 14, alignItems: "center",
    borderTopWidth: 3, borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  statIcon: {
    width: 36, height: 36, borderRadius: 11,
    justifyContent: "center", alignItems: "center", marginBottom: 8,
  },
  statValue: { marginBottom: 3 },

  qaGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 24 },
  qa: {
    width: "47%", backgroundColor: "#FFFFFF", borderRadius: 18,
    padding: 18, alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  qaIcon: {
    width: 52, height: 52, borderRadius: 16,
    justifyContent: "center", alignItems: "center", marginBottom: 10,
  },
  qaLabel: { textAlign: "center" },

  orderRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFFFFF", borderRadius: 16,
    padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  orderIdBadge: {
    backgroundColor: "#FFF5EB", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10,
  },
  orderStatusBadge: {
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10,
  },

  emptyCard: {
    backgroundColor: "#FFFFFF", borderRadius: 20, padding: 28,
    alignItems: "center", borderWidth: 1, borderColor: "#F0EBE3", marginBottom: 24,
  },
  emptyIcon: {
    width: 72, height: 72, borderRadius: 22,
    backgroundColor: "#FAF6F2", justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  emptyText: { marginTop: 6, lineHeight: 20, paddingHorizontal: 16 },

  kitchenCard: {
    backgroundColor: "#FFFFFF", borderRadius: 20, padding: 18,
    borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  kitchenCardHeader: {
    flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 14,
  },
  kitchenAvatar: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: "#F28C28", justifyContent: "center", alignItems: "center",
  },
  approvedPill: {
    backgroundColor: "#F0FDF4", paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20, borderWidth: 1, borderColor: "#BBF7D0",
  },
  kitchenMeta: { gap: 10 },
  metaRow: { flexDirection: "row", alignItems: "center" },
});
