import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";

export default function VerificationPending() {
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

      <View style={styles.buttons}>
        <AppButton
          title="Go to Home"
          variant="secondary"
          onPress={() => router.replace("/")}
        />

        <View style={{ height: 14 }} />

        <AppButton
          title="Track Verification"
          variant="primary"
          onPress={() => router.replace("/(delivery)/verification-pending")}
        />
      </View>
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
  },

  title: {
    marginTop: 30,
  },

  description: {
    marginTop: 14,
    lineHeight: 24,
  },

  note: {
    marginTop: 10,
  },

  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EEF8F2",
    borderRadius: 18,
    padding: 18,
    marginTop: 40,
    alignItems: "flex-start",
  },

  infoText: {
    flex: 1,
    marginLeft: 12,
    lineHeight: 20,
  },

  buttons: {
    marginTop: 40,
  },
});
