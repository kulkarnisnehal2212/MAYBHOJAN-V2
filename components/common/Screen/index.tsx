import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "./styles";
import { ScreenProps } from "./types";

const Screen = ({
  children,
  scrollable = false,
  safeArea = true,
  padding = true,
  keyboardAware = false,
  backgroundColor = "#FFFFFF",
  style,
}: ScreenProps) => {
  const Container = safeArea ? SafeAreaView : View;

  const content = scrollable ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        padding && styles.content,
        !padding && { flexGrow: 1 },
      ]}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.container, padding && styles.content]}>
      {children}
    </View>
  );

  const screen = (
    <Container style={[styles.container, { backgroundColor }, style]}>
      {content}
    </Container>
  );

  if (!keyboardAware) return screen;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {screen}
    </KeyboardAvoidingView>
  );
};

export default Screen;
