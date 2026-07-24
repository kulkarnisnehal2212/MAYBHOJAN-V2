import React from "react";
import { View } from "react-native";

import { DividerProps } from "./types";
import styles from "./styles";

const Divider = ({
  orientation = "horizontal",
  thickness = 1,
  color = "#E5E7EB",
  marginVertical = 16,
  marginHorizontal = 0,
  style,
}: DividerProps) => {
  const isHorizontal = orientation === "horizontal";

  return (
    <View
      style={[
        isHorizontal ? styles.horizontal : styles.vertical,
        {
          height: isHorizontal ? thickness : "100%",
          width: isHorizontal ? "100%" : thickness,
          backgroundColor: color,
          marginVertical: isHorizontal ? marginVertical : 0,
          marginHorizontal: isHorizontal ? 0 : marginHorizontal,
        },
        style,
      ]}
    />
  );
};

export default Divider;
