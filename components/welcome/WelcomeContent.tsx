import Animated, { FadeInUp } from "react-native-reanimated";

import AppText from "@/components/common/AppText";
import theme from "@/theme";

const { colors } = theme;

export default function WelcomeContent() {
  return (
    <Animated.View
      entering={FadeInUp.delay(250)}
      style={{
        paddingHorizontal: 30,
        alignItems: "center",
        marginTop: 30,
      }}
    >
      <AppText
        variant="h1"
        align="center"
        style={{
          fontSize: 34,
          lineHeight: 42,
        }}
      >
        Homemade meals,
      </AppText>

      <AppText
        variant="h1"
        align="center"
        style={{
          fontSize: 34,
          lineHeight: 42,
          color: colors.primary,
        }}
      >
        made with love.
      </AppText>

      <AppText
        align="center"
        style={{
          marginTop: 18,
          color: colors.textSecondary,
          fontSize: 16,
          lineHeight: 24,
        }}
      >
        Fresh. Hygienic. Trusted.
      </AppText>
    </Animated.View>
  );
}
