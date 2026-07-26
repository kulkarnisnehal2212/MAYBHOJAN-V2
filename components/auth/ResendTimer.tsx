import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";

import AppText from "@/components/common/AppText";

const INITIAL_TIME = 30;

interface Props {
  onResend?: () => void;
}

export default function ResendTimer({ onResend }: Props) {
  const [seconds, setSeconds] = useState(INITIAL_TIME);

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const handleResend = () => {
    if (onResend) {
      onResend();
    }
    setSeconds(INITIAL_TIME);
  };

  return (
    <View
      style={{
        alignItems: "center",
        marginTop: 28,
      }}
    >
      <AppText variant="bodySmall" color="#6B7280">
        Didn't receive the code?
      </AppText>

      {seconds > 0 ? (
        <AppText
          variant="bodySmall"
          style={{
            marginTop: 8,
            fontWeight: "600",
            color: "#9CA3AF",
          }}
        >
          Resend in {seconds}s
        </AppText>
      ) : (
        <Pressable onPress={handleResend}>
          <AppText
            variant="bodySmall"
            style={{
              marginTop: 8,
              fontWeight: "700",
              color: "#FF6B35",
            }}
          >
            Resend Code
          </AppText>
        </Pressable>
      )}
    </View>
  );
}
