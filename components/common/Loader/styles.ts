import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  center: {
    justifyContent: "center",
    alignItems: "center",
  },

  fullScreen: {
    flex: 1,
  },

  overlay: {
    position: "absolute",

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    backgroundColor: "rgba(255,255,255,0.75)",

    justifyContent: "center",
    alignItems: "center",

    zIndex: 999,
  },

  message: {
    marginTop: 12,
  },
});

export default styles;
