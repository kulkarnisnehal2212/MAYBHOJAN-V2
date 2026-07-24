import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

import Screen from "@/components/common/Screen";

import { AuthFooter, LoginForm, LoginHeader } from "@/components/auth";

export default function LoginScreen() {
  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingHorizontal: 24,
            paddingVertical: 24,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 24,
              padding: 24,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 6 },
              elevation: 3,
            }}
          >
            <LoginHeader />

            <LoginForm />

            <AuthFooter />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
