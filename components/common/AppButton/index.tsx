import React from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

import AppText from "../AppText";

import styles from "./styles";

import { getButtonSize, getButtonStyle } from "./helper";

import { AppButtonProps } from "./types";

const AppButton = ({
  title,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  fullWidth = true,
  leftIcon,
  rightIcon,
  style,
  ...props
}: AppButtonProps) => {
  const variantStyle = getButtonStyle(variant);

  const sizeStyle = getButtonSize(size);

  return (
    <Pressable
      disabled={disabled || loading}
      {...props}
      style={({ pressed }) => [
        styles.button,

        sizeStyle,

        {
          backgroundColor: variantStyle.backgroundColor,

          borderColor: variantStyle.borderColor,

          opacity: pressed ? 0.9 : 1,
        },

        fullWidth && styles.fullWidth,

        disabled && styles.disabled,

        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.textColor} />
      ) : (
        <>
          {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

          <AppText variant="button" color={variantStyle.textColor}>
            {title}
          </AppText>

          {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
        </>
      )}
    </Pressable>
  );
};

export default AppButton;
