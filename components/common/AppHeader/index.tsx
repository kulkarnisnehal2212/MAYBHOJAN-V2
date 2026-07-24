import React, { useState } from "react";
import { View, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "../AppText";

import styles from "./styles";
import { AppInputProps } from "./types";

const AppInput = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  secure = false,
  ...props
}: AppInputProps) => {
  const [hidePassword, setHidePassword] = useState(secure);

  return (
    <View style={styles.container}>
      {!!label && (
        <AppText variant="label" style={styles.label}>
          {label}
        </AppText>
      )}

      <View style={styles.inputContainer}>
        {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

        <TextInput
          style={styles.input}
          secureTextEntry={hidePassword}
          placeholderTextColor="#9CA3AF"
          {...props}
        />

        {secure ? (
          <Pressable onPress={() => setHidePassword(!hidePassword)}>
            <Ionicons
              name={hidePassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#6B7280"
            />
          </Pressable>
        ) : (
          rightIcon
        )}
      </View>

      {!!helperText && !error && (
        <AppText style={styles.helper}>{helperText}</AppText>
      )}

      {!!error && <AppText style={styles.error}>{error}</AppText>}
    </View>
  );
};

export default AppInput;
