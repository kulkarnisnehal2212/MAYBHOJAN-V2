import { StyleSheet, View } from "react-native";
import { Avatar, Chip, Surface } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";
import { Application } from "@/types/application";

interface ReviewHeaderProps {
  application: Application;
}

const STATUS_COLOR = {
  DRAFT: "#9E9E9E",
  SUBMITTED: "#1565C0",
  UNDER_REVIEW: "#EF6C00",
  DOCUMENT_VERIFICATION: "#6A1B9A",
  CHANGES_REQUESTED: "#D84315",
  APPROVED: "#2E7D32",
  REJECTED: "#C62828",
};

export default function ReviewHeader({ application }: ReviewHeaderProps) {
  const color = STATUS_COLOR[application.status];

  return (
    <Surface style={styles.container} elevation={1}>
      <View style={styles.topRow}>
        <View style={styles.user}>
          <Avatar.Text
            size={58}
            label={application.applicant.name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .substring(0, 2)}
          />

          <View style={styles.info}>
            <AppText variant="h3">{application.applicant.name}</AppText>

            <AppText variant="bodySmall">{application.applicant.email}</AppText>

            <AppText variant="bodySmall">{application.applicant.phone}</AppText>
          </View>
        </View>

        <Chip
          icon={() => (
            <MaterialCommunityIcons
              name="check-decagram"
              color="white"
              size={16}
            />
          )}
          textStyle={styles.chipText}
          style={[
            styles.chip,
            {
              backgroundColor: color,
            },
          ]}
        >
          {application.status.replaceAll("_", " ")}
        </Chip>
      </View>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <View style={styles.item}>
          <AppText variant="caption">Application ID</AppText>

          <AppText variant="body">{application.id}</AppText>
        </View>

        <View style={styles.item}>
          <AppText variant="caption">Role</AppText>

          <AppText variant="body">{application.role}</AppText>
        </View>

        <View style={styles.item}>
          <AppText variant="caption">Submitted</AppText>

          <AppText variant="body">{application.submittedAt}</AppText>
        </View>

        <View style={styles.item}>
          <AppText variant="caption">Updated</AppText>

          <AppText variant="body">{application.updatedAt}</AppText>
        </View>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  user: {
    flexDirection: "row",
    flex: 1,
  },

  info: {
    marginLeft: 16,
    justifyContent: "center",
    flex: 1,
  },

  chip: {
    borderRadius: 50,
  },

  chipText: {
    color: "white",
    textTransform: "capitalize",
  },

  divider: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginVertical: 20,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },

  item: {
    width: "48%",
    marginBottom: 16,
  },
});
