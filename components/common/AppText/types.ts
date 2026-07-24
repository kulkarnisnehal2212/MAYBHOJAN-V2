import { TextProps, TextStyle } from "react-native";

export type TextVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "title"
  | "bodyLarge"
  | "body"
  | "bodySmall"
  | "caption"
  | "label"
  | "button";

export type FontWeight = "regular" | "medium" | "semiBold" | "bold";

export interface AppTextProps extends TextProps {
  variant?: TextVariant;

  color?: string;

  weight?: FontWeight;

  align?: TextStyle["textAlign"];

  children: React.ReactNode;
}
