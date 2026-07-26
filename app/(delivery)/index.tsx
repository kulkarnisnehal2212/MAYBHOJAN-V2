// app/(delivery)/index.tsx — Delivery Home Dashboard

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import DeliveryBottomBar from "@/components/delivery/layout/DeliveryBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import {
    deliveryStatusEvents,
    isDeliveryOnline,
    toggleDelivery,
} from "@/store/deliveryStatusRegistry";
import {
    getOrdersByDeliveryPartner,
    getReadyOrders,
    orderEvents,
    type Order,
} from "@/store/orderRegistry";

function StatCard({
  icon, label, value, color, bg,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string; value: string; color: string; bg: string;
}) {
  return (
    <View style={[sc.card, { borderTopColor: color }]}>
      <View style={[sc.icon, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={18} color={color} />
      </View>
      <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 10, marginBottom: 3 }}>
        {value}
      </AppText>
      <AppText variant="caption" color="#9CA3AF">{label}</AppText>
    </View>
  );
}
const sc = StyleSheet.create({
  card:  { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 14, alignItems: "center", borderTopWidth: 3, borderWidth: 1, borderColor: "#EFF6FF", shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  icon:  { width: 36, height: 36, borderRadius: 11, justifyContent: "center", alignItems: "center" },
});

export default function DeliveryHome() {
  const { user } = useAuth();
  const [isOnline, setIsOnline]     = useState(false);
  const [myOrders, setMyOrders]     = useState<Order[]>([]);
  const [readyCount, setReadyCount] = useState(0);
  const [tick, setTick]             = useState(0);

  useEffect(() => {
    if (!user) return;
    const syncStatus = () => setIsOnline(isDeliveryOnline(user.id));
    const syncOrders = () => {
      setMyOrders(getOrdersByDeliveryPartner(user.id));
      setReadyCount(getReadyOrders().length);
    };
    syncStatus(); syncOrders();
    const u1 = deliveryStatusEvents.subscribe(syncStatus);
    const u2 = orderEvents.subscribe(syncOrders);
    return () => { u1(); u2(); };
  }, [user?.id]);

  if (!user || user.role !== "DELIVERY") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "DELIVERY");
  if (!app)                    return <Redirect href="/(delivery)/personal-info" />;
  if (app.status === "REJECTED") return <Redirect href="/(delivery)/verification-rejected" />;
  if (app.status !== "APPROVED") return <Redirect href="/(delivery)/verification-pending" />;

  const dp = app.deliveryProfile;
  const totalDeliveries  = myOrders.filter((o) => o.status === "DELIVERED").length;
  const todayEarnings    = myOrders.filter((o) => o.status === "DELIVERED").reduce((s, o) => s + Math.round(o.total * 0.1), 0);
  const activeOrder      = myOrders.find((o) => o.status === "OUT_FOR_DELIVERY");
  const initial          = (user.name ?? "D")[0].toUpperCase();
  const hour             = new Date().getHours();
  const greeting         = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => setTick((t) => t + 1)} />}
      >
        {/* ── Header ── */}
        <View style={s.header}>
          <View>
            <AppText variant="caption" color="#9CA3AF">{greeting} 👋</AppText>
            <AppText variant="h2" weight="bold" color="#1C0A00" style={{ marginTop: 2 }}>{user.name}</AppText>
            <View style={s.vehiclePill}>
              <MaterialCommunityIcons name="bicycle" size={12} color="#1D4ED8" />
              <AppText variant="caption" weight="bold" color="#1D4ED8" style={{ marginLeft: 4 }}>
                {dp?.vehicleType ?? "Delivery"} · {dp?.vehicleNumber ?? "—"}
              </AppText>
            </View>
          </View>
          <Pressable style={s.avatarBtn} onPress={() => router.push("/(delivery)/dp-profile" as any)}>
            <AppText variant="label" weight="bold" color="#FFFFFF">{initial}</AppText>
          </Pressable>
        </View>

        {/* ── Go Online Toggle (Swiggy Instamart style) ── */}
        <Pressable
          style={[s.toggleCard, isOnline && s.toggleCardOnline]}
          onPress={() => toggleDelivery(user.id)}
          accessibilityRole="switch"
          accessibilityState={{ checked: isOnline }}
        >
          <View style={s.toggleLeft}>
            <View style={[s.statusOrb, isOnline && s.statusOrbOnline]}>
              <MaterialCommunityIcons
                name={isOnline ? "bicycle" : "bicycle"}
                size={22}
                color={isOnline ? "#FFFFFF" : "#9CA3AF"}
              />
            </View>
            <View>
              <AppText variant="label" weight="bold" color={isOnline ? "#16A34A" : "#6B7280"}>
                {isOnline ? "You're Online" : "You're Offline"}
              </AppText>
              <AppText variant="caption" color={isOnline ? "#4ADE80" : "#9CA3AF"} style={{ marginTop: 2 }}>
                {isOnline
                  ? `${readyCount} order${readyCount !== 1 ? "s" : ""} waiting for pickup`
                  : "Tap to start accepting deliveries"}
              </AppText>
            </View>
          </View>
          <View style={[s.pill, isOnline ? s.pillOn : s.pillOff]}>
            <View style={[s.thumb, isOnline && s.thumbOn]} />
          </View>
        </Pressable>

        {/* ── Active Delivery Card ── */}
        {activeOrder && (
          <Pressable
            style={s.activeCard}
            onPress={() => router.push("/(delivery)/my-deliveries" as any)}
          >
            <View style={s.activeHeader}>
              <View style={s.activePulse}><View style={s.activeDot} /></View>
              <AppText variant="label" weight="bold" color="#1C0A00">Active Delivery</AppText>
              <View style={s.activeStatusBadge}>
                <AppText variant="caption" weight="bold" color="#F28C28">On the Way</AppText>
              </View>
            </View>
            <View style={s.activeDivider} />
            <View style={s.activeBody}>
              <View style={s.activeRow}>
                <MaterialCommunityIcons name="storefront-outline" size={14} color="#9CA3AF" />
                <AppText variant="bodySmall" color="#6B7280" style={{ marginLeft: 6 }}>
                  From: {activeOrder.kitchenName}
                </AppText>
              </View>
              <View style={s.activeRow}>
                <MaterialCommunityIcons name="map-marker-outline" size={14} color="#9CA3AF" />
                <AppText variant="bodySmall" color="#6B7280" numberOfLines={1} style={{ marginLeft: 6, flex: 1 }}>
                  To: {activeOrder.address}
                </AppText>
              </View>
              <View style={s.activeRow}>
                <MaterialCommunityIcons name="account-outline" size={14} color="#9CA3AF" />
                <AppText variant="bodySmall" color="#6B7280" style={{ marginLeft: 6 }}>
                  {activeOrder.customerName} · {activeOrder.items.length} item{activeOrder.items.length > 1 ? "s" : ""} · ₹{activeOrder.total}
                </AppText>
              </View>
            </View>
            <View style={s.activeFooter}>
              <AppText variant="caption" weight="bold" color="#3B82F6">View Details →</AppText>
            </View>
          </Pressable>
        )}

        {/* ── Available orders alert ── */}
        {isOnline && readyCount > 0 && !activeOrder && (
          <Pressable
            style={s.alertBanner}
            onPress={() => router.push("/(delivery)/available-orders" as any)}
          >
            <View style={s.alertPulse}><View style={s.alertDot} /></View>
            <AppText variant="label" weight="bold" color="#1D4ED8" style={{ flex: 1 }}>
              {readyCount} order{readyCount > 1 ? "s" : ""} ready for pickup nearby
            </AppText>
            <MaterialCommunityIcons name="chevron-right" size={18} color="#3B82F6" />
          </Pressable>
        )}

        {/* ── Stats ── */}
        <AppText variant="title" weight="bold" color="#1C0A00" style={s.sectionTitle}>Today's Overview</AppText>
        <View style={s.statsRow}>
          <StatCard icon="check-circle-outline" label="Delivered"  value={String(totalDeliveries)}     color="#22C55E" bg="#F0FDF4" />
          <StatCard icon="wallet-outline"        label="Earnings"  value={`₹${todayEarnings}`}          color="#3B82F6" bg="#EFF6FF" />
          <StatCard icon="star-outline"          label="Rating"    value="—"                            color="#F59E0B" bg="#FFFBEB" />
        </View>

        {/* ── Area info ── */}
        <View style={s.areaCard}>
          <View style={s.areaHeader}>
            <View style={s.areaIcon}>
              <MaterialCommunityIcons name="map-marker-radius" size={18} color="#3B82F6" />
            </View>
            <View>
              <AppText variant="label" weight="bold" color="#1C0A00">Delivery Zone</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
                {dp?.deliveryArea ?? "Not set"}
              </AppText>
            </View>
          </View>
          <View style={s.areaDivider} />
          <View style={s.areaRow}>
            <MaterialCommunityIcons name="motorbike" size={14} color="#9CA3AF" />
            <AppText variant="caption" color="#6B7280" style={{ marginLeft: 8 }}>{dp?.vehicleType ?? "—"} · {dp?.vehicleNumber ?? "—"}</AppText>
          </View>
          <View style={s.areaRow}>
            <MaterialCommunityIcons name="card-account-details-outline" size={14} color="#9CA3AF" />
            <AppText variant="caption" color="#6B7280" style={{ marginLeft: 8 }}>License: {dp?.drivingLicense ?? "—"}</AppText>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>

      <DeliveryBottomBar />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: "#F5F9FF" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },

  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  vehiclePill: { flexDirection: "row", alignItems: "center", backgroundColor: "#EFF6FF", alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginTop: 6 },
  avatarBtn: { width: 46, height: 46, borderRadius: 15, backgroundColor: "#3B82F6", justifyContent: "center", alignItems: "center", shadowColor: "#3B82F6", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },

  // toggle card
  toggleCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderWidth: 1, borderColor: "#F0F0F0", marginBottom: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  toggleCardOnline: { backgroundColor: "#F0FDF4", borderColor: "#BBF7D0" },
  toggleLeft: { flexDirection: "row", alignItems: "center", gap: 14, flex: 1 },
  statusOrb: { width: 48, height: 48, borderRadius: 15, backgroundColor: "#F3F4F6", justifyContent: "center", alignItems: "center" },
  statusOrbOnline: { backgroundColor: "#22C55E" },
  pill: { width: 52, height: 30, borderRadius: 15, padding: 3, justifyContent: "center" },
  pillOn:  { backgroundColor: "#22C55E" },
  pillOff: { backgroundColor: "#E5E7EB" },
  thumb: { width: 24, height: 24, borderRadius: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.15, shadowRadius: 2, elevation: 2, alignSelf: "flex-start" },
  thumbOn: { alignSelf: "flex-end" },

  // active delivery
  activeCard: { backgroundColor: "#FFFFFF", borderRadius: 20, marginBottom: 14, borderWidth: 1.5, borderColor: "#BFDBFE", overflow: "hidden", shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 3 },
  activeHeader: { flexDirection: "row", alignItems: "center", padding: 14, gap: 10 },
  activePulse: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#DBEAFE", justifyContent: "center", alignItems: "center" },
  activeDot:   { width: 10, height: 10, borderRadius: 5, backgroundColor: "#3B82F6" },
  activeStatusBadge: { marginLeft: "auto", backgroundColor: "#FFF5EB", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  activeDivider: { height: 1, backgroundColor: "#EFF6FF" },
  activeBody: { padding: 14, gap: 8 },
  activeRow:  { flexDirection: "row", alignItems: "center" },
  activeFooter: { paddingHorizontal: 14, paddingVertical: 12, backgroundColor: "#EFF6FF", borderTopWidth: 1, borderTopColor: "#DBEAFE", alignItems: "center" },

  // alert
  alertBanner: { flexDirection: "row", alignItems: "center", backgroundColor: "#EFF6FF", borderRadius: 16, padding: 14, borderWidth: 1, borderColor: "#BFDBFE", marginBottom: 14, gap: 10 },
  alertPulse: { width: 22, height: 22, borderRadius: 11, backgroundColor: "#DBEAFE", justifyContent: "center", alignItems: "center" },
  alertDot:   { width: 11, height: 11, borderRadius: 6, backgroundColor: "#3B82F6" },

  sectionTitle: { marginBottom: 12 },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 16 },

  // area card
  areaCard:   { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16, borderWidth: 1, borderColor: "#EFF6FF" },
  areaHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  areaIcon:   { width: 38, height: 38, borderRadius: 12, backgroundColor: "#EFF6FF", justifyContent: "center", alignItems: "center" },
  areaDivider:{ height: 1, backgroundColor: "#F0F4FF", marginBottom: 12 },
  areaRow:    { flexDirection: "row", alignItems: "center", marginBottom: 8 },
});
