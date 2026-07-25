import { View, StyleSheet } from "react-native";
import { Avatar } from "react-native-paper";

import AppText from "@/components/common/AppText";

export default function AdminHeader() {
  return (
    <View style={styles.container}>
      <View>
        <AppText variant="caption">Good Morning 👋</AppText>

        <AppText variant="h2">Admin</AppText>

        <AppText variant="bodySmall">Marketplace Overview</AppText>
      </View>

      <Avatar.Text size={48} label="A" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: "#F8F7F4",
  },
});
