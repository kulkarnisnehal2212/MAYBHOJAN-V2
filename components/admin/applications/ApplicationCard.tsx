// components/admin/applications/ApplicationCard.tsx

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";
import { Application } from "@/types/application";
import StatusBadge from "../common/StatusBadge";

interface Props extends Pick<Application, "id" | "role" | "status" | "submittedAt"> {
  applicantName: string;
  phone: string;
  email: string;
  onPress: () => void;
}

export default function ApplicationCard({
  applicantName,
  role,
  status,
  submittedAt,
  phone,
  email,
  onPress,
}: Props) {
  const isHomemaker = role === "HOMEMAKER";

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Left accent */}
      <View style={[styles.accent, { backgroundColor: isHomemaker ? "#F28C28" : "#3B82F6" }]} />

      {/* Icon */}
      <View style={[styles.iconWrap, { backgroundColor: isHomemaker ? "#FFF5EB" : "#EFF6FF" }]}>
        <MaterialCommunityIcons
          name={isHomemaker ? "storefront-outline" : "motorbike"}
          size={22}
          color={isHomemaker ? "#F28C28" : "#3B82F6"}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.nameRow}>
          <AppText variant="label" weight="bold" color="#1C0A00" style={{ flex: 1 }}>
            {applicantName}
          </AppText>
          <StatusBadge status={status} />
        </View>

        <View style={styles.roleRow}>
          <View style={[styles.rolePill, { backgroundColor: isHomemaker ? "#FFF5EB" : "#EFF6FF" }]}>
            <AppText
              variant="caption"
              weight="bold"
              color={isHomemaker ? "#B35A00" : "#1D4ED8"}
            >
              {isHomemaker ? "Homemaker" : "Delivery"}
            </AppText>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="mail-outline" size={12} color="#9CA3AF" />
          <AppText variant="caption" color="#9CA3AF" style={{ marginLeft: 4, flex: 1 }} numberOfLines={1}>
            {email}
          </AppText>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="call-outline" size={12} color="#9CA3AF" />
          <AppText variant="caption" color="#9CA3AF" style={{ marginLeft: 4 }}>
            {phone}
          </AppText>
        </View>
        <View style={[styles.metaRow, { marginTop: 6 }]}>
          <Ionicons name="time-outline" size={12} color="#C4B5A0" />
          <AppText variant="caption" color="#C4B5A0" style={{ marginLeft: 4 }}>
            Submitted {submittedAt}
          </AppText>
        </View>
      </View>

      {/* Chevron */}
      <MaterialCommunityIcons name="chevron-right" size={20} color="#D1C4B8" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: "hidden",
  },
  accent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 18,
    borderBottomLeftRadius: 18,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
    marginRight: 14,
    flexShrink: 0,
  },
  content: { flex: 1 },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 8,
  },
  roleRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  rolePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
});
