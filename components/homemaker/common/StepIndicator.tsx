import { StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";

interface Props {
  currentStep: number;
}

const steps = ["Business Info", "Bank Details"];

export default function StepIndicator({ currentStep }: Props) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const stepNumber = index + 1;

        const active = stepNumber === currentStep;

        const completed = stepNumber < currentStep;

        return (
          <View key={step} style={styles.stepWrapper}>
            <View style={styles.row}>
              <View
                style={[
                  styles.circle,
                  completed && styles.completedCircle,
                  active && styles.activeCircle,
                ]}
              >
                <AppText
                  variant="caption"
                  weight="bold"
                  color={active || completed ? "#FFFFFF" : "#9CA3AF"}
                >
                  {stepNumber}
                </AppText>
              </View>

              {index !== steps.length - 1 && (
                <View style={[styles.line, completed && styles.activeLine]} />
              )}
            </View>

            <AppText
              variant="caption"
              style={[styles.label, active && styles.activeLabel]}
            >
              {step}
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
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 30,
  },

  stepWrapper: {
    flex: 1,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  circle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#F4E7DA",
    justifyContent: "center",
    alignItems: "center",
  },

  activeCircle: {
    backgroundColor: "#B35A00",
  },

  completedCircle: {
    backgroundColor: "#B35A00",
  },

  line: {
    flex: 1,
    height: 1.5,
    marginHorizontal: 10,
    backgroundColor: "#E7D4C3",
  },

  activeLine: {
    backgroundColor: "#B35A00",
  },

  label: {
    marginTop: 8,
    color: "#9CA3AF",
  },

  activeLabel: {
    color: "#7C3A00",
  },
});
