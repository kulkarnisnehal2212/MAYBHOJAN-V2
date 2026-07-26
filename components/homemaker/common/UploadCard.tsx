import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface Props {
  title: string;
  subtitle?: string;
  onPress: () => void;
}

export default function UploadCard({
  title,
  subtitle = "PNG, JPG up to 5 MB",
  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <AppText variant="label" weight="bold" style={styles.label}>
        Copy of License Certificate
      </AppText>

      <Pressable style={styles.uploadBox} onPress={onPress}>
        <Ionicons name="document-outline" size={42} color="#C96D1A" />

        <AppText variant="button" color="#C96D1A" style={styles.title}>
          {title}
        </AppText>

        <AppText variant="caption" color="#8D8D8D">
          {subtitle}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },

  label: {
    marginBottom: 10,
  },

  uploadBox: {
    height: 150,
    borderRadius: 18,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#E7C4A0",
    backgroundColor: "#FFFDFC",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  title: {
    marginTop: 14,
    marginBottom: 4,
  },
});
