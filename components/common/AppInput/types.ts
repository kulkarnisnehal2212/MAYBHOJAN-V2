import { ReactNode } from "react";
import { StyleProp, TextInputProps, TextStyle } from "react-native";

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  style?: StyleProp<TextStyle>;
}
