import { StyleSheet } from "react-native";

import theme from "../../../theme";

const { radius } = theme;

export default StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: radius.round,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  fullWidth: {
    width: "100%",
  },

  disabled: {
    opacity: 0.6,
  },

  icon: {
    marginHorizontal: 6,
  },
});
