// components/delivery/layout/DeliveryHeader.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

interface Props {
  title: string;
}

export default function DeliveryHeader({ title }: Props) {
  return (
    <View style={styles.container}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color="#7C3A00" />
      </Pressable>
      <AppText variant="label" weight="bold" color="#F28C28" style={styles.brand}>
        MAYBHOJAN
      </AppText>
      <View style={styles.placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFF0E4",
    justifyContent: "center",
    alignItems: "center",
  },
  brand: {
    letterSpacing: 1.5,
  },
  placeholder: {
    width: 38,
  },
});
