// app/(delivery)/available-orders.tsx — READY orders waiting for a delivery partner

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import DeliveryBottomBar from "@/components/delivery/layout/DeliveryBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import { isDeliveryOnline } from "@/store/deliveryStatusRegistry";
import { assignDelivery, getReadyOrders, orderEvents, type Order } from "@/store/orderRegistry";

function AvailableOrderCard({ order, onAccept, accepting }: {
  order: Order; onAccept: () => void; accepting: boolean;
}) {
  const itemCount = order.items.reduce((s, i) => s + i.qty, 0);
  const estimatedEarning = Math.round(order.total * 0.1);

  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.cardHeader}>
        <View style={styles.idBadge}>
          <AppText variant="caption" weight="bold" color="#3B82F6">#{order.id.slice(-5)}</AppText>
        </View>
        <View style={styles.earnBadge}>
          <MaterialCommunityIcons name="wallet-outline" size={12} color="#16A34A" />
          <AppText variant="caption" weight="bold" color="#16A34A" style={{ marginLeft: 4 }}>
            ~₹{estimatedEarning}
          </AppText>
        </View>
        <AppText variant="caption" color="#9CA3AF" style={{ marginLeft: "auto" }}>{order.createdAt}</AppText>
      </View>

      <View style={styles.divider} />

      {/* Pickup */}
      <View style={styles.section}>
        <View style={styles.locRow}>
          <View style={styles.locDot} />
          <View style={{ flex: 1 }}>
            <AppText variant="caption" weight="bold" color="#6B7280">PICKUP</AppText>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginTop: 2 }}>
              {order.kitchenName}
            </AppText>
          </View>
        </View>
        <View style={styles.connector} />
        <View style={styles.locRow}>
          <View style={[styles.locDot, styles.locDotDest]} />
          <View style={{ flex: 1 }}>
            <AppText variant="caption" weight="bold" color="#6B7280">DELIVER TO</AppText>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginTop: 2 }} numberOfLines={2}>
              {order.address}
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Items + customer */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <MaterialCommunityIcons name="account-outline" size={14} color="#9CA3AF" />
          <AppText variant="caption" color="#6B7280" style={{ marginLeft: 5 }}>{order.customerName}</AppText>
        </View>
        <View style={styles.metaItem}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={14} color="#9CA3AF" />
          <AppText variant="caption" color="#6B7280" style={{ marginLeft: 5 }}>{itemCount} item{itemCount > 1 ? "s" : ""}</AppText>
        </View>
        <View style={styles.metaItem}>
          <MaterialCommunityIcons name="cash" size={14} color="#9CA3AF" />
          <AppText variant="caption" color="#6B7280" style={{ marginLeft: 5 }}>₹{order.total}</AppText>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.cardFooter}>
        <AppButton title="Accept Delivery" loading={accepting} onPress={onAccept} style={styles.acceptBtn} />
      </View>
    </View>
  );
}

export default function AvailableOrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders]       = useState<Order[]>([]);
  const [accepting, setAccepting] = useState<string | null>(null);
  const [tick, setTick]           = useState(0);

  useEffect(() => {
    if (!user) return;
    const refresh = () => setOrders(getReadyOrders());
    refresh();
    const unsub = orderEvents.subscribe(refresh);
    return () => { unsub(); };
  }, [user?.id]);

  if (!user || user.role !== "DELIVERY") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "DELIVERY");
  if (!app || app.status !== "APPROVED") return <Redirect href="/(delivery)/verification-pending" />;

  const isOnline = isDeliveryOnline(user.id);

  const handleAccept = (orderId: string) => {
    setAccepting(orderId);
    assignDelivery(orderId, user.id, user.name);
    setAccepting(null);
    router.push("/(delivery)/my-deliveries" as any);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="#1C0A00">Available Orders</AppText>
        <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
          {orders.length} order{orders.length !== 1 ? "s" : ""} ready for pickup
        </AppText>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => setTick((t) => t + 1)} />}
      >
        {!isOnline ? (
          <View style={styles.offlineCard}>
            <View style={styles.offlineIcon}>
              <MaterialCommunityIcons name="bicycle" size={38} color="#D1C4B8" />
            </View>
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 14 }}>
              You're Offline
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.offlineText}>
              Go online from the Home tab to start seeing available orders.
            </AppText>
            <Pressable style={styles.goOnlineBtn} onPress={() => router.replace("/(delivery)" as any)}>
              <AppText variant="bodySmall" weight="bold" color="#3B82F6">Go to Home → Go Online</AppText>
            </Pressable>
          </View>
        ) : orders.length === 0 ? (
          <View style={styles.offlineCard}>
            <View style={styles.offlineIcon}>
              <MaterialCommunityIcons name="package-variant-closed" size={38} color="#D1C4B8" />
            </View>
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 14 }}>
              No Orders Yet
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.offlineText}>
              Kitchens haven't marked any orders as ready for pickup yet. Pull to refresh.
            </AppText>
          </View>
        ) : (
          orders.map((order) => (
            <AvailableOrderCard
              key={order.id}
              order={order}
              accepting={accepting === order.id}
              onAccept={() => handleAccept(order.id)}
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
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },

  card: {
    backgroundColor: "#FFFFFF", borderRadius: 20, marginBottom: 14,
    borderWidth: 1, borderColor: "#DBEAFE",
    shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 3, overflow: "hidden",
  },
  cardHeader:  { flexDirection: "row", alignItems: "center", padding: 14, gap: 8 },
  idBadge:     { backgroundColor: "#EFF6FF", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  earnBadge:   { flexDirection: "row", alignItems: "center", backgroundColor: "#F0FDF4", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  divider:     { height: 1, backgroundColor: "#EFF6FF" },

  section:   { padding: 14, gap: 0 },
  locRow:    { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  locDot:    { width: 12, height: 12, borderRadius: 6, backgroundColor: "#3B82F6", marginTop: 4, flexShrink: 0 },
  locDotDest:{ backgroundColor: "#EF4444" },
  connector: { width: 2, height: 20, backgroundColor: "#DBEAFE", marginLeft: 5, marginVertical: 2 },

  metaRow:   { flexDirection: "row", paddingHorizontal: 14, paddingVertical: 10, gap: 18 },
  metaItem:  { flexDirection: "row", alignItems: "center" },

  cardFooter: { padding: 14, backgroundColor: "#F8FAFF" },
  acceptBtn:  {},

  offlineCard: {
    backgroundColor: "#FFFFFF", borderRadius: 20,
    padding: 32, alignItems: "center",
    borderWidth: 1, borderColor: "#EFF6FF",
  },
  offlineIcon: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: "#F5F9FF",
    justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#EFF6FF",
  },
  offlineText: { marginTop: 8, lineHeight: 20, paddingHorizontal: 16 },
  goOnlineBtn: {
    marginTop: 18, paddingHorizontal: 20, paddingVertical: 11,
    borderRadius: 14, borderWidth: 1.5, borderColor: "#3B82F6", backgroundColor: "#EFF6FF",
  },
});
