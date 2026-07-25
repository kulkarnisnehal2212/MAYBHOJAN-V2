// components/homemaker/common/InfoCard.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

interface Props {
  title: string;
  description: string;
}

export default function InfoCard({ title, description }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name="information-circle" size={20} color="#F28C28" />
      </View>
      <View style={styles.text}>
        <AppText variant="label" weight="bold" color="#7C3A00" style={{ marginBottom: 3 }}>
          {title}
        </AppText>
        <AppText variant="bodySmall" color="#8A5C30" style={{ lineHeight: 20 }}>
          {description}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#FFF5E8",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FFD9AC",
    marginTop: 4,
    marginBottom: 16,
    alignItems: "flex-start",
  },
  iconWrap: {
    marginRight: 12,
    marginTop: 1,
  },
  text: {
    flex: 1,
  },
});
