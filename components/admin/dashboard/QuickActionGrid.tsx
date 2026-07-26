import { Pressable, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import AppText from "@/components/common/AppText";

const actions = [
  {
    title: "Review Applications",
    subtitle: "Approve or reject registrations",
    icon: "clipboard-check-outline",
    color: "#F59E0B",
    route: "/(admin)/applications",
  },
  {
    title: "Manage Orders",
    subtitle: "Track today's orders",
    icon: "package-variant-closed",
    color: "#2563EB",
    route: "/(admin)/orders",
  },
  {
    title: "Finance",
    subtitle: "Revenue & payouts",
    icon: "cash-multiple",
    color: "#16A34A",
    route: "/(admin)/finance",
  },
  {
    title: "Analytics",
    subtitle: "Platform insights",
    icon: "chart-line",
    color: "#7C3AED",
    route: "/(admin)/analytics",
  },
];

export default function QuickActionGrid() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <AppText variant="title">Quick Actions</AppText>

      {actions.map((item) => (
        <Pressable
          key={item.title}
          style={styles.card}
          onPress={() => router.push(item.route as any)}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${item.color}15` },
            ]}
          >
            <MaterialCommunityIcons
              name={item.icon as any}
              size={24}
              color={item.color}
            />
          </View>

          <View style={styles.content}>
            <AppText variant="label">{item.title}</AppText>

            <AppText variant="bodySmall">{item.subtitle}</AppText>
          </View>

          <MaterialCommunityIcons
            name="chevron-right"
            size={24}
            color="#9CA3AF"
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: 16,
  },
});
