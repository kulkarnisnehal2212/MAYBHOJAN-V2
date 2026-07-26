// components/delivery/layout/DeliveryBottomBar.tsx — 4 tabs

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";
import { getReadyOrders, orderEvents } from "@/store/orderRegistry";

const TABS = [
  { key: "home",      label: "Home",      icon: "home-outline",          activeIcon: "home",            href: "/(delivery)",                match: "/(delivery)"                },
  { key: "available", label: "Available", icon: "package-variant-closed", activeIcon: "package-variant", href: "/(delivery)/available-orders", match: "/(delivery)/available-orders" },
  { key: "mine",      label: "My Runs",   icon: "receipt-outline",        activeIcon: "receipt",          href: "/(delivery)/my-deliveries",  match: "/(delivery)/my-deliveries"  },
  { key: "profile",   label: "Profile",   icon: "account-circle-outline", activeIcon: "account-circle",   href: "/(delivery)/dp-profile",     match: "/(delivery)/dp-profile"     },
] as const;

export default function DeliveryBottomBar() {
  const router   = useRouter();
  const pathname = usePathname();
  const [readyCount, setReadyCount] = useState(0);

  useEffect(() => {
    const refresh = () => setReadyCount(getReadyOrders().length);
    refresh();
    const unsub = orderEvents.subscribe(refresh);
    return () => { unsub(); };
  }, []);

  const activeKey = (() => {
    for (const tab of [...TABS].slice().reverse()) {
      if (pathname.startsWith(tab.match) && tab.match !== "/(delivery)") return tab.key;
    }
    return "home";
  })();

  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const active = activeKey === tab.key;
        return (
          <Pressable
            key={tab.key}
            style={styles.tab}
            onPress={() => { if (!active) router.replace(tab.href as any); }}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
          >
            {active && <View style={styles.indicator} />}
            <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
              <MaterialCommunityIcons
                name={active ? tab.activeIcon : tab.icon}
                size={24}
                color={active ? "#3B82F6" : "#B0A090"}
              />
              {/* Badge on Available tab */}
              {tab.key === "available" && readyCount > 0 && (
                <View style={styles.badge}>
                  <AppText variant="caption" color="#FFFFFF" style={styles.badgeText}>
                    {readyCount > 9 ? "9+" : readyCount}
                  </AppText>
                </View>
              )}
            </View>
            <AppText
              variant="caption"
              weight={active ? "bold" : "regular"}
              color={active ? "#3B82F6" : "#B0A090"}
              style={styles.label}
            >
              {tab.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#EFF6FF",
    paddingBottom: 14,
    paddingTop: 8,
    shadowColor: "#1D4ED8",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 14,
  },
  tab:            { flex: 1, alignItems: "center", paddingTop: 2 },
  indicator:      { position: "absolute", top: 0, width: 28, height: 3, borderRadius: 2, backgroundColor: "#3B82F6" },
  iconWrap:       { width: 44, height: 32, justifyContent: "center", alignItems: "center", borderRadius: 12 },
  iconWrapActive: { backgroundColor: "#EFF6FF" },
  badge: {
    position: "absolute", top: -5, right: -7,
    minWidth: 18, height: 18, borderRadius: 9,
    backgroundColor: "#EF4444",
    justifyContent: "center", alignItems: "center", paddingHorizontal: 3,
  },
  badgeText: { fontSize: 9, lineHeight: 13 },
  label:     { fontSize: 10, lineHeight: 14, marginTop: 2 },
});
