import { StyleSheet, View } from "react-native";

interface Props {
  currentStep: number;
  totalSteps?: number;
}

export default function DeliveryStepper({
  currentStep,
  totalSteps = 2,
}: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const active = index < currentStep;

        return (
          <View
            key={index}
            style={[styles.step, active && styles.activeStep]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 28,
  },

  step: {
    flex: 1,
    height: 6,
    borderRadius: 99,
    backgroundColor: "#E5E7EB",
  },

  activeStep: {
    backgroundColor: "#F28C28",
  },
});
