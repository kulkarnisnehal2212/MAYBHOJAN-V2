// components/admin/dashboard/RecentApplications.tsx

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";
import { Application } from "@/types/application";
import StatusBadge from "../common/StatusBadge";

interface Props {
  applications: Application[];
  onPress: (id: string) => void;
  onViewAll: () => void;
}

export default function RecentApplications({ applications, onPress, onViewAll }: Props) {
  const recent = [...applications]
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
    .slice(0, 5);

  if (applications.length === 0) {
    return (
      <View style={styles.empty}>
        <MaterialCommunityIcons name="inbox-outline" size={36} color="#D1C4B8" />
        <AppText variant="bodySmall" color="#B0A090" style={{ marginTop: 10 }}>
          No applications yet. They'll appear here once submitted.
        </AppText>
      </View>
    );
  }

  return (
    <View>
      {recent.map((app) => {
        const isHomemaker = app.role === "HOMEMAKER";
        const accentColor = isHomemaker ? "#F28C28" : "#3B82F6";
        const accentBg    = isHomemaker ? "#FFF5EB" : "#EFF6FF";

        return (
          <Pressable key={app.id} style={styles.row} onPress={() => onPress(app.id)}>
            {/* Role icon */}
            <View style={[styles.roleIcon, { backgroundColor: accentBg }]}>
              <MaterialCommunityIcons
                name={isHomemaker ? "storefront-outline" : "motorbike"}
                size={18}
                color={accentColor}
              />
            </View>

            {/* Info */}
            <View style={styles.info}>
              <AppText variant="label" weight="bold" color="#1C0A00" numberOfLines={1}>
                {app.applicant.name}
              </AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
                {isHomemaker ? "Homemaker" : "Delivery"} · {app.submittedAt}
              </AppText>
            </View>

            {/* Status + chevron */}
            <View style={styles.right}>
              <StatusBadge status={app.status} />
              <MaterialCommunityIcons name="chevron-right" size={18} color="#D1C4B8" style={{ marginTop: 4 }} />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  roleIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    flexShrink: 0,
  },
  info: { flex: 1 },
  right: { alignItems: "flex-end", gap: 4 },
});
