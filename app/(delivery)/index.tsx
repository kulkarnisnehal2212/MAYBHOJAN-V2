// app/(delivery)/index.tsx
// Delivery dashboard — only reachable after APPROVED status.
// Guards against landing here with wrong status.

import { Ionicons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";

export default function DeliveryDashboard() {
  const { user, logout } = useAuth();

  // Declarative guards — safe during render, no useEffect needed
  if (!user || user.role !== "DELIVERY") {
    return <Redirect href="/(auth)/login" />;
  }

  const app = findByApplicant(user.id, "DELIVERY");

  if (!app) {
    return <Redirect href="/(delivery)/personal-info" />;
  }

  if (app.status === "REJECTED") {
    return <Redirect href="/(delivery)/verification-rejected" />;
  }

  if (app.status !== "APPROVED") {
    return <Redirect href="/(delivery)/verification-pending" />;
  }

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconWrap}>
            <Ionicons name="bicycle" size={30} color="#FFFFFF" />
          </View>
          <View style={styles.headerText}>
            <AppText variant="caption" color="#9CA3AF">Welcome back 👋</AppText>
            <AppText variant="h2" weight="bold" color="#1C0A00">
              {user?.name ?? "Delivery Partner"}
            </AppText>
            <AppText variant="caption" color="#3B82F6">Partner Active</AppText>
          </View>
        </View>

        {/* Status card */}
        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <AppText variant="label" weight="bold" color="#16A34A">
              You're verified and ready to deliver
            </AppText>
          </View>
          <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 6, lineHeight: 20 }}>
            You can now accept delivery orders in your area. Go online to start earning.
          </AppText>
        </View>

        {/* Quick stats placeholder */}
        <View style={styles.statsRow}>
          {[
            { label: "Deliveries",   value: "0",  icon: "checkmark-circle-outline" },
            { label: "Today",        value: "₹0", icon: "wallet-outline"            },
            { label: "Rating",       value: "—",  icon: "star-outline"              },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Ionicons name={s.icon as any} size={20} color="#3B82F6" />
              <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 8 }}>
                {s.value}
              </AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
                {s.label}
              </AppText>
            </View>
          ))}
        </View>

        {/* Go online toggle placeholder */}
        <View style={styles.onlineCard}>
          <View style={styles.onlineLeft}>
            <AppText variant="title" weight="bold" color="#1C0A00">
              Go Online
            </AppText>
            <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 4 }}>
              Toggle to start receiving delivery requests
            </AppText>
          </View>
          <View style={styles.togglePlaceholder}>
            <AppText variant="caption" color="#9CA3AF">Soon</AppText>
          </View>
        </View>

        {/* Coming soon */}
        <View style={styles.comingSoon}>
          <Ionicons name="construct-outline" size={28} color="#3B82F6" />
          <AppText variant="title" weight="bold" color="#1C0A00" style={{ marginTop: 12 }}>
            Full Dashboard Coming Soon
          </AppText>
          <AppText variant="bodySmall" color="#6B7280" align="center" style={{ marginTop: 6, lineHeight: 20 }}>
            Live order map, earnings history, and performance stats will appear here.
          </AppText>
        </View>

        <AppButton
          title="Log Out"
          variant="secondary"
          onPress={handleLogout}
          style={styles.logout}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { padding: 24, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  headerText: { flex: 1 },
  statusCard: {
    backgroundColor: "#F0FDF4",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#BBF7D0",
    marginBottom: 20,
  },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#22C55E",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EFF6FF",
    alignItems: "center",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  onlineCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#DBEAFE",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  onlineLeft: { flex: 1, marginRight: 12 },
  togglePlaceholder: {
    width: 52,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  comingSoon: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 28,
    borderWidth: 1,
    borderColor: "#DBEAFE",
    alignItems: "center",
    marginBottom: 24,
  },
  logout: { marginTop: 8 },
});
