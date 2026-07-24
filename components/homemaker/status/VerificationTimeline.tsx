import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface TimelineItemProps {
  completed?: boolean;
  active?: boolean;
  title: string;
}

function TimelineItem({ completed, active, title }: TimelineItemProps) {
  const icon = completed
    ? "checkmark-circle"
    : active
      ? "time"
      : "ellipse-outline";

  const color = completed ? "#22C55E" : active ? "#F59E0B" : "#D1D5DB";

  return (
    <View style={styles.item}>
      <Ionicons name={icon as any} size={24} color={color} />

      <AppText variant="bodyLarge" style={styles.text}>
        {title}
      </AppText>
    </View>
  );
}

export default function VerificationTimeline() {
  return (
    <View>
      <TimelineItem completed title="Business Details Submitted" />

      <TimelineItem completed title="Bank Details Submitted" />

      <TimelineItem active title="Application Under Review" />

      {/* <TimelineItem title="Account Approved" /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  text: {
    marginLeft: 16,
  },
});
