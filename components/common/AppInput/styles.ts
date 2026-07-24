import { StyleSheet } from "react-native";

import theme from "@/theme";

const { colors } = theme;

export default StyleSheet.create({
  container: {
    marginBottom: 18,
  },

  label: {
    marginBottom: 8,
  },

  input: {
    height: 56,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    color: colors.text,
  },

  error: {
    marginTop: 6,
    color: "#EF4444",
    fontSize: 13,
  },
});
