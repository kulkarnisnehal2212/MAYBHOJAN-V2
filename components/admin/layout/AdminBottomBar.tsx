// components/admin/layout/AdminBottomBar.tsx

import AppText from "@/components/common/AppText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

interface Tab {
  key: string;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  activeIcon: keyof typeof MaterialCommunityIcons.glyphMap;
  href: string;
  match: string;
}

const TABS: Tab[] = [
  { key: "dashboard",    label: "Dashboard",    icon: "home-outline",             activeIcon: "home",                href: "/(admin)",              match: "/(admin)"             },
  { key: "applications", label: "Applications", icon: "file-document-outline",    activeIcon: "file-document",       href: "/(admin)/applications", match: "/(admin)/applications"},
  { key: "orders",       label: "Orders",       icon: "package-variant-closed",   activeIcon: "package-variant",     href: "/(admin)/orders",       match: "/(admin)/orders"      },
  { key: "analytics",   label: "Analytics",    icon: "chart-bar-stacked",         activeIcon: "chart-bar",           href: "/(admin)/analytics",    match: "/(admin)/analytics"   },
  { key: "profile",      label: "Profile",      icon: "account-circle-outline",   activeIcon: "account-circle",      href: "/(admin)/profile",      match: "/(admin)/profile"     },
];

export default function AdminBottomBar() {
  const router = useRouter();
  const pathname = usePathname();

  const activeKey = (() => {
    for (const tab of [...TABS].reverse()) {
      if (pathname.startsWith(tab.match) && tab.match !== "/(admin)") return tab.key;
    }
    return "dashboard";
  })();

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const active = activeKey === tab.key;
        return (
          <Pressable
            key={tab.key}
            style={styles.tab}
            onPress={() => { if (!active) router.replace(tab.href as any); }}
          >
            {/* Indicator pill */}
            {active && <View style={styles.indicator} />}

            <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
              <MaterialCommunityIcons
                name={active ? tab.activeIcon : tab.icon}
                size={22}
                color={active ? "#F28C28" : "#B0A090"}
              />
            </View>
            <AppText
              variant="caption"
              weight={active ? "bold" : "regular"}
              color={active ? "#F28C28" : "#B0A090"}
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
  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#F0EBE3",
    paddingBottom: 12,
    paddingTop: 6,
    paddingHorizontal: 4,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 10,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingTop: 4,
    gap: 3,
  },
  indicator: {
    position: "absolute",
    top: 0,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#F28C28",
  },
  iconWrap: {
    width: 40,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  iconWrapActive: {
    backgroundColor: "#FFF5EB",
  },
  label: {
    fontSize: 10,
    lineHeight: 13,
  },
});
