import theme from "../../../theme";
import { ButtonSize, ButtonVariant } from "./types";

const { colors, spacing } = theme;

export const getButtonStyle = (variant: ButtonVariant) => {
  switch (variant) {
    case "secondary":
      return {
        backgroundColor: colors.secondary,
        borderColor: colors.secondary,
        textColor: colors.white,
      };

    case "outline":
      return {
        backgroundColor: colors.white,
        borderColor: colors.primary,
        textColor: colors.primary,
      };

    case "text":
      return {
        backgroundColor: "transparent",
        borderColor: "transparent",
        textColor: colors.primary,
      };

    case "danger":
      return {
        backgroundColor: colors.error,
        borderColor: colors.error,
        textColor: colors.white,
      };

    default:
      return {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        textColor: colors.white,
      };
  }
};

export const getButtonSize = (size: ButtonSize) => {
  switch (size) {
    case "small":
      return {
        height: 42,
        paddingHorizontal: spacing.lg,
      };

    case "large":
      return {
        height: 58,
        paddingHorizontal: spacing.xxxl,
      };

    default:
      return {
        height: 50,
        paddingHorizontal: spacing.xxl,
      };
  }
};
