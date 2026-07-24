import { useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import Screen from "@/components/common/Screen";
import RoleList from "@/components/auth/RoleList";

export default function RoleSelectionScreen() {
  const [role, setRole] = useState("");

  return (
    <Screen>
      <View
        style={{
          flex: 1,
          justifyContent: "space-between",
        }}
      >
        <View>
          <AppText
            variant="h1"
            style={{
              marginBottom: 8,
            }}
          >
            Choose Your Role
          </AppText>

          <AppText
            variant="body"
            color="#6B7280"
            style={{
              marginBottom: 30,
            }}
          >
            Select how you'd like to use MayBhojan.
          </AppText>

          <RoleList onRoleSelect={setRole} />
        </View>

        <AppButton
          title="Continue"
          disabled={!role}
          onPress={() =>
            router.push({
              pathname: "/(auth)/register",
              params: { role },
            })
          }
        />
      </View>
    </Screen>
  );
}
