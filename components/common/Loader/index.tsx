import React from "react";
import { ActivityIndicator, View } from "react-native";

import AppText from "../AppText";

import styles from "./styles";
import { LoaderProps } from "./types";

const Loader = ({
  visible = true,
  fullScreen = false,
  overlay = false,
  size = "large",
  color = "#FF6B35",
  message,
}: LoaderProps) => {
  if (!visible) return null;

  const content = (
    <>
      <ActivityIndicator size={size} color={color} />

      {!!message && (
        <AppText variant="bodySmall" style={styles.message}>
          {message}
        </AppText>
      )}
    </>
  );

  if (overlay) {
    return <View style={styles.overlay}>{content}</View>;
  }

  if (fullScreen) {
    return <View style={[styles.center, styles.fullScreen]}>{content}</View>;
  }

  return <View style={styles.center}>{content}</View>;
};

export default Loader;
