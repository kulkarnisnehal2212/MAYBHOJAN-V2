import { StyleSheet, View } from "react-native";
import { Button, Surface } from "react-native-paper";

import { ApplicationStatus } from "@/types/application";

interface ReviewFooterProps {
  applicationId: string;
  status: ApplicationStatus;

  loading?: boolean;

  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onRequestChanges: (id: string) => void;
}

export default function ReviewFooter({
  applicationId,
  status,
  loading = false,
  onApprove,
  onReject,
  onRequestChanges,
}: ReviewFooterProps) {
  const isApproved = status === "APPROVED";
  const isRejected = status === "REJECTED";

  return (
    <Surface style={styles.container} elevation={1}>
      <Button
        mode="contained"
        icon="check-circle"
        disabled={loading || isApproved}
        loading={loading && isApproved}
        style={styles.approve}
        onPress={() => onApprove(applicationId)}
      >
        Approve
      </Button>

      <Button
        mode="contained"
        icon="close-circle"
        disabled={loading || isRejected}
        loading={loading && isRejected}
        buttonColor="#D32F2F"
        style={styles.reject}
        onPress={() => onReject(applicationId)}
      >
        Reject
      </Button>

      <Button
        mode="outlined"
        icon="file-edit-outline"
        disabled={loading}
        style={styles.request}
        onPress={() => onRequestChanges(applicationId)}
      >
        Request Changes
      </Button>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    marginBottom: 30,
  },

  approve: {
    marginBottom: 12,
  },

  reject: {
    marginBottom: 12,
  },

  request: {},
});
