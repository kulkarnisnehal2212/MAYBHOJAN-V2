import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  ZoomIn,
} from "react-native-reanimated";

import AppText from "@/components/common/AppText";
import Screen from "@/components/common/Screen";
import theme from "@/theme";

const { colors } = theme;

const messages = [
  "Picking the freshest ingredients...",
  "Connecting home chefs...",
  "Preparing your kitchen...",
  "Almost ready to serve...",
];

export default function SplashScreen() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 700);

    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <Screen padding={false}>
      <LinearGradient
        colors={["#F7FFFB", "#FFFFFF", "#FFF7F2"]}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={{
          flex: 1,
        }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 30,
          }}
        >
          {/* Logo */}
          <Animated.View entering={ZoomIn.duration(700)}>
            <View
              style={{
                width: 78,
                height: 78,
                borderRadius: 18,
                backgroundColor: colors.primary,
                justifyContent: "center",
                alignItems: "center",
                shadowColor: "#000",
                shadowOpacity: 0.18,
                shadowRadius: 10,
                shadowOffset: {
                  width: 0,
                  height: 5,
                },
                elevation: 8,
              }}
            >
              <AppText
                style={{
                  fontSize: 34,
                }}
                color={colors.white}
              >
                🍴
              </AppText>
            </View>
          </Animated.View>

          {/* Titles */}
          <Animated.View
            entering={FadeInUp.delay(950)}
            style={{
              alignItems: "center",
              marginTop: 24,
            }}
          >
            <AppText
              variant="h1"
              style={{
                fontSize: 36,
                fontWeight: "800",
                color: "#9F3200",
              }}
            >
              MayBhojan
            </AppText>

            <AppText
              style={{
                fontSize: 24,
                fontWeight: "700",
                marginTop: 4,
                color: "#9F3200",
              }}
            >
              मायभोजन
            </AppText>

            <AppText
              style={{
                fontSize: 16,
                marginTop: 22,
                color: "#555",
              }}
            >
              मायेचा घास
            </AppText>
          </Animated.View>

          {/* Loader */}
          <Animated.View
            entering={FadeInDown.delay(600)}
            style={{
              alignItems: "center",
              marginTop: 24,
            }}
          >
            <ActivityIndicator size="large" color={colors.primary} />

            <AppText
              style={{
                marginTop: 18,
                fontSize: 14,
                color: "#999",
                fontWeight: "500",
              }}
            >
              {messages[messageIndex]}
            </AppText>
          </Animated.View>
        </View>
      </LinearGradient>
    </Screen>
  );
}
