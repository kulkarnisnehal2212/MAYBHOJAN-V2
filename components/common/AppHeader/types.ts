import { TextInputProps } from "react-native";

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  secure?: boolean;
}
