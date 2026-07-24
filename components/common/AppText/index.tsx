import React from "react";
import { Text } from "react-native";

import styles from "./styles";
import { fontWeights } from "./helpers";
import { AppTextProps } from "./types";

const AppText = ({
  variant = "body",
  color,
  weight,
  align,
  style,
  children,
  ...props
}: AppTextProps) => {
  return (
    <Text
      {...props}
      style={[
        styles.default,
        styles[variant],
        color && { color },
        align && { textAlign: align },
        weight && {
          fontWeight: fontWeights[weight],
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default AppText;
