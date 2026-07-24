import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";

interface RoleCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}

export default function RoleCard({
  icon,
  title,
  description,
  selected,
  onPress,
}: RoleCardProps) {
  return (
    <Pressable
      style={[styles.card, selected && styles.selectedCard]}
      onPress={onPress}
    >
      <View style={styles.left}>
        <View style={[styles.iconContainer, selected && styles.selectedIcon]}>
          <Ionicons
            name={icon}
            size={26}
            color={selected ? "#fff" : "#FF6B35"}
          />
        </View>

        <View style={{ flex: 1 }}>
          <AppText variant="title">{title}</AppText>

          <AppText variant="bodySmall" style={styles.description}>
            {description}
          </AppText>
        </View>
      </View>

      {selected && (
        <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EFEFEF",
    marginBottom: 16,
    backgroundColor: "#fff",
  },

  selectedCard: {
    borderColor: "#FF6B35",
    backgroundColor: "#FFF7F2",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF2EB",
    marginRight: 16,
  },

  selectedIcon: {
    backgroundColor: "#FF6B35",
  },

  description: {
    marginTop: 4,
    color: "#6B7280",
  },
});
