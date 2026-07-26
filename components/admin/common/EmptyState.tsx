// components/admin/common/EmptyState.tsx

import AppText from "@/components/common/AppText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

interface Props {
  title: string;
  subtitle: string;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export default function EmptyState({
  title,
  subtitle,
  icon = "inbox-outline",
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons name={icon} size={44} color="#D1C4B8" />
      </View>
      <AppText variant="title" weight="bold" color="#9C8070" style={styles.title}>
        {title}
      </AppText>
      <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.subtitle}>
        {subtitle}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 56,
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: "#FAF6F2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#F0EBE3",
  },
  title: { marginBottom: 8 },
  subtitle: { lineHeight: 22 },
});
