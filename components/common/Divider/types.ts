import { ViewStyle } from "react-native";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  thickness?: number;
  color?: string;
  marginVertical?: number;
  marginHorizontal?: number;
  style?: ViewStyle;
}
