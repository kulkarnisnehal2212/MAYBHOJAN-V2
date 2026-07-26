import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

export default function InfoBanner() {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Ionicons name="shield-checkmark" size={20} color="#FFFFFF" />
      </View>

      <View style={{ flex: 1 }}>
        <AppText variant="label" weight="bold">
          Why we need this information
        </AppText>

        <AppText variant="bodySmall" color="#6B7280" style={{ marginTop: 6 }}>
          Your personal and vehicle details are used only for verification and
          to assign deliveries in your nearby area.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#EEF8F2",
    borderRadius: 20,
    padding: 18,
    marginTop: 24,
    marginBottom: 12,
  },

  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#34A853",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
});
