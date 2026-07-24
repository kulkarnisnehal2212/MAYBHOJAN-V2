import React, { useRef, useState } from "react";
import {
  StyleSheet,
  TextInput,
  View,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from "react-native";

interface OTPInputProps {
  length?: number;
  onComplete?: (otp: string) => void;
}

export default function OTPInput({ length = 6, onComplete }: OTPInputProps) {
  const [otp, setOtp] = useState(Array(length).fill(""));

  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    // Keep only numbers
    const value = text.replace(/[^0-9]/g, "");

    // Handle paste (e.g. 123456)
    if (value.length > 1) {
      const values = value.slice(0, length).split("");
      const filled = [...Array(length)].map((_, i) => values[i] || "");
      setOtp(filled);

      const completeOtp = filled.join("");

      if (completeOtp.length === length) {
        onComplete?.(completeOtp);
      }

      const lastIndex = Math.min(values.length - 1, length - 1);
      inputs.current[lastIndex]?.focus();

      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }

    const completeOtp = newOtp.join("");

    if (completeOtp.length === length) {
      onComplete?.(completeOtp);
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (e.nativeEvent.key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            inputs.current[index] = ref;
          }}
          value={digit}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={length}
          style={styles.input}
          textAlign="center"
          autoFocus={index === 0}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 32,
  },

  input: {
    width: 50,
    height: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
});
