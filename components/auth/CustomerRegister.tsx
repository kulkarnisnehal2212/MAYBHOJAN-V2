import { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

export default function CustomerRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);

  return (
    <View>
      <AppText variant="h1" align="center">
        Create Account
      </AppText>

      <AppText
        variant="body"
        align="center"
        color="#6B7280"
        style={{
          marginTop: 8,
          marginBottom: 30,
        }}
      >
        Join our community of home-food lovers.
      </AppText>

      <AppInput
        label="Full Name"
        placeholder="Asha Sharma"
        value={name}
        onChangeText={setName}
      />

      <AppInput
        label="Email"
        placeholder="asha@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <AppInput
        label="Mobile Number"
        placeholder="+91 98765 43210"
        keyboardType="phone-pad"
        value={mobile}
        onChangeText={setMobile}
      />

      <AppInput
        label="Create Password"
        placeholder="••••••••"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable
        onPress={() => setAccepted(!accepted)}
        style={{
          flexDirection: "row",
          marginTop: 12,
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 20,
            height: 20,
            borderWidth: 1,
            borderRadius: 4,
            borderColor: "#FF6B35",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: accepted ? "#FF6B35" : "#FFF",
          }}
        >
          {accepted && (
            <AppText color="#FFF" style={{ fontSize: 12 }}>
              ✓
            </AppText>
          )}
        </View>

        <AppText
          variant="bodySmall"
          style={{
            marginLeft: 10,
            flex: 1,
          }}
        >
          I agree to the Terms & Privacy Policy
        </AppText>
      </Pressable>

      <AppButton
        title="Create Account"
        disabled={!accepted}
        style={{
          marginTop: 30,
        }}
        onPress={() => router.push("/(auth)/verify-email")}
      />
    </View>
  );
}
