// components/customer/layout/FloatingCartBar.tsx
// Slides up from bottom when cart has items (Blinkit/Zepto style).
// Tapping navigates to the cart screen.

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";
import AppText from "@/components/common/AppText";
import { cartEvents, getCart, getCartCount, getCartTotal } from "@/store/cartRegistry";

export default function FloatingCartBar() {
  const [count, setCount]       = useState(0);
  const [total, setTotal]       = useState(0);
  const [kitchenName, setKName] = useState("");
  const slideY = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    const refresh = () => {
      const n = getCartCount();
      const t = getCartTotal();
      const c = getCart();
      setCount(n);
      setTotal(t);
      setKName(c?.kitchenName ?? "");
      // Animate in when cart goes from 0→1, out when 1→0
      Animated.spring(slideY, {
        toValue: n > 0 ? 0 : 100,
        useNativeDriver: true,
        tension: 60,
        friction: 10,
      }).start();
    };
    refresh();
    const unsub = cartEvents.subscribe(refresh);
    return () => { unsub(); };
  }, []);

  if (count === 0) return null;

  return (
    <Animated.View
      style={[styles.bar, { transform: [{ translateY: slideY }] }]}
      pointerEvents="box-none"
    >
      <Pressable style={styles.inner} onPress={() => router.push("/(customer)/cart" as any)}>
        {/* Left: count badge + kitchen */}
        <View style={styles.left}>
          <View style={styles.countBadge}>
            <AppText variant="caption" weight="bold" color="#FF6B35">{count}</AppText>
          </View>
          <View style={styles.info}>
            <AppText variant="bodySmall" weight="bold" color="#FFFFFF">
              {count} item{count > 1 ? "s" : ""} added
            </AppText>
            <AppText variant="caption" color="#FFD4BE" numberOfLines={1}>
              {kitchenName}
            </AppText>
          </View>
        </View>

        {/* Right: total + arrow */}
        <View style={styles.right}>
          <AppText variant="label" weight="bold" color="#FFFFFF">₹{total}</AppText>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#FFFFFF" style={{ marginLeft: 4 }} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    bottom: 80,          // sits just above the bottom bar
    left: 16,
    right: 16,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 20,
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FF6B35",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  left:  { flexDirection: "row", alignItems: "center", flex: 1 },
  countBadge: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: "#FFFFFF",
    justifyContent: "center", alignItems: "center", marginRight: 12,
  },
  info:  { flex: 1 },
  right: { flexDirection: "row", alignItems: "center" },
});
