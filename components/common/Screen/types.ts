import { ReactNode } from "react";
import { ViewStyle } from "react-native";

export interface ScreenProps {
  children: ReactNode;

  scrollable?: boolean;

  safeArea?: boolean;

  padding?: boolean;

  backgroundColor?: string;

  style?: ViewStyle;

  keyboardAware?: boolean;
}
