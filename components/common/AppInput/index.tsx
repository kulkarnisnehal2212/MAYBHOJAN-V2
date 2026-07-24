import { forwardRef } from "react";
import { TextInput, View } from "react-native";

import AppText from "../AppText";

import styles from "./styles";
import { AppInputProps } from "./types";

const AppInput = forwardRef<TextInput, AppInputProps>(
  ({ label, error, style, ...props }, ref) => {
    return (
      <View style={styles.container}>
        {label && (
          <AppText variant="label" style={styles.label}>
            {label}
          </AppText>
        )}

        <TextInput
          ref={ref}
          style={[styles.input, style]}
          placeholderTextColor="#9CA3AF"
          {...props}
        />

        {!!error && <AppText style={styles.error}>{error}</AppText>}
      </View>
    );
  },
);

AppInput.displayName = "AppInput";

export default AppInput;
