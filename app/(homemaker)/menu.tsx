// app/(homemaker)/menu.tsx — Menu management tab

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";

// ── upcoming features list ─────────────────────────────────────────────────
const FEATURES = [
  { icon: "plus-circle-outline",    title: "Add Dishes",         desc: "Upload photos, set prices, add descriptions for each item." },
  { icon: "pencil-outline",         title: "Edit & Update",      desc: "Update availability, pricing and descriptions anytime." },
  { icon: "tag-multiple-outline",   title: "Categories",         desc: "Organise your menu with Breakfast, Lunch, Dinner, Snacks." },
  { icon: "clock-outline",          title: "Availability Hours", desc: "Set when each dish is available for ordering." },
  { icon: "fire",                   title: "Daily Specials",     desc: "Highlight a dish of the day to boost discovery." },
];

// ── sample dish skeleton card ──────────────────────────────────────────────
function DishSkeleton({ delay }: { delay: number }) {
  return (
    <View style={[skStyles.card, { opacity: 1 - delay * 0.25 }]}>
      <View style={skStyles.image} />
      <View style={skStyles.info}>
        <View style={skStyles.title} />
        <View style={skStyles.sub} />
        <View style={skStyles.price} />
      </View>
    </View>
  );
}

const skStyles = StyleSheet.create({
  card:  { flexDirection: "row", backgroundColor: "#FFFFFF", borderRadius: 18, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: "#F0EBE3", gap: 14 },
  image: { width: 72, height: 72, borderRadius: 14, backgroundColor: "#F3EDE8" },
  info:  { flex: 1, justifyContent: "center", gap: 8 },
  title: { height: 14, width: "60%", borderRadius: 7, backgroundColor: "#F3EDE8" },
  sub:   { height: 11, width: "80%", borderRadius: 6, backgroundColor: "#F8F4F0" },
  price: { height: 13, width: "30%", borderRadius: 6, backgroundColor: "#FFF0E0" },
});

// ── main ───────────────────────────────────────────────────────────────────
export default function MenuTab() {
  const { user } = useAuth();

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app || app.status !== "APPROVED")  return <Redirect href="/(homemaker)/verification-status" />;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <AppText variant="h2" weight="bold" color="#1C0A00">Menu</AppText>
            <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
              Manage your kitchen's offerings
            </AppText>
          </View>
          {/* Add button — placeholder */}
          <Pressable style={styles.addBtn}>
            <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
            <AppText variant="bodySmall" weight="bold" color="#FFFFFF" style={{ marginLeft: 5 }}>
              Add Dish
            </AppText>
          </Pressable>
        </View>

        {/* Skeleton preview (visual hint of what's coming) */}
        <View style={styles.skeletonWrap}>
          <View style={styles.skeletonLabel}>
            <MaterialCommunityIcons name="silverware-fork-knife" size={14} color="#D1C4B8" />
            <AppText variant="caption" color="#C4B5A0" style={{ marginLeft: 6 }}>
              Your dishes will appear here
            </AppText>
          </View>
          {[0, 1, 2].map((d) => <DishSkeleton key={d} delay={d} />)}
        </View>

        {/* CTA card */}
        <View style={styles.ctaCard}>
          <View style={styles.ctaIconWrap}>
            <MaterialCommunityIcons name="silverware-fork-knife" size={36} color="#F28C28" />
          </View>
          <AppText variant="h3" weight="bold" color="#1C0A00" style={styles.ctaTitle}>
            Build Your Menu
          </AppText>
          <AppText variant="bodySmall" color="#6B7280" align="center" style={styles.ctaSub}>
            Full menu management is coming in the next release. Here's what you'll be able to do:
          </AppText>
          <View style={styles.featureList}>
            {FEATURES.map((f, i) => (
              <View key={i} style={styles.featureRow}>
                <View style={styles.featureIcon}>
                  <MaterialCommunityIcons name={f.icon as any} size={16} color="#F28C28" />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="label" weight="bold" color="#1C0A00">{f.title}</AppText>
                  <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2, lineHeight: 17 }}>
                    {f.desc}
                  </AppText>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <HomemakerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F28C28",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 14,
    shadowColor: "#F28C28",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  skeletonWrap: {
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F0EBE3",
  },
  skeletonLabel: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  ctaCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  ctaIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#FFD9AC",
  },
  ctaTitle: { marginBottom: 8 },
  ctaSub: { lineHeight: 21, marginBottom: 20, paddingHorizontal: 8 },
  featureList: { width: "100%", gap: 16 },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
});
