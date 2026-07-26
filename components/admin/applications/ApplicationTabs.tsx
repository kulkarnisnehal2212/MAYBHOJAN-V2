// components/admin/applications/ApplicationTabs.tsx

import AppText from "@/components/common/AppText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet } from "react-native";

export type ApplicationFilter =
  | "ALL"
  | "PENDING"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "REJECTED";

interface Props {
  selected: ApplicationFilter;
  onChange: (filter: ApplicationFilter) => void;
}

const FILTERS: {
  key: ApplicationFilter;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  activeColor: string;
  activeBg: string;
}[] = [
  { key: "ALL",          label: "All",          icon: "view-list-outline",      activeColor: "#FFFFFF", activeBg: "#1C0A00" },
  { key: "PENDING",      label: "Pending",      icon: "clock-outline",          activeColor: "#FFFFFF", activeBg: "#F59E0B" },
  { key: "UNDER_REVIEW", label: "In Review",    icon: "eye-outline",            activeColor: "#FFFFFF", activeBg: "#3B82F6" },
  { key: "APPROVED",     label: "Approved",     icon: "check-circle-outline",   activeColor: "#FFFFFF", activeBg: "#22C55E" },
  { key: "REJECTED",     label: "Rejected",     icon: "close-circle-outline",   activeColor: "#FFFFFF", activeBg: "#EF4444" },
];

export default function ApplicationTabs({ selected, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTERS.map(({ key, label, icon, activeColor, activeBg }) => {
        const active = selected === key;
        return (
          <Pressable
            key={key}
            style={[styles.chip, active && { backgroundColor: activeBg }]}
            onPress={() => onChange(key)}
          >
            <MaterialCommunityIcons
              name={icon}
              size={14}
              color={active ? activeColor : "#9CA3AF"}
              style={{ marginRight: 5 }}
            />
            <AppText
              variant="caption"
              weight={active ? "bold" : "regular"}
              color={active ? activeColor : "#6B7280"}
            >
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 24,
    backgroundColor: "#F3EDE8",
  },
});
