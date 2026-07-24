import { ReactNode } from "react";
import { PressableProps, ViewStyle } from "react-native";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "text"
  | "danger";

export type ButtonSize = "small" | "medium" | "large";

export interface AppButtonProps extends PressableProps {
  title: string;

  variant?: ButtonVariant;

  size?: ButtonSize;

  loading?: boolean;

  disabled?: boolean;

  fullWidth?: boolean;

  leftIcon?: ReactNode;

  rightIcon?: ReactNode;

  style?: ViewStyle;
}
