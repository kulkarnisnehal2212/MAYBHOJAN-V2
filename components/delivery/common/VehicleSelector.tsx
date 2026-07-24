import { StyleSheet, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

const VEHICLES = [
  {
    label: "Bike",
    icon: "bicycle",
  },
  {
    label: "Scooter",
    icon: "car-sport",
  },
  {
    label: "Bicycle",
    icon: "walk",
  },
] as const;

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function VehicleSelector({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {VEHICLES.map((item) => {
        const selected = value === item.label;

        return (
          <Pressable
            key={item.label}
            style={[styles.card, selected && styles.selected]}
            onPress={() => onChange(item.label)}
          >
            <Ionicons
              name={item.icon}
              size={26}
              color={selected ? "#C56A18" : "#888"}
            />

            <AppText
              variant="bodySmall"
              weight={selected ? "bold" : "medium"}
              style={{ marginTop: 8 }}
            >
              {item.label}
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
    justifyContent: "space-between",
  },

  card: {
    width: "31%",
    height: 100,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E7E7E7",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  selected: {
    borderColor: "#F28C28",
    backgroundColor: "#FFF5EB",
  },
});
