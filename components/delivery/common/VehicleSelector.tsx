// components/delivery/common/VehicleSelector.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

const VEHICLES = [
  { label: "Bike",    icon: "bicycle"    },
  { label: "Scooter", icon: "car-sport"  },
  { label: "Bicycle", icon: "walk"       },
] as const;

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function VehicleSelector({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {VEHICLES.map((v) => {
        const selected = value === v.label;
        return (
          <Pressable
            key={v.label}
            style={[styles.card, selected && styles.cardSelected]}
            onPress={() => onChange(v.label)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
          >
            <View style={[styles.iconWrap, selected && styles.iconWrapSelected]}>
              <Ionicons
                name={v.icon}
                size={24}
                color={selected ? "#FFFFFF" : "#9C8070"}
              />
            </View>
            <AppText
              variant="bodySmall"
              weight={selected ? "bold" : "regular"}
              color={selected ? "#B35A00" : "#6B7280"}
              style={{ marginTop: 8 }}
            >
              {v.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 10,
  },
  card: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#EDE0D4",
    backgroundColor: "#FAFAFA",
    alignItems: "center",
  },
  cardSelected: {
    borderColor: "#F28C28",
    backgroundColor: "#FFF5EB",
    shadowColor: "#F28C28",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#F3EDE8",
    justifyContent: "center",
    alignItems: "center",
  },
  iconWrapSelected: {
    backgroundColor: "#F28C28",
  },
});
