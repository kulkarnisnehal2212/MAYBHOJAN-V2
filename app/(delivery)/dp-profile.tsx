// app/(delivery)/dp-profile.tsx — Delivery partner profile

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import DeliveryBottomBar from "@/components/delivery/layout/DeliveryBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import { getOrdersByDeliveryPartner } from "@/store/orderRegistry";

function InfoRow({ icon, label, value }: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; value: string;
}) {
  return (
    <View style={s.infoRow}>
      <View style={s.infoIcon}>
        <MaterialCommunityIcons name={icon} size={15} color="#3B82F6" />
      </View>
      <View style={s.infoText}>
        <AppText variant="caption" color="#9CA3AF">{label}</AppText>
        <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginTop: 1 }}>{value || "—"}</AppText>
      </View>
    </View>
  );
}

function SectionCard({ title, icon, children }: {
  title: string; icon: keyof typeof MaterialCommunityIcons.glyphMap; children: React.ReactNode;
}) {
  return (
    <View style={s.card}>
      <View style={s.cardHeader}>
        <View style={s.cardIcon}><MaterialCommunityIcons name={icon} size={15} color="#3B82F6" /></View>
        <AppText variant="label" weight="bold" color="#1C0A00">{title}</AppText>
      </View>
      {children}
    </View>
  );
}

export default function DPProfileScreen() {
  const { user, logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  if (!user || user.role !== "DELIVERY") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "DELIVERY");
  if (!app || app.status !== "APPROVED") return <Redirect href="/(delivery)/verification-pending" />;

  const dp = app.deliveryProfile;
  const orders    = getOrdersByDeliveryPartner(user.id);
  const delivered = orders.filter((o) => o.status === "DELIVERED").length;
  const earnings  = orders.filter((o) => o.status === "DELIVERED").reduce((s, o) => s + Math.round(o.total * 0.1), 0);
  const initial   = (user.name ?? "D")[0].toUpperCase();

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <AppText variant="h2" weight="bold" color="#1C0A00" style={s.pageTitle}>Profile</AppText>

        {/* Hero */}
        <View style={s.heroCard}>
          <View style={s.avatarRing}>
            <View style={s.avatar}>
              <AppText variant="h2" weight="bold" color="#FFFFFF">{initial}</AppText>
            </View>
          </View>
          <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 14 }}>{user.name}</AppText>
          <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 4 }}>{user.email}</AppText>
          <View style={s.heroBadgeRow}>
            <View style={s.verifiedBadge}>
              <MaterialCommunityIcons name="check-circle" size={13} color="#16A34A" />
              <AppText variant="caption" weight="bold" color="#16A34A" style={{ marginLeft: 4 }}>Verified Partner</AppText>
            </View>
            <View style={s.roleBadge}>
              <MaterialCommunityIcons name="bicycle" size={12} color="#1D4ED8" />
              <AppText variant="caption" weight="bold" color="#1D4ED8" style={{ marginLeft: 4 }}>Delivery</AppText>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={s.statsRow}>
          {[
            { label: "Deliveries", value: String(delivered), color: "#3B82F6", bg: "#EFF6FF", icon: "check-circle-outline" },
            { label: "Earnings",   value: `₹${earnings}`,   color: "#22C55E", bg: "#F0FDF4", icon: "wallet-outline"       },
            { label: "Rating",     value: "—",               color: "#F59E0B", bg: "#FFFBEB", icon: "star-outline"         },
          ].map((s2) => (
            <View key={s2.label} style={[s.statCard, { borderTopColor: s2.color }]}>
              <View style={[s.statIcon, { backgroundColor: s2.bg }]}>
                <MaterialCommunityIcons name={s2.icon as any} size={16} color={s2.color} />
              </View>
              <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginTop: 8 }}>{s2.value}</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>{s2.label}</AppText>
            </View>
          ))}
        </View>

        {/* Personal */}
        <SectionCard title="Personal Information" icon="account-outline">
          <InfoRow icon="account-outline" label="Full Name" value={user.name} />
          <InfoRow icon="email-outline"   label="Email"     value={user.email} />
          <InfoRow icon="phone-outline"   label="Phone"     value={user.phone ?? "—"} />
        </SectionCard>

        {/* Vehicle */}
        <SectionCard title="Vehicle Details" icon="motorbike">
          <InfoRow icon="car-outline"              label="Vehicle Type"    value={dp?.vehicleType ?? "—"} />
          <InfoRow icon="card-text-outline"        label="Vehicle Number"  value={dp?.vehicleNumber ?? "—"} />
          <InfoRow icon="card-account-details-outline" label="License"    value={dp?.drivingLicense ?? "—"} />
          <InfoRow icon="map-marker-radius-outline" label="Delivery Area" value={dp?.deliveryArea ?? "—"} />
        </SectionCard>

        {/* App */}
        <SectionCard title="App" icon="information-outline">
          <InfoRow icon="tag-outline" label="Version" value="1.0.0" />
          <InfoRow icon="headset"     label="Support" value="support@maybhojan.com" />
        </SectionCard>

        {/* Logout */}
        {confirmLogout ? (
          <View style={s.confirmCard}>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginBottom: 14 }}>
              Log out of MayBhojan?
            </AppText>
            <View style={s.confirmRow}>
              <Pressable style={s.cancelBtn} onPress={() => setConfirmLogout(false)}>
                <AppText variant="bodySmall" weight="bold" color="#6B7280">Cancel</AppText>
              </Pressable>
              <Pressable style={s.logoutConfirmBtn} onPress={() => { logout(); router.replace("/(auth)/login"); }}>
                <AppText variant="bodySmall" weight="bold" color="#FFFFFF">Yes, Log Out</AppText>
              </Pressable>
            </View>
          </View>
        ) : (
          <AppButton title="Log Out" variant="danger" onPress={() => setConfirmLogout(true)} style={s.logoutBtn} />
        )}
      </ScrollView>

      <DeliveryBottomBar />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: "#F5F9FF" },
  scroll:    { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  pageTitle: { marginBottom: 16 },
  heroCard:  { backgroundColor: "#FFFFFF", borderRadius: 24, padding: 28, alignItems: "center", borderWidth: 1, borderColor: "#EFF6FF", marginBottom: 14, shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3 },
  avatarRing:{ width: 92, height: 92, borderRadius: 46, backgroundColor: "#DBEAFE", justifyContent: "center", alignItems: "center" },
  avatar:    { width: 72, height: 72, borderRadius: 22, backgroundColor: "#3B82F6", justifyContent: "center", alignItems: "center", shadowColor: "#3B82F6", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6 },
  heroBadgeRow: { flexDirection: "row", gap: 10, marginTop: 14, flexWrap: "wrap", justifyContent: "center" },
  verifiedBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "#F0FDF4", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: "#BBF7D0" },
  roleBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "#EFF6FF", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: "#BFDBFE" },
  statsRow:  { flexDirection: "row", gap: 10, marginBottom: 14 },
  statCard:  { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, alignItems: "center", borderTopWidth: 3, borderWidth: 1, borderColor: "#EFF6FF", shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 1 },
  statIcon:  { width: 36, height: 36, borderRadius: 11, justifyContent: "center", alignItems: "center" },
  card:      { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 18, borderWidth: 1, borderColor: "#EFF6FF", marginBottom: 14, shadowColor: "#1D4ED8", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  cardHeader:{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  cardIcon:  { width: 30, height: 30, borderRadius: 9, backgroundColor: "#EFF6FF", justifyContent: "center", alignItems: "center" },
  infoRow:   { flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F0F6FF" },
  infoIcon:  { width: 28, height: 28, borderRadius: 8, backgroundColor: "#EFF6FF", justifyContent: "center", alignItems: "center", marginRight: 12 },
  infoText:  { flex: 1 },
  confirmCard:     { backgroundColor: "#FEF2F2", borderRadius: 18, padding: 18, borderWidth: 1, borderColor: "#FECACA", marginBottom: 20 },
  confirmRow:      { flexDirection: "row", gap: 10 },
  cancelBtn:       { flex: 1, paddingVertical: 11, borderRadius: 12, backgroundColor: "#F3F4F6", alignItems: "center" },
  logoutConfirmBtn:{ flex: 2, paddingVertical: 11, borderRadius: 12, backgroundColor: "#DC2626", alignItems: "center" },
  logoutBtn:       { marginBottom: 20 },
});
