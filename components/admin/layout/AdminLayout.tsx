// components/admin/layout/AdminLayout.tsx
// Wrapper used by screens that should show the bottom bar.
// Deep screens (like application detail) use SafeAreaView directly.

import { ReactNode } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AdminBottomBar from "./AdminBottomBar";

interface Props {
  children: ReactNode;
  /** Pass false to hide the bottom bar (e.g. on detail screens) */
  showBottomBar?: boolean;
  noPadding?: boolean;
}

export default function AdminLayout({
  children,
  showBottomBar = true,
  noPadding = false,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          noPadding && styles.noPadding,
        ]}
      >
        {children}
      </ScrollView>

      {showBottomBar && <AdminBottomBar />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7F4",
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  noPadding: {
    padding: 0,
  },
});
