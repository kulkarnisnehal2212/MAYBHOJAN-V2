// app/(homemaker)/hm-profile.tsx — Homemaker Profile tab

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";

function InfoRow({ icon, label, value }: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={15} color="#F28C28" />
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

function SectionCard({ title, icon, children }: {
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardIconWrap}>
          <MaterialCommunityIcons name={icon} size={16} color="#F28C28" />
        </View>
        <AppText variant="label" weight="bold" color="#1C0A00">{title}</AppText>
      </View>
      {children}
    </View>
  );
}

export default function HMProfileTab() {
  const { user, logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app || app.status !== "APPROVED")  return <Redirect href="/(homemaker)/verification-status" />;

  const p = app.homemakerProfile;
  const initial = (user.name ?? "H")[0].toUpperCase();

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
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
          <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 4 }}>
            {user.email}
          </AppText>
          <View style={styles.heroBadgeRow}>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <AppText variant="caption" weight="bold" color="#16A34A">Kitchen Active</AppText>
            </View>
            <View style={styles.roleBadge}>
              <MaterialCommunityIcons name="storefront-outline" size={12} color="#B35A00" />
              <AppText variant="caption" weight="bold" color="#B35A00" style={{ marginLeft: 4 }}>
                Homemaker
              </AppText>
            </View>
          </View>
        </View>

        {/* Personal info */}
        <SectionCard title="Personal Information" icon="account-outline">
          <InfoRow icon="account-outline"   label="Full Name"    value={user.name} />
          <InfoRow icon="email-outline"     label="Email"        value={user.email} />
          <InfoRow icon="phone-outline"     label="Phone"        value={user.phone ?? "Not provided"} />
        </SectionCard>

        {/* Kitchen info */}
        <SectionCard title="Kitchen Information" icon="storefront-outline">
          <InfoRow icon="storefront-outline"       label="Kitchen Name"  value={p?.kitchenName ?? "—"} />
          <InfoRow icon="account-tie-outline"      label="Owner"         value={p?.ownerName ?? "—"} />
          <InfoRow icon="food-variant"             label="Category"      value={p?.category ?? "—"} />
          <InfoRow icon="barcode-scan"             label="FSSAI Number"  value={p?.fssaiNumber ?? "—"} />
        </SectionCard>

        {/* Bank info */}
        <SectionCard title="Bank Details" icon="bank-outline">
          <InfoRow icon="bank-outline"    label="Bank Name"       value={p?.bankName ?? "—"} />
          <InfoRow icon="credit-card-outline" label="Account"     value={p?.accountNumber ? `•••• ${p.accountNumber.slice(-4)}` : "—"} />
          <InfoRow icon="identifier"      label="IFSC Code"       value={p?.ifscCode ?? "—"} />
        </SectionCard>

        {/* App info */}
        <SectionCard title="App" icon="information-outline">
          <InfoRow icon="tag-outline"     label="Version"        value="1.0.0" />
          <InfoRow icon="headset"         label="Support"        value="support@maybhojan.com" />
        </SectionCard>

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

      <HomemakerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  pageTitle: { marginBottom: 16 },

  // hero
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 14,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarRing: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#FFF0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "#F28C28",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#F28C28",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  heroBadgeRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#BBF7D0",
    gap: 5,
  },
  activeDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#22C55E" },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0E0",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FFD9AC",
  },

  // section card
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 14,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  cardIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
  },

  // info row
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F4F0",
  },
  infoIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  infoText: { flex: 1 },

  // logout
  confirmCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 20,
  },
  confirmRow: { flexDirection: "row", gap: 10 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  logoutConfirmBtn: {
    flex: 2,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: "#DC2626",
    alignItems: "center",
  },
  logoutBtn: { marginBottom: 20 },
});
