import { forwardRef, ForwardedRef } from "react";
import { TextInput, View } from "react-native";

import AppText from "../AppText";

import styles from "./styles";
import { AppInputProps } from "./types";

const AppInput = forwardRef<TextInput, AppInputProps>(
  ({ label, error, style, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <View style={styles.container}>
        {label && (
          <AppText variant="label" style={styles.label}>
            {label}
          </AppText>
        )}

        <View style={styles.inputWrapper}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

          <TextInput
            ref={ref}
            style={[
              styles.input,
              !!leftIcon && styles.inputWithLeftIcon,
              !!rightIcon && styles.inputWithRightIcon,
              style,
            ]}
            placeholderTextColor="#9CA3AF"
            {...props}
          />

          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>

        {!!error && <AppText style={styles.error}>{error}</AppText>}
      </View>
    );
  },
);

AppInput.displayName = "AppInput";

export default AppInput;
