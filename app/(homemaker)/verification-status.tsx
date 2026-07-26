import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

export default function VerificationStatusScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="time-outline" size={70} color="#F59E0B" />
        </View>

        <AppText variant="h2" align="center" style={styles.title}>
          Verification in Progress
        </AppText>

        <AppText
          variant="body"
          align="center"
          color="#6B7280"
          style={styles.description}
        >
          We've received your application.
          {"\n\n"}
          Our team is reviewing your business information and bank details.
        </AppText>

        <View style={styles.statusCard}>
          <StatusRow completed title="Business Details" />

          <StatusRow completed title="Bank Details" />

          <StatusRow active title="Application Under Review" />

          {/* <StatusRow title="Account Approval" /> */}
        </View>

        <AppText
          variant="caption"
          align="center"
          color="#6B7280"
          style={styles.note}
        >
          Approval usually takes 24–48 hours.
        </AppText>
      </View>

      <AppButton
        title="Refresh Status"
        onPress={() => {
          // TODO
          // Call backend
        }}
      />
    </SafeAreaView>
  );
}

interface StatusRowProps {
  title: string;
  completed?: boolean;
  active?: boolean;
}

function StatusRow({ title, completed, active }: StatusRowProps) {
  const icon = completed
    ? "checkmark-circle"
    : active
      ? "time"
      : "ellipse-outline";

  const color = completed ? "#22C55E" : active ? "#F59E0B" : "#D1D5DB";

  return (
    <View style={styles.row}>
      <Ionicons name={icon as any} size={24} color={color} />

      <AppText variant="bodyLarge" style={styles.rowText}>
        {title}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF9",
    padding: 24,
    justifyContent: "space-between",
  },

  content: {
    flex: 1,
    justifyContent: "center",
  },

  iconContainer: {
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    marginBottom: 12,
  },

  description: {
    lineHeight: 24,
    marginBottom: 32,
  },

  statusCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  rowText: {
    marginLeft: 14,
  },

  note: {
    marginTop: 28,
  },
});
