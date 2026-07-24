import { StyleSheet } from "react-native";

import theme from "../../../theme";

const { typography, colors } = theme;

export default StyleSheet.create({
  display: {
    fontSize: typography.display,
    fontWeight: typography.bold,
  },

  h1: {
    fontSize: typography.heading1,
    fontWeight: typography.bold,
  },

  h2: {
    fontSize: typography.heading2,
    fontWeight: typography.bold,
  },

  h3: {
    fontSize: typography.heading3,
    fontWeight: typography.semiBold,
  },

  h4: {
    fontSize: typography.heading4,
    fontWeight: typography.semiBold,
  },

  title: {
    fontSize: typography.title,
    fontWeight: typography.semiBold,
  },

  bodyLarge: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.regular,
  },

  body: {
    fontSize: typography.body,
    fontWeight: typography.regular,
  },

  bodySmall: {
    fontSize: typography.bodySmall,
    fontWeight: typography.regular,
  },

  caption: {
    fontSize: typography.caption,
    fontWeight: typography.regular,
  },

  label: {
    fontSize: typography.label,
    fontWeight: typography.medium,
  },

  button: {
    fontSize: typography.button,
    fontWeight: typography.semiBold,
  },

  default: {
    color: colors.text,
  },
});
