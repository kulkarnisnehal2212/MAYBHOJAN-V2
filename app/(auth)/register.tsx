import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

import Screen from "@/components/common/Screen";

import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterScreen() {
  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: 24,
            flexGrow: 1,
            justifyContent: "center",
          }}
        >
          <RegisterForm />
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
