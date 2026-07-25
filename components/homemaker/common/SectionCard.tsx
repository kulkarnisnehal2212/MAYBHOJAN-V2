// components/homemaker/common/SectionCard.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

interface Props {
  title: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  children: ReactNode;
}

export default function SectionCard({ title, subtitle, icon, children }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {icon && (
          <View style={styles.iconWrap}>
            <Ionicons name={icon} size={18} color="#F28C28" />
          </View>
        )}
        <View style={styles.headerText}>
          <AppText variant="title" weight="bold" color="#1C0A00">
            {title}
          </AppText>
          {subtitle && (
            <AppText variant="caption" color="#9C8070" style={{ marginTop: 2 }}>
              {subtitle}
            </AppText>
          )}
        </View>
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F0E6DC",
    marginBottom: 16,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#FFF3E8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  content: {
    gap: 14,
  },
});
