import { Image, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function WelcomeHero() {
  return (
    <Animated.View
      entering={FadeInDown.duration(700)}
      style={{
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{
          borderRadius: 28,
          overflow: "hidden",
          elevation: 8,
          backgroundColor: "#fff",
        }}
      >
        <Image
          source={require("@/assets/images/onboarding-food.jpg")}
          resizeMode="cover"
          style={{
            width: "100%",
            height: 260,
          }}
        />
      </View>
    </Animated.View>
  );
}
