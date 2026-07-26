// app/(customer)/c-profile.tsx — Customer profile screen

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import CustomerBottomBar from "@/components/customer/layout/CustomerBottomBar";
import { useAuth } from "@/store/auth.store";
import { getOrdersByCustomer } from "@/store/orderRegistry";

function InfoRow({ icon, label, value }: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={15} color="#FF6B35" />
      </View>
      <View style={styles.infoText}>
        <AppText variant="caption" color="#9CA3AF">{label}</AppText>
        <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginTop: 1 }}>
          {value || "—"}
        </AppText>
      </View>
    </View>
  );
}

export default function CustomerProfileScreen() {
  const { user, logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  if (!user || user.role !== "CUSTOMER") return <Redirect href="/(auth)/login" />;

  const allOrders   = getOrdersByCustomer(user.id);
  const totalOrders = allOrders.length;
  const delivered   = allOrders.filter((o) => o.status === "DELIVERED").length;
  const totalSpend  = allOrders
    .filter((o) => o.status === "DELIVERED")
    .reduce((s, o) => s + o.total, 0);

  const initial = (user.name ?? "C")[0].toUpperCase();

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <AppText variant="h2" weight="bold" color="#1C0A00" style={styles.pageTitle}>Profile</AppText>

        {/* Avatar hero */}
        <View style={styles.heroCard}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <AppText variant="h2" weight="bold" color="#FFFFFF">{initial}</AppText>
            </View>
          </View>
          <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 14 }}>
            {user.name}
          </AppText>
          <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 4 }}>{user.email}</AppText>
          <View style={styles.roleBadge}>
            <MaterialCommunityIcons name="food-fork-drink" size={12} color="#FF6B35" />
            <AppText variant="caption" weight="bold" color="#FF6B35" style={{ marginLeft: 5 }}>
              Food Lover
            </AppText>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Orders",   value: totalOrders,     icon: "receipt-outline",     color: "#FF6B35", bg: "#FFF2ED" },
            { label: "Delivered", value: delivered,       icon: "check-circle-outline", color: "#22C55E", bg: "#F0FDF4" },
            { label: "Spent",    value: `₹${totalSpend}`, icon: "wallet-outline",      color: "#3B82F6", bg: "#EFF6FF" },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { borderTopColor: s.color }]}>
              <View style={[styles.statIcon, { backgroundColor: s.bg }]}>
                <MaterialCommunityIcons name={s.icon as any} size={16} color={s.color} />
              </View>
              <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginTop: 8 }}>
                {s.value}
              </AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>{s.label}</AppText>
            </View>
          ))}
        </View>

        {/* Personal info */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconWrap}>
              <MaterialCommunityIcons name="account-outline" size={16} color="#FF6B35" />
            </View>
            <AppText variant="label" weight="bold" color="#1C0A00">Account</AppText>
          </View>
          <InfoRow icon="account-outline"  label="Full Name" value={user.name} />
          <InfoRow icon="email-outline"    label="Email"     value={user.email} />
          <InfoRow icon="phone-outline"    label="Phone"     value={user.phone ?? "Not provided"} />
        </View>

        {/* Quick links */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconWrap}>
              <MaterialCommunityIcons name="lightning-bolt-outline" size={16} color="#FF6B35" />
            </View>
            <AppText variant="label" weight="bold" color="#1C0A00">Quick Links</AppText>
          </View>
          {[
            { icon: "receipt-text-outline", label: "My Orders",       onPress: () => router.push("/(customer)/my-orders" as any) },
            { icon: "cart-outline",          label: "View Cart",       onPress: () => router.push("/(customer)/cart" as any) },
            { icon: "storefront-outline",    label: "Browse Kitchens", onPress: () => router.replace("/(customer)" as any) },
          ].map((l, i) => (
            <Pressable key={i} style={styles.linkRow} onPress={l.onPress}>
              <View style={styles.linkIcon}>
                <MaterialCommunityIcons name={l.icon as any} size={16} color="#FF6B35" />
              </View>
              <AppText variant="bodySmall" color="#1C0A00" style={{ flex: 1 }}>{l.label}</AppText>
              <MaterialCommunityIcons name="chevron-right" size={18} color="#D1C4B8" />
            </Pressable>
          ))}
        </View>

        {/* App info */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconWrap}>
              <MaterialCommunityIcons name="information-outline" size={16} color="#FF6B35" />
            </View>
            <AppText variant="label" weight="bold" color="#1C0A00">App</AppText>
          </View>
          <InfoRow icon="tag-outline"  label="Version" value="1.0.0" />
          <InfoRow icon="headset"      label="Support" value="support@maybhojan.com" />
        </View>

        {/* Logout */}
        {confirmLogout ? (
          <View style={styles.confirmCard}>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginBottom: 14 }}>
              Log out of MayBhojan?
            </AppText>
            <View style={styles.confirmRow}>
              <Pressable style={styles.cancelBtn} onPress={() => setConfirmLogout(false)}>
                <AppText variant="bodySmall" weight="bold" color="#6B7280">Cancel</AppText>
              </Pressable>
              <Pressable style={styles.logoutConfirmBtn} onPress={handleLogout}>
                <AppText variant="bodySmall" weight="bold" color="#FFFFFF">Yes, Log Out</AppText>
              </Pressable>
            </View>
          </View>
        ) : (
          <AppButton
            title="Log Out"
            variant="danger"
            onPress={() => setConfirmLogout(true)}
            style={styles.logoutBtn}
          />
        )}
      </ScrollView>

      <CustomerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  pageTitle: { marginBottom: 16 },

  heroCard: {
    backgroundColor: "#FFFFFF", borderRadius: 24,
    padding: 28, alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3", marginBottom: 14,
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  avatarRing: {
    width: 92, height: 92, borderRadius: 46,
    backgroundColor: "#FFF2ED",
    justifyContent: "center", alignItems: "center",
  },
  avatar: {
    width: 72, height: 72, borderRadius: 22,
    backgroundColor: "#FF6B35",
    justifyContent: "center", alignItems: "center",
    shadowColor: "#FF6B35", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  roleBadge: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFF2ED", paddingHorizontal: 12,
    paddingVertical: 5, borderRadius: 20, marginTop: 12,
  },

  statsRow: { flexDirection: "row", gap: 10, marginBottom: 14 },
  statCard: {
    flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16,
    padding: 14, alignItems: "center",
    borderTopWidth: 3, borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 6, elevation: 1,
  },
  statIcon: {
    width: 36, height: 36, borderRadius: 11,
    justifyContent: "center", alignItems: "center",
  },

  card: {
    backgroundColor: "#FFFFFF", borderRadius: 20,
    padding: 18, borderWidth: 1, borderColor: "#F0EBE3",
    marginBottom: 14,
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  cardIconWrap: {
    width: 30, height: 30, borderRadius: 9,
    backgroundColor: "#FFF2ED",
    justifyContent: "center", alignItems: "center",
  },

  infoRow: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F8F4F0",
  },
  infoIcon: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: "#FFF2ED",
    justifyContent: "center", alignItems: "center", marginRight: 12,
  },
  infoText: { flex: 1 },

  linkRow: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#F8F4F0",
    gap: 12,
  },
  linkIcon: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: "#FFF2ED",
    justifyContent: "center", alignItems: "center",
  },

  confirmCard: {
    backgroundColor: "#FEF2F2", borderRadius: 18,
    padding: 18, borderWidth: 1, borderColor: "#FECACA", marginBottom: 20,
  },
  confirmRow: { flexDirection: "row", gap: 10 },
  cancelBtn: {
    flex: 1, paddingVertical: 11, borderRadius: 12,
    backgroundColor: "#F3F4F6", alignItems: "center",
  },
  logoutConfirmBtn: {
    flex: 2, paddingVertical: 11, borderRadius: 12,
    backgroundColor: "#DC2626", alignItems: "center",
  },
  logoutBtn: { marginBottom: 20 },
});
