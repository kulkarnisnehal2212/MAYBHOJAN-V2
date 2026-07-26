// components/admin/common/SectionTitle.tsx

import AppText from "@/components/common/AppText";
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";

interface SectionTitleProps {
  title: string;
  actionText?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function SectionTitle({
  title,
  actionText,
  onPress,
  style,
}: SectionTitleProps) {
  return (
    <View style={[styles.container, style]}>
      <AppText variant="title">{title}</AppText>
      {actionText && (
        <Pressable onPress={onPress}>
          <AppText variant="bodySmall" color="#F28C28">
            {actionText}
          </AppText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
