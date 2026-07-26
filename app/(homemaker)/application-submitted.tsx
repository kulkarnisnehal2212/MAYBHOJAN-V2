import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import AppText from "@/components/common/AppText";
import AppButton from "@/components/common/AppButton";

export default function ApplicationSubmitted() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="checkmark-circle" size={90} color="#22C55E" />

        <AppText variant="h2" style={styles.title}>
          Application Submitted
        </AppText>

        <AppText variant="body" align="center" color="#6B7280">
          Thank you for joining MayBhojan.
          {"\n\n"}
          We've received your application and our team will review it shortly.
        </AppText>

        <View style={styles.timeCard}>
          <AppText variant="label">Estimated Approval Time</AppText>

          <AppText variant="h3">24–48 Hours</AppText>
        </View>
      </View>

      <AppButton
        title="Track Status"
        onPress={() => router.replace("/(homemaker)/verification-status")}
      />
    </SafeAreaView>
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
    alignItems: "center",
  },

  title: {
    marginTop: 24,
    marginBottom: 16,
  },

  timeCard: {
    marginTop: 32,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#FFF7ED",
    alignItems: "center",
    width: "100%",
  },
});
