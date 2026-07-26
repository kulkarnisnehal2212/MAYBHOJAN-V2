// components/delivery/status/VerificationPending.tsx

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

interface Props {
  onRefresh?: () => void;
}

export default function VerificationPending({ onRefresh }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="time-outline" size={58} color="#FFFFFF" />
      </View>

      <AppText variant="h2" weight="bold" align="center" style={styles.title}>
        Verification in Progress
      </AppText>

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={styles.description}
      >
        Your driving license has been submitted successfully.
        {"\n"}Our team is reviewing your documents.
      </AppText>

      <AppText
        variant="bodySmall"
        align="center"
        color="#9CA3AF"
        style={styles.note}
      >
        Verification usually takes less than 24 hours.
      </AppText>

      <View style={styles.infoCard}>
        <Ionicons name="shield-checkmark" size={22} color="#34A853" />
        <AppText variant="bodySmall" style={styles.infoText}>
          Your information is securely encrypted and reviewed only by the
          MayBhojan verification team.
        </AppText>
      </View>

      <View style={styles.steps}>
        <StepRow icon="checkmark-circle" color="#22C55E" label="License Submitted" />
        <StepRow icon="time" color="#F59E0B" label="Admin Review" />
        <StepRow icon="ellipse-outline" color="#D1D5DB" label="Approval" />
      </View>

      {onRefresh && (
        <AppButton
          title="Refresh Status"
          variant="secondary"
          onPress={onRefresh}
          style={styles.refreshBtn}
        />
      )}
    </View>
  );
}

function StepRow({
  icon,
  color,
  label,
}: {
  icon: string;
  color: string;
  label: string;
}) {
  return (
    <View style={styles.stepRow}>
      <Ionicons name={icon as any} size={20} color={color} />
      <AppText variant="bodySmall" style={styles.stepLabel}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#F28C28",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 30,
  },
  title: {
    marginBottom: 14,
  },
  description: {
    lineHeight: 24,
  },
  note: {
    marginTop: 10,
    marginBottom: 32,
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EEF8F2",
    borderRadius: 18,
    padding: 18,
    alignItems: "flex-start",
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    lineHeight: 20,
  },
  steps: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 16,
    marginBottom: 24,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepLabel: {
    marginLeft: 12,
  },
  refreshBtn: {
    marginTop: 8,
  },
});
