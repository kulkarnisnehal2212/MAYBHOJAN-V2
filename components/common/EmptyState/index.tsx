import React from "react";
import { View } from "react-native";

import AppButton from "../AppButton";
import AppText from "../AppText";

import styles from "./styles";
import { EmptyStateProps } from "./types";

const EmptyState = ({
  title,
  description,
  icon,
  buttonText,
  onPress,
}: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}

      <AppText variant="h3" style={styles.title}>
        {title}
      </AppText>

      {!!description && (
        <AppText variant="body" style={styles.description}>
          {description}
        </AppText>
      )}

      {buttonText && onPress && (
        <View style={styles.button}>
          <AppButton title={buttonText} onPress={onPress} />
        </View>
      )}
    </View>
  );
};

export default EmptyState;
