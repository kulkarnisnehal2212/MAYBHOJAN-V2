// components/homemaker/layout/HomemakerBottomBar.tsx

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import AppText from "@/components/common/AppText";

interface Tab {
  key: string;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  activeIcon: keyof typeof MaterialCommunityIcons.glyphMap;
  href: string;
  match: string;
}

const TABS: Tab[] = [
  { key: "home",     label: "Home",     icon: "home-outline",           activeIcon: "home",                href: "/(homemaker)",           match: "/(homemaker)"           },
  { key: "menu",     label: "Menu",     icon: "silverware-fork-knife",  activeIcon: "silverware-fork-knife",href: "/(homemaker)/menu",      match: "/(homemaker)/menu"      },
  { key: "orders",   label: "Orders",   icon: "receipt-outline",        activeIcon: "receipt",              href: "/(homemaker)/orders",    match: "/(homemaker)/orders"    },
  { key: "earnings", label: "Earnings", icon: "wallet-outline",         activeIcon: "wallet",               href: "/(homemaker)/earnings",  match: "/(homemaker)/earnings"  },
  { key: "profile",  label: "Profile",  icon: "account-circle-outline", activeIcon: "account-circle",       href: "/(homemaker)/hm-profile",match: "/(homemaker)/hm-profile"},
];

export default function HomemakerBottomBar() {
  const router = useRouter();
  const pathname = usePathname();

  const activeKey = (() => {
    for (const tab of [...TABS].reverse()) {
      if (pathname.startsWith(tab.match) && tab.match !== "/(homemaker)") {
        return tab.key;
      }
    }
    return "home";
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
            accessibilityRole="button"
            accessibilityLabel={tab.label}
          >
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
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 12,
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
    height: 30,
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
