// components/homemaker/common/StepIndicator.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

interface Props {
  currentStep: number;
}

const STEPS = ["Business Info", "Bank Details"];

export default function StepIndicator({ currentStep }: Props) {
  return (
    <View style={styles.container}>
      {STEPS.map((label, index) => {
        const num = index + 1;
        const completed = num < currentStep;
        const active = num === currentStep;

        return (
          <View key={label} style={styles.item}>
            {/* Circle + connector */}
            <View style={styles.row}>
              <View
                style={[
                  styles.circle,
                  active && styles.circleActive,
                  completed && styles.circleCompleted,
                ]}
              >
                {completed ? (
                  <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                ) : (
                  <AppText
                    variant="caption"
                    weight="bold"
                    color={active ? "#FFFFFF" : "#B0A090"}
                  >
                    {num}
                  </AppText>
                )}
              </View>

              {index < STEPS.length - 1 && (
                <View style={[styles.line, completed && styles.lineActive]} />
              )}
            </View>

            <AppText
              variant="caption"
              weight={active ? "bold" : "regular"}
              color={active ? "#B35A00" : completed ? "#B35A00" : "#B0A090"}
              style={styles.label}
            >
              {label}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 28,
  },
  item: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#EDE0D4",
    justifyContent: "center",
    alignItems: "center",
  },
  circleActive: {
    backgroundColor: "#F28C28",
    shadowColor: "#F28C28",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  circleCompleted: {
    backgroundColor: "#B35A00",
  },
  line: {
    flex: 1,
    height: 2,
    marginHorizontal: 8,
    backgroundColor: "#EDE0D4",
    borderRadius: 2,
  },
  lineActive: {
    backgroundColor: "#B35A00",
  },
  label: {
    marginTop: 6,
  },
});
