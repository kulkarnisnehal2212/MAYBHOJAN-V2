import { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View>
      <AppInput
        label="Email Address"
        value={email}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="name@example.com"
        onChangeText={setEmail}
      />

      <View style={{ marginTop: 20 }}>
        <AppInput
          label="Password"
          value={password}
          secureTextEntry
          placeholder="••••••••"
          onChangeText={setPassword}
        />
      </View>

      <Pressable
        style={{
          alignSelf: "flex-end",
          marginTop: 12,
        }}
      >
        <AppText variant="bodySmall" color="#FF6B35">
          Forgot Password?
        </AppText>
      </Pressable>

      <AppButton
        title="Log In"
        style={{
          marginTop: 28,
        }}
        onPress={() => router.replace("/(customer)")}
      />
    </View>
  );
}
