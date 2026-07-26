// app/(customer)/kitchen/[id].tsx — Kitchen detail + browse menu + add to cart

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import { registry } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import {
  addToCart,
  cartEvents,
  getCart,
  getCartCount,
  getCartTotal,
  removeFromCart,
  type CartItem,
} from "@/store/cartRegistry";
import { isKitchenOnline } from "@/store/kitchenStatusRegistry";
import {
  DishCategory,
  getDishesByKitchen,
  menuEvents,
  type Dish,
} from "@/store/menuRegistry";

const CATEGORIES: DishCategory[] = ["Breakfast", "Lunch", "Dinner", "Snacks", "Drinks", "Desserts"];

// ── Dish row ──────────────────────────────────────────────────────────────
function DishRow({
  dish,
  cartQty,
  onAdd,
  onRemove,
}: {
  dish: Dish;
  cartQty: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    <View style={dr.row}>
      {/* Veg / non-veg indicator */}
      <View style={dr.vegBox}>
        <View style={[dr.vegDot, { backgroundColor: dish.isVeg ? "#22C55E" : "#EF4444" }]} />
      </View>

      <View style={dr.info}>
        <AppText variant="label" weight="bold" color="#1C0A00">{dish.name}</AppText>
        {dish.description ? (
          <AppText variant="caption" color="#9CA3AF" numberOfLines={2} style={{ marginTop: 2 }}>
            {dish.description}
          </AppText>
        ) : null}
        <AppText variant="label" weight="bold" color="#FF6B35" style={{ marginTop: 6 }}>
          ₹{dish.price}
        </AppText>
      </View>

      {/* Qty stepper */}
      {cartQty === 0 ? (
        <Pressable style={dr.addBtn} onPress={onAdd}>
          <AppText variant="bodySmall" weight="bold" color="#FF6B35">ADD</AppText>
        </Pressable>
      ) : (
        <View style={dr.stepper}>
          <Pressable style={dr.stepBtn} onPress={onRemove}>
            <MaterialCommunityIcons name="minus" size={16} color="#FF6B35" />
          </Pressable>
          <AppText variant="label" weight="bold" color="#1C0A00">{cartQty}</AppText>
          <Pressable style={dr.stepBtn} onPress={onAdd}>
            <MaterialCommunityIcons name="plus" size={16} color="#FF6B35" />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const dr = StyleSheet.create({
  row: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#F8F4F0",
    gap: 12,
  },
  vegBox: {
    width: 18, height: 18, borderRadius: 4,
    borderWidth: 1.5, borderColor: "#D1D5DB",
    justifyContent: "center", alignItems: "center", flexShrink: 0,
  },
  vegDot: { width: 9, height: 9, borderRadius: 2 },
  info: { flex: 1 },
  addBtn: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 10, borderWidth: 1.5, borderColor: "#FF6B35",
    backgroundColor: "#FFF2ED",
  },
  stepper: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FF6B35", borderRadius: 10, gap: 8, paddingHorizontal: 10, paddingVertical: 6,
  },
  stepBtn: { width: 20, height: 20, justifyContent: "center", alignItems: "center" },
});

// ── Main ───────────────────────────────────────────────────────────────────
export default function KitchenScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [dishes, setDishes]       = useState<Dish[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [activeCategory, setActiveCategory] = useState<DishCategory | "All">("All");

  useEffect(() => {
    const refresh = () => {
      setDishes(getDishesByKitchen(id ?? "").filter((d) => d.isAvailable));
      const c = getCart();
      setCartItems(c?.kitchenId === id ? c.items : []);
      setCartCount(getCartCount());
      setCartTotal(getCartTotal());
    };
    refresh();
    const u1 = menuEvents.subscribe(refresh);
    const u2 = cartEvents.subscribe(refresh);
    return () => { u1(); u2(); };
  }, [id]);

  if (!user || user.role !== "CUSTOMER") return <Redirect href="/(auth)/login" />;

  const kitchen = registry.find((a) => a.applicant.id === id && a.role === "HOMEMAKER");
  const isOnline = isKitchenOnline(id ?? "");

  const filtered = activeCategory === "All"
    ? dishes
    : dishes.filter((d) => d.category === activeCategory);

  const presentCategories = (["All", ...CATEGORIES] as (DishCategory | "All")[]).filter((c) =>
    c === "All" || dishes.some((d) => d.category === c),
  );

  const handleAdd = (dish: Dish) => {
    const result = addToCart(dish, id!, kitchen?.homemakerProfile?.kitchenName ?? "Kitchen");
    if (result === "cleared_and_added") {
      Alert.alert(
        "Cart Updated",
        "Items from the previous kitchen were removed to add this dish.",
      );
    }
  };

  const getQty = (dishId: string) =>
    cartItems.find((i) => i.dish.id === dishId)?.qty ?? 0;

  const kitchenName = kitchen?.homemakerProfile?.kitchenName ?? "Kitchen";
  const category    = kitchen?.homemakerProfile?.category ?? "Veg";

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={20} color="#1C0A00" />
        </Pressable>
        <View style={{ flex: 1 }}>
          <AppText variant="title" weight="bold" color="#1C0A00" numberOfLines={1}>
            {kitchenName}
          </AppText>
          <View style={styles.topMeta}>
            <View style={[styles.onlineDot, { backgroundColor: isOnline ? "#22C55E" : "#D1D5DB" }]} />
            <AppText variant="caption" color={isOnline ? "#16A34A" : "#9CA3AF"}>
              {isOnline ? "Open · Accepting orders" : "Closed"}
            </AppText>
          </View>
        </View>
        <Pressable
          style={styles.cartBtn}
          onPress={() => router.push("/(customer)/cart" as any)}
        >
          <MaterialCommunityIcons name="cart-outline" size={22} color="#FF6B35" />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <AppText variant="caption" color="#FFFFFF" style={{ fontSize: 9 }}>{cartCount}</AppText>
            </View>
          )}
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Kitchen hero */}
        <View style={styles.hero}>
          <View style={styles.heroAvatar}>
            <AppText variant="h2" weight="bold" color="#FFFFFF">
              {kitchenName[0].toUpperCase()}
            </AppText>
          </View>
          <View style={styles.heroInfo}>
            <AppText variant="h3" weight="bold" color="#1C0A00">{kitchenName}</AppText>
            <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>
              {kitchen?.homemakerProfile?.ownerName} · {category}
            </AppText>
            {kitchen?.homemakerProfile?.fssaiNumber ? (
              <AppText variant="caption" color="#B0A090" style={{ marginTop: 2 }}>
                FSSAI {kitchen.homemakerProfile.fssaiNumber}
              </AppText>
            ) : null}
          </View>
        </View>

        {/* Category filter */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRow}
        >
          {presentCategories.map((c) => (
            <Pressable
              key={c}
              style={[styles.catChip, activeCategory === c && styles.catChipActive]}
              onPress={() => setActiveCategory(c)}
            >
              <AppText
                variant="caption"
                weight={activeCategory === c ? "bold" : "regular"}
                color={activeCategory === c ? "#FFFFFF" : "#9CA3AF"}
              >
                {c}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>

        {/* Offline warning */}
        {!isOnline && (
          <View style={styles.offlineBanner}>
            <MaterialCommunityIcons name="clock-outline" size={16} color="#D97706" />
            <AppText variant="caption" color="#D97706" style={{ marginLeft: 8 }}>
              This kitchen is currently offline and not accepting orders.
            </AppText>
          </View>
        )}

        {/* Dish list */}
        <View style={styles.dishCard}>
          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <MaterialCommunityIcons name="silverware-fork-knife" size={36} color="#D1C4B8" />
              <AppText variant="label" color="#9C8070" style={{ marginTop: 10 }}>
                {activeCategory === "All" ? "No dishes available" : `No ${activeCategory} dishes`}
              </AppText>
            </View>
          ) : (
            filtered.map((dish) => (
              <DishRow
                key={dish.id}
                dish={dish}
                cartQty={getQty(dish.id)}
                onAdd={() => handleAdd(dish)}
                onRemove={() => removeFromCart(dish.id)}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* Sticky cart CTA */}
      {cartCount > 0 && (
        <Pressable
          style={styles.cartCta}
          onPress={() => router.push("/(customer)/cart" as any)}
        >
          <View style={styles.ctaLeft}>
            <View style={styles.ctaBadge}>
              <AppText variant="caption" weight="bold" color="#FF6B35">{cartCount}</AppText>
            </View>
            <AppText variant="bodySmall" weight="bold" color="#FFFFFF">
              View Cart · {kitchenName}
            </AppText>
          </View>
          <AppText variant="bodySmall" weight="bold" color="#FFFFFF">₹{cartTotal}</AppText>
        </Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  topBar: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: "#FFF9F5",
    borderBottomWidth: 1, borderColor: "#F0EBE3",
    gap: 12,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  topMeta: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 4 },
  cartBtn: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: "#FFF2ED", justifyContent: "center", alignItems: "center",
  },
  cartBadge: {
    position: "absolute", top: -4, right: -4,
    width: 18, height: 18, borderRadius: 9,
    backgroundColor: "#EF4444", justifyContent: "center", alignItems: "center",
  },
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100 },
  hero: {
    flexDirection: "row", alignItems: "center", gap: 14,
    backgroundColor: "#FFFFFF", borderRadius: 20,
    padding: 18, marginBottom: 16,
    borderWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  heroAvatar: {
    width: 60, height: 60, borderRadius: 18,
    backgroundColor: "#FF6B35",
    justifyContent: "center", alignItems: "center",
  },
  heroInfo: { flex: 1 },
  catRow: { gap: 8, paddingBottom: 16 },
  catChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#F3EDE8",
  },
  catChipActive: { backgroundColor: "#FF6B35" },
  offlineBanner: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFFBEB", borderRadius: 12,
    padding: 12, marginBottom: 14,
    borderWidth: 1, borderColor: "#FDE68A",
  },
  dishCard: {
    backgroundColor: "#FFFFFF", borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  empty: {
    alignItems: "center", paddingVertical: 32,
  },
  cartCta: {
    position: "absolute", bottom: 16, left: 16, right: 16,
    backgroundColor: "#FF6B35", borderRadius: 18,
    padding: 16,
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    shadowColor: "#FF6B35", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 12, elevation: 8,
  },
  ctaLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  ctaBadge: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10,
  },
});
