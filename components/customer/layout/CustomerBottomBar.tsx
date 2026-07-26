// components/customer/layout/CustomerBottomBar.tsx
// 3 tabs: Home · Orders · Profile
// Cart is NOT a tab — it floats as a sticky bar (Blinkit/Zepto style)
// only when the cart has items.

import AppText from "@/components/common/AppText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

const TABS = [
  { key: "home",    label: "Home",    icon: "home-outline",          activeIcon: "home",           href: "/(customer)",           match: "/(customer)"           },
  { key: "orders",  label: "Orders",  icon: "receipt-outline",        activeIcon: "receipt",         href: "/(customer)/my-orders", match: "/(customer)/my-orders" },
  { key: "profile", label: "Profile", icon: "account-circle-outline", activeIcon: "account-circle",  href: "/(customer)/c-profile", match: "/(customer)/c-profile" },
] as const;

export default function CustomerBottomBar() {
  const router   = useRouter();
  const pathname = usePathname();

  const activeKey = (() => {
    for (const tab of [...TABS].slice().reverse()) {
      if (pathname.startsWith(tab.match) && tab.match !== "/(customer)") return tab.key;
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
                color={active ? "#FF6B35" : "#B0A090"}
              />
            </View>
            <AppText
              variant="caption"
              weight={active ? "bold" : "regular"}
              color={active ? "#FF6B35" : "#B0A090"}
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
    borderColor: "#F0EBE3",
    paddingBottom: 14,
    paddingTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 14,
  },
  tab:            { flex: 1, alignItems: "center", paddingTop: 2 },
  indicator:      { position: "absolute", top: 0, width: 28, height: 3, borderRadius: 2, backgroundColor: "#FF6B35" },
  iconWrap:       { width: 44, height: 32, justifyContent: "center", alignItems: "center", borderRadius: 12 },
  iconWrapActive: { backgroundColor: "#FFF2ED" },
  label:          { fontSize: 10, lineHeight: 14, marginTop: 2 },
});
