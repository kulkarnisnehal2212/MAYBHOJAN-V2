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
        marginTop: 30,
      }}
    >
      <AppButton
        title="Get Started"
        onPress={() => router.push("/(auth)/login")}
      />

      <View
        style={{
          marginTop: 28,
          alignItems: "center",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#F8FAF8",
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: 30,
            borderWidth: 1,
            borderColor: "#E5F3E8",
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
              fontSize: 14,
            }}
          >
            Verified Home Chefs
          </AppText>
        </View>

        <AppText
          align="center"
          style={{
            marginTop: 14,
            color: colors.textSecondary,
            fontSize: 13,
            lineHeight: 20,
            paddingHorizontal: 16,
          }}
        >
          Join thousands of food lovers enjoying fresh, hygienic and authentic
          homemade meals every day.
        </AppText>
      </View>
    </Animated.View>
  );
}
