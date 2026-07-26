// components/admin/common/StatusBadge.tsx

import AppText from "@/components/common/AppText";
import { ApplicationStatus } from "@/types/application";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

interface Props {
  status: ApplicationStatus | "PENDING";
}

const CONFIG: Record<string, {
  bg: string; text: string; border: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
}> = {
  DRAFT:                  { bg: "#F9FAFB", text: "#6B7280", border: "#E5E7EB", icon: "pencil-outline",        label: "Draft"            },
  SUBMITTED:              { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A", icon: "clock-outline",         label: "Submitted"        },
  PENDING:                { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A", icon: "clock-outline",         label: "Pending"          },
  UNDER_REVIEW:           { bg: "#EFF6FF", text: "#2563EB", border: "#BFDBFE", icon: "eye-outline",           label: "Under Review"     },
  DOCUMENT_VERIFICATION:  { bg: "#F5F3FF", text: "#7C3AED", border: "#DDD6FE", icon: "file-check-outline",   label: "Doc Verification" },
  CHANGES_REQUESTED:      { bg: "#FFF7ED", text: "#EA580C", border: "#FDBA74", icon: "alert-circle-outline",  label: "Changes Needed"   },
  APPROVED:               { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0", icon: "check-circle-outline",  label: "Approved"         },
  REJECTED:               { bg: "#FEF2F2", text: "#DC2626", border: "#FECACA", icon: "close-circle-outline",  label: "Rejected"         },
};

export default function StatusBadge({ status }: Props) {
  const c = CONFIG[status] ?? CONFIG.DRAFT;
  return (
    <View style={[styles.badge, { backgroundColor: c.bg, borderColor: c.border }]}>
      <MaterialCommunityIcons name={c.icon} size={11} color={c.text} />
      <AppText variant="caption" color={c.text} weight="bold" style={styles.label}>
        {c.label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: "flex-start",
    gap: 4,
  },
  label: { fontSize: 11 },
});
