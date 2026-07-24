import { router } from "expo-router";
import { View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import theme from "@/theme";

const { colors } = theme;

export default function WelcomeActions() {
  return (
    <Animated.View
      entering={FadeInUp.delay(450)}
      style={{
        paddingHorizontal: 30,
        marginTop: 20,
      }}
    >
      <AppButton
        title="Get Started"
        onPress={() => router.push("/(auth)/login")}
      />

      <AppText
        align="center"
        style={{
          marginTop: 18,
          color: colors.textSecondary,
        }}
      >
        Already have an account?
      </AppText>

      <AppButton
        title="Sign In"
        variant="text"
        onPress={() => router.push("/(auth)/login")}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 30,
        }}
      >
        <MaterialCommunityIcons
          name="shield-check-outline"
          size={18}
          color="#2E7D32"
        />

        <AppText
          style={{
            marginLeft: 8,
            color: colors.textSecondary,
          }}
        >
          Verified Home Chefs
        </AppText>
      </View>
    </Animated.View>
  );
}
