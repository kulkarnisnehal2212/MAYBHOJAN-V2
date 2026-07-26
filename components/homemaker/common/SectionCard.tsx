import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import AppText from "@/components/common/AppText";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function SectionCard({
  title,
  subtitle,
  children,
}: SectionCardProps) {
  return (
    <View style={styles.container}>
      <AppText variant="title" weight="bold" style={styles.title}>
        {title}
      </AppText>

      {subtitle && (
        <AppText variant="bodySmall" color="#7A6E64" style={styles.subtitle}>
          {subtitle}
        </AppText>
      )}

      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF7F1",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "#F1E2D3",
    marginBottom: 18,
    width: "100%",
  },

  title: {
    marginBottom: 4,
  },

  subtitle: {
    marginBottom: 18,
    lineHeight: 20,
  },

  content: {
    gap: 16,
  },
});
