// app/(admin)/index.tsx — Admin Dashboard

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    Pressable,
    RefreshControl,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import RecentApplications from "@/components/admin/dashboard/RecentApplications";
import AdminBottomBar from "@/components/admin/layout/AdminBottomBar";
import AppText from "@/components/common/AppText";
import { useApplicationStore } from "@/store/application.store";
import { registry } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import { orderEvents, orderRegistry } from "@/store/orderRegistry";
import { userRegistry } from "@/store/userRegistry";

// ── stat card ──────────────────────────────────────────────────────────────
function StatCard({
  label, value, icon, bg, color, onPress,
}: {
  label: string; value: number; icon: keyof typeof MaterialCommunityIcons.glyphMap;
  bg: string; color: string; onPress?: () => void;
}) {
  return (
    <Pressable style={[styles.statCard, { borderLeftColor: color }]} onPress={onPress}>
      <View style={[styles.statIconWrap, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={20} color={color} />
      </View>
      <AppText variant="h2" weight="bold" color="#1C0A00" style={styles.statValue}>
        {value}
      </AppText>
      <AppText variant="caption" color="#6B7280">{label}</AppText>
    </Pressable>
  );
}

// ── section header ─────────────────────────────────────────────────────────
function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <AppText variant="title" weight="bold" color="#1C0A00">{title}</AppText>
      {action && (
        <Pressable onPress={onAction}>
          <AppText variant="bodySmall" weight="bold" color="#F28C28">{action}</AppText>
        </Pressable>
      )}
    </View>
  );
}

// ── main ───────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const { applications, sync } = useApplicationStore();
  const [showDebug, setShowDebug] = useState(false);
  const [orderTick, setOrderTick] = useState(0);

  // Subscribe to order changes so the stats update in real time
  useEffect(() => {
    const unsub = orderEvents.subscribe(() => setOrderTick((t) => t + 1));
    return () => { unsub(); };
  }, []);

  // Live order counts from orderRegistry
  const preparingCount = useMemo(
    () => orderRegistry.filter((o) => o.status === "PREPARING").length,
    [orderTick],
  );
  const readyCount = useMemo(
    () => orderRegistry.filter((o) => o.status === "READY" || o.status === "OUT_FOR_DELIVERY").length,
    [orderTick],
  );
  const deliveredCount = useMemo(
    () => orderRegistry.filter((o) => o.status === "DELIVERED").length,
    [orderTick],
  );
  const totalOrderCount = useMemo(
    () => orderRegistry.filter((o) => o.status !== "CANCELLED").length,
    [orderTick],
  );

  const pendingHomemakers = useMemo(
    () => applications.filter(
      (a) => a.role === "HOMEMAKER" && (a.status === "SUBMITTED" || a.status === "UNDER_REVIEW"),
    ).length,
    [applications],
  );

  const pendingDelivery = useMemo(
    () => applications.filter(
      (a) => a.role === "DELIVERY" && (a.status === "SUBMITTED" || a.status === "UNDER_REVIEW"),
    ).length,
    [applications],
  );

  const approved = useMemo(
    () => applications.filter((a) => a.status === "APPROVED").length,
    [applications],
  );

  const total = applications.length;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── DEBUG PANEL (remove after testing) ── */}
      <Pressable style={styles.debugToggle} onPress={() => { sync(); setShowDebug((v) => !v); }}>
        <MaterialCommunityIcons name="bug-outline" size={14} color="#FFFFFF" />
        <AppText variant="caption" weight="bold" color="#FFFFFF" style={{ marginLeft: 4 }}>
          Debug · registry={registry.length} users={userRegistry.length}
        </AppText>
      </Pressable>
      {showDebug && (
        <View style={styles.debugPanel}>
          <AppText variant="caption" weight="bold" color="#16A34A" style={{ marginBottom: 6 }}>
            applicationRegistry ({registry.length} entries)
          </AppText>
          {registry.length === 0 ? (
            <AppText variant="caption" color="#6B7280">Empty — no submissions yet.</AppText>
          ) : (
            registry.map((a) => (
              <View key={a.id} style={styles.debugRow}>
                <AppText variant="caption" color="#1F2937">
                  [{a.role}] {a.applicant.name} — {a.status}
                </AppText>
                <AppText variant="caption" color="#9CA3AF">
                  id:{a.id} · applicantId:{a.applicant.id}
                </AppText>
              </View>
            ))
          )}
          <AppText variant="caption" weight="bold" color="#2563EB" style={{ marginTop: 10, marginBottom: 6 }}>
            userRegistry ({userRegistry.length} users)
          </AppText>
          {userRegistry.length === 0 ? (
            <AppText variant="caption" color="#6B7280">Empty — no registrations yet.</AppText>
          ) : (
            userRegistry.map((u) => (
              <View key={u.id} style={styles.debugRow}>
                <AppText variant="caption" color="#1F2937">
                  [{u.role}] {u.name} — {u.email}
                </AppText>
                <AppText variant="caption" color="#9CA3AF">id:{u.id}</AppText>
              </View>
            ))
          )}
        </View>
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={false} onRefresh={sync} />}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <AppText variant="bodySmall" color="#9CA3AF">{greeting} 👋</AppText>
            <AppText variant="h2" weight="bold" color="#1C0A00" style={{ marginTop: 2 }}>
              {user?.name ?? "Admin"}
            </AppText>
            <View style={styles.rolePill}>
              <View style={styles.roleDot} />
              <AppText variant="caption" weight="bold" color="#B35A00">
                MayBhojan Admin
              </AppText>
            </View>
          </View>
          <View style={styles.avatarWrap}>
            <AppText variant="title" weight="bold" color="#FFFFFF">
              {(user?.name ?? "A")[0].toUpperCase()}
            </AppText>
          </View>
        </View>

        {/* ── Summary banner ── */}
        <View style={styles.banner}>
          <View style={styles.bannerLeft}>
            <AppText variant="bodySmall" color="#7C3A00" weight="bold">
              {total === 0
                ? "No applications yet"
                : `${total} total application${total !== 1 ? "s" : ""}`}
            </AppText>
            <AppText variant="caption" color="#B35A00" style={{ marginTop: 3 }}>
              {pendingHomemakers + pendingDelivery > 0
                ? `${pendingHomemakers + pendingDelivery} pending your review`
                : "All caught up!"}
            </AppText>
          </View>
          <Pressable
            style={styles.bannerBtn}
            onPress={() => router.push("/(admin)/applications" as any)}
          >
            <AppText variant="caption" weight="bold" color="#FFFFFF">Review All</AppText>
          </Pressable>
        </View>

        {/* ── Application stats ── */}
        <SectionHeader
          title="Applications"
          action="View All"
          onAction={() => router.push("/(admin)/applications" as any)}
        />
        <View style={styles.statsGrid}>
          <StatCard
            label="Pending Homemakers"
            value={pendingHomemakers}
            icon="storefront-outline"
            bg="#FFF5EB"
            color="#F28C28"
            onPress={() => router.push("/(admin)/applications" as any)}
          />
          <StatCard
            label="Pending Delivery"
            value={pendingDelivery}
            icon="motorbike"
            bg="#EFF6FF"
            color="#3B82F6"
            onPress={() => router.push("/(admin)/applications" as any)}
          />
          <StatCard
            label="Approved"
            value={approved}
            icon="check-circle-outline"
            bg="#F0FDF4"
            color="#22C55E"
          />
          <StatCard
            label="Total"
            value={total}
            icon="file-document-multiple-outline"
            bg="#F9FAFB"
            color="#6B7280"
          />
        </View>

        {/* ── Orders (live from orderRegistry) ── */}
        <SectionHeader title="Today's Orders" />
        <View style={styles.ordersRow}>
          {[
            { label: "Preparing",      value: preparingCount,  icon: "chef-hat",             color: "#F59E0B", bg: "#FFFBEB" },
            { label: "Ready / On Way", value: readyCount,      icon: "package-variant",       color: "#3B82F6", bg: "#EFF6FF" },
            { label: "Delivered",      value: deliveredCount,  icon: "check-circle-outline",  color: "#22C55E", bg: "#F0FDF4" },
          ].map((s) => (
            <View key={s.label} style={styles.orderCard}>
              <View style={[styles.orderIcon, { backgroundColor: s.bg }]}>
                <MaterialCommunityIcons name={s.icon as any} size={20} color={s.color} />
              </View>
              <AppText variant="h3" weight="bold" color="#1C0A00" style={{ marginTop: 10 }}>
                {s.value}
              </AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>{s.label}</AppText>
            </View>
          ))}
        </View>

        {/* ── Total orders banner ── */}
        {totalOrderCount > 0 && (
          <View style={styles.ordersBanner}>
            <MaterialCommunityIcons name="receipt-text-outline" size={16} color="#6B7280" />
            <AppText variant="caption" color="#6B7280" style={{ marginLeft: 8 }}>
              {totalOrderCount} order{totalOrderCount !== 1 ? "s" : ""} placed today across all kitchens
            </AppText>
          </View>
        )}

        {/* ── Recent applications ── */}
        <SectionHeader
          title="Recent Applications"
          action="View All"
          onAction={() => router.push("/(admin)/applications" as any)}
        />
        <RecentApplications
          applications={applications}
          onPress={(id) =>
            router.push({ pathname: "/(admin)/applications/[id]", params: { id } })
          }
          onViewAll={() => router.push("/(admin)/applications" as any)}
        />
      </ScrollView>

      <AdminBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F6F2" },
  scroll: { paddingHorizontal: 20, paddingBottom: 120, paddingTop: 8 },

  // header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
    marginTop: 8,
  },
  headerLeft: { flex: 1 },
  rolePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0E0",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 8,
    gap: 5,
  },
  roleDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#F28C28" },
  avatarWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#F28C28",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#F28C28",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  // banner
  banner: {
    backgroundColor: "#FFF5E8",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#FFD9AC",
    marginBottom: 28,
  },
  bannerLeft: { flex: 1 },
  bannerBtn: {
    backgroundColor: "#F28C28",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },

  // section header
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  // stats grid
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    borderLeftWidth: 4,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statValue: { marginBottom: 4 },

  // orders
  ordersRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },
  ordersBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  orderCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    alignItems: "center",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  orderIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  // debug
  debugToggle: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1F2937",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 20,
    marginTop: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  debugPanel: {
    backgroundColor: "#F9FAFB",
    marginHorizontal: 20,
    marginTop: 6,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  debugRow: {
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
});
