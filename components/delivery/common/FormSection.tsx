import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface FormSectionProps {
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  children: ReactNode;
}

export default function FormSection({
  title,
  subtitle,
  icon,
  children,
}: FormSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color="#C56A18" />
        </View>

        <View style={{ flex: 1 }}>
          <AppText variant="title" weight="bold">
            {title}
          </AppText>

          {subtitle ? (
            <AppText
              variant="bodySmall"
              color="#7A7A7A"
              style={{ marginTop: 2 }}
            >
              {subtitle}
            </AppText>
          ) : null}
        </View>
      </View>

      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#EFE5DB",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFF3E7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    gap: 16,
  },
});
