import { LinearGradient } from "expo-linear-gradient";

export default function WelcomeBackground() {
  return (
    <LinearGradient
      colors={["#FFFFFF", "#FFF8F3"]}
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
      }}
    />
  );
}
