// components/delivery/status/VerificationRejected.tsx

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

interface Props {
  reason?: string;
}

export default function VerificationRejected({ reason }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="close-circle" size={80} color="#EF4444" />
      </View>

      <AppText variant="h2" weight="bold" align="center" style={styles.title}>
        Application Rejected
      </AppText>

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={styles.subtitle}
      >
        Unfortunately your application was not approved at this time.
      </AppText>

      {reason ? (
        <View style={styles.reasonCard}>
          <AppText variant="label" color="#EF4444" style={styles.reasonLabel}>
            Reason from Admin
          </AppText>
          <AppText variant="body" style={styles.reasonText}>
            {reason}
          </AppText>
        </View>
      ) : null}

      <View style={styles.tipsCard}>
        <AppText variant="label" style={styles.tipsTitle}>
          Common reasons for rejection
        </AppText>
        <TipRow text="Blurry or unreadable driving license photo" />
        <TipRow text="Vehicle number doesn't match license" />
        <TipRow text="Incomplete personal information" />
      </View>

      <AppButton
        title="Resubmit Application"
        variant="primary"
        onPress={() => router.replace("/(delivery)/personal-info")}
        style={styles.btn}
      />
      <View style={{ height: 12 }} />
      <AppButton
        title="Contact Support"
        variant="secondary"
        onPress={() =>
          Alert.alert("Support", "Email us at support@maybhojan.com")
        }
      />
    </View>
  );
}

function TipRow({ text }: { text: string }) {
  return (
    <View style={styles.tipRow}>
      <View style={styles.tipDot} />
      <AppText variant="bodySmall" color="#4B5563" style={{ flex: 1 }}>
        {text}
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
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    marginBottom: 12,
  },
  subtitle: {
    lineHeight: 24,
    marginBottom: 24,
  },
  reasonCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 20,
  },
  reasonLabel: {
    marginBottom: 6,
  },
  reasonText: {
    color: "#1F2937",
    lineHeight: 22,
  },
  tipsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 12,
    marginBottom: 32,
  },
  tipsTitle: {
    marginBottom: 4,
    color: "#374151",
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F28C28",
    marginTop: 6,
  },
  btn: {},
});
