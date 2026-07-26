import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface Props {
  title: string;
  description: string;
}

export default function InfoCard({ description }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="information-circle-outline" size={18} color="#D46E11" />

      <AppText variant="bodySmall" color="#8A4C10" style={styles.text}>
        {description}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFF3E8",
    borderRadius: 14,
    padding: 14,
    marginTop: 22,
    marginBottom: 20,
  },

  text: {
    flex: 1,
    marginLeft: 10,
    lineHeight: 20,
  },
});
