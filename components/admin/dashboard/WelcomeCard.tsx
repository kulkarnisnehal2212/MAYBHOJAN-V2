import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import Avatar from "../common/Avatar";
import AppText from "@/components/common/AppText";

interface WelcomeCardProps {
  adminName: string;
}

export default function WelcomeCard({ adminName }: WelcomeCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.row}>
          <AppText variant="bodySmall">Good Morning</AppText>

          <MaterialCommunityIcons
            name="weather-sunny"
            size={18}
            color="#F59E0B"
          />
        </View>

        <AppText variant="h1">{adminName}</AppText>

        <AppText variant="bodySmall" color="#6B7280">
          Administrator
        </AppText>
      </View>

      <Avatar name={adminName} size={52} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  left: {
    flex: 1,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
});
