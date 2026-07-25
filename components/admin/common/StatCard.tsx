import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface Props {
  title: string;
  value: string | number;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  iconColor: string;
}

export default function StatCard({ title, value, icon, iconColor }: Props) {
  return (
    <View style={styles.card}>
      <View
        style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}
      >
        <MaterialCommunityIcons name={icon} size={22} color={iconColor} />
      </View>

      <AppText variant="h3" style={styles.value}>
        {value}
      </AppText>

      <AppText variant="caption">{title}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  value: {
    marginTop: 14,
  },
});
