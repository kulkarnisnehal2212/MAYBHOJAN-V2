import { Pressable, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface DocumentCardProps {
  title: string;
  subtitle?: string;
  verified: boolean;
  onPress: () => void;
}

export default function DocumentCard({
  title,
  subtitle,
  verified,
  onPress,
}: DocumentCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.icon}>
        <MaterialCommunityIcons
          name="file-document-outline"
          size={24}
          color="#F28C28"
        />
      </View>

      <View style={styles.content}>
        <AppText variant="label">{title}</AppText>

        {subtitle && <AppText variant="bodySmall">{subtitle}</AppText>}
      </View>

      <View style={styles.right}>
        <MaterialCommunityIcons
          name={verified ? "check-circle" : "clock-outline"}
          size={22}
          color={verified ? "#22C55E" : "#F59E0B"}
        />

        <MaterialCommunityIcons
          name="chevron-right"
          size={22}
          color="#CBD5E1"
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEF2F7",
  },

  icon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#FFF7ED",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: 16,
  },

  right: {
    alignItems: "center",
    gap: 8,
  },
});
