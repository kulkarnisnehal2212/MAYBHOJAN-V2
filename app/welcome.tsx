import { View } from "react-native";

import Screen from "@/components/common/Screen";

import {
  WelcomeActions,
  WelcomeBackground,
  WelcomeContent,
  WelcomeHero,
} from "@/components/welcome";

export default function WelcomeScreen() {
  return (
    <Screen padding={false}>
      <WelcomeBackground />

      <View
        style={{
          flex: 1,
          paddingTop: 24,
          justifyContent: "space-between",
        }}
      >
        <WelcomeHero />

        <View
          style={{
            flex: 1,
            justifyContent: "space-between",
            paddingBottom: 40,
          }}
        >
          <WelcomeContent />
          <WelcomeActions />
        </View>
      </View>
    </Screen>
  );
}
