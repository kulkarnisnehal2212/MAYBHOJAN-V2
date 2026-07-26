// app/(admin)/profile/index.tsx — Admin profile screen

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AdminBottomBar from "@/components/admin/layout/AdminBottomBar";
import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import { useAuth } from "@/store/auth.store";

function InfoRow({ icon, label, value }: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={16} color="#F28C28" />
      </View>
      <View style={styles.infoText}>
        <AppText variant="caption" color="#9CA3AF">{label}</AppText>
        <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginTop: 1 }}>
          {value}
        </AppText>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  const nameInitial = (user?.name ?? "A")[0].toUpperCase();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="#1C0A00">Profile</AppText>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarCircle}>
            <AppText variant="h2" weight="bold" color="#FFFFFF">{nameInitial}</AppText>
          </View>
          <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 16 }}>
            {user?.name ?? "Admin"}
          </AppText>
          <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 4 }}>
            {user?.email ?? "admin@maybhojan.com"}
          </AppText>
          <View style={styles.roleBadge}>
            <MaterialCommunityIcons name="shield-crown-outline" size={13} color="#FFFFFF" />
            <AppText variant="caption" weight="bold" color="#FFFFFF" style={{ marginLeft: 5 }}>
              Super Admin
            </AppText>
          </View>
        </View>

        {/* Account info */}
        <View style={styles.card}>
          <AppText variant="label" weight="bold" color="#1C0A00" style={styles.cardTitle}>
            Account
          </AppText>
          <InfoRow icon="account-outline"    label="Name"     value={user?.name ?? "Admin"} />
          <InfoRow icon="email-outline"      label="Email"    value={user?.email ?? "admin@maybhojan.com"} />
          <InfoRow icon="shield-outline"     label="Role"     value="Super Admin" />
        </View>

        {/* App info */}
        <View style={styles.card}>
          <AppText variant="label" weight="bold" color="#1C0A00" style={styles.cardTitle}>
            App
          </AppText>
          <InfoRow icon="storefront-outline"      label="Platform"  value="MayBhojan Marketplace" />
          <InfoRow icon="tag-outline"             label="Version"   value="1.0.0" />
          <InfoRow icon="headset"                 label="Support"   value="support@maybhojan.com" />
        </View>

        {/* Logout */}
        {confirmLogout ? (
          <View style={styles.confirmCard}>
            <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginBottom: 14 }}>
              Are you sure you want to log out?
            </AppText>
            <View style={styles.confirmRow}>
              <Pressable
                style={styles.confirmCancel}
                onPress={() => setConfirmLogout(false)}
              >
                <AppText variant="bodySmall" weight="bold" color="#6B7280">Cancel</AppText>
              </Pressable>
              <Pressable style={styles.confirmGo} onPress={handleLogout}>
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

      <AdminBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F6F2" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },

  // avatar
  avatarCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
    marginBottom: 16,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#F28C28",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#F28C28",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F28C28",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },

  // info card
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
  cardTitle: { marginBottom: 14 },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F4F0",
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  infoText: { flex: 1 },

  // logout confirm
  confirmCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 20,
  },
  confirmRow: { flexDirection: "row", gap: 10 },
  confirmCancel: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  confirmGo: {
    flex: 2,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: "#DC2626",
    alignItems: "center",
  },
  logoutBtn: { marginBottom: 20 },
});
