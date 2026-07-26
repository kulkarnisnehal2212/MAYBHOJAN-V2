// app/(customer)/index.tsx — Home (Swiggy/Zomato style)

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    Pressable,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppText from "@/components/common/AppText";
import CustomerBottomBar from "@/components/customer/layout/CustomerBottomBar";
import FloatingCartBar from "@/components/customer/layout/FloatingCartBar";
import { registry } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import {
    addToCart,
    cartEvents,
    getCart,
    removeFromCart
} from "@/store/cartRegistry";
import { isKitchenOnline, kitchenStatusEvents } from "@/store/kitchenStatusRegistry";
import {
    DishCategory,
    getDishesByKitchen,
    menuEvents,
    type Dish,
} from "@/store/menuRegistry";
import { getOrdersByCustomer, orderEvents, type Order } from "@/store/orderRegistry";

// ── constants ──────────────────────────────────────────────────────────────
const CATEGORIES: { key: DishCategory | "All"; emoji: string; label: string }[] = [
  { key: "All",       emoji: "🍽️", label: "All"       },
  { key: "Breakfast", emoji: "🌅", label: "Breakfast" },
  { key: "Lunch",     emoji: "🍱", label: "Lunch"     },
  { key: "Dinner",    emoji: "🍛", label: "Dinner"    },
  { key: "Snacks",    emoji: "🥪", label: "Snacks"    },
  { key: "Drinks",    emoji: "🥤", label: "Drinks"    },
  { key: "Desserts",  emoji: "🍮", label: "Desserts"  },
];

const STATUS_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  PENDING:          { bg: "#FFFBEB", text: "#D97706", label: "Order Placed" },
  ACCEPTED:         { bg: "#EFF6FF", text: "#2563EB", label: "Accepted"     },
  PREPARING:        { bg: "#F5F3FF", text: "#7C3AED", label: "Preparing"    },
  READY:            { bg: "#FFF5EB", text: "#F28C28", label: "Ready"        },
  OUT_FOR_DELIVERY: { bg: "#FFF5EB", text: "#F28C28", label: "On the Way"   },
  DELIVERED:        { bg: "#F0FDF4", text: "#16A34A", label: "Delivered"    },
  CANCELLED:        { bg: "#FEF2F2", text: "#EF4444", label: "Cancelled"    },
};

// ── DishCard (horizontal featured scroll) ─────────────────────────────────
function DishCard({
  dish, kitchenName, cartQty, onAdd, onRemove,
}: {
  dish: Dish; kitchenName: string;
  cartQty: number; onAdd: () => void; onRemove: () => void;
}) {
  return (
    <View style={dc.card}>
      <View style={dc.topRow}>
        <View style={[dc.vegBox, { borderColor: dish.isVeg ? "#22C55E" : "#EF4444" }]}>
          <View style={[dc.vegDot, { backgroundColor: dish.isVeg ? "#22C55E" : "#EF4444" }]} />
        </View>
        <View style={dc.catPill}>
          <AppText variant="caption" color="#9CA3AF" style={{ fontSize: 9 }}>{dish.category}</AppText>
        </View>
      </View>
      <AppText variant="label" weight="bold" color="#1C0A00" style={dc.name} numberOfLines={2}>{dish.name}</AppText>
      {dish.description ? (
        <AppText variant="caption" color="#9CA3AF" numberOfLines={2} style={dc.desc}>{dish.description}</AppText>
      ) : null}
      <AppText variant="caption" color="#B0A090" style={dc.kitchen} numberOfLines={1}>{kitchenName}</AppText>
      <View style={dc.footer}>
        <AppText variant="label" weight="bold" color="#1C0A00">₹{dish.price}</AppText>
        {cartQty === 0 ? (
          <Pressable style={dc.addBtn} onPress={onAdd}>
            <MaterialCommunityIcons name="plus" size={16} color="#FF6B35" />
            <AppText variant="caption" weight="bold" color="#FF6B35" style={{ marginLeft: 2 }}>ADD</AppText>
          </Pressable>
        ) : (
          <View style={dc.stepper}>
            <Pressable onPress={onRemove} style={dc.stepBtn}>
              <MaterialCommunityIcons name="minus" size={14} color="#FFFFFF" />
            </Pressable>
            <AppText variant="caption" weight="bold" color="#FFFFFF">{cartQty}</AppText>
            <Pressable onPress={onAdd} style={dc.stepBtn}>
              <MaterialCommunityIcons name="plus" size={14} color="#FFFFFF" />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
const dc = StyleSheet.create({
  card:    { width: 168, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, marginRight: 12, borderWidth: 1, borderColor: "#F0EBE3", shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 2 },
  topRow:  { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  vegBox:  { width: 16, height: 16, borderRadius: 4, borderWidth: 1.5, justifyContent: "center", alignItems: "center" },
  vegDot:  { width: 8, height: 8, borderRadius: 2 },
  catPill: { backgroundColor: "#F3EDE8", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  name:    { marginBottom: 4, lineHeight: 20 },
  desc:    { marginBottom: 4, lineHeight: 17 },
  kitchen: { marginBottom: 10 },
  footer:  { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  addBtn:  { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderColor: "#FF6B35", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: "#FFF2ED" },
  stepper: { flexDirection: "row", alignItems: "center", backgroundColor: "#FF6B35", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6, gap: 8 },
  stepBtn: { width: 20, height: 20, justifyContent: "center", alignItems: "center" },
});

// ── DishListRow (full-width inside kitchen section) ────────────────────────
function DishListRow({
  dish, cartQty, onAdd, onRemove,
}: { dish: Dish; cartQty: number; onAdd: () => void; onRemove: () => void }) {
  return (
    <View style={dlr.row}>
      <View style={dlr.left}>
        <View style={[dlr.vegBox, { borderColor: dish.isVeg ? "#22C55E" : "#EF4444" }]}>
          <View style={[dlr.vegDot, { backgroundColor: dish.isVeg ? "#22C55E" : "#EF4444" }]} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="bodySmall" weight="bold" color="#1C0A00" numberOfLines={1}>{dish.name}</AppText>
          {dish.description ? (
            <AppText variant="caption" color="#9CA3AF" numberOfLines={1} style={{ marginTop: 2 }}>{dish.description}</AppText>
          ) : null}
          <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginTop: 4 }}>₹{dish.price}</AppText>
        </View>
      </View>
      {cartQty === 0 ? (
        <Pressable style={dlr.addBtn} onPress={onAdd}>
          <MaterialCommunityIcons name="plus" size={16} color="#FF6B35" />
          <AppText variant="caption" weight="bold" color="#FF6B35" style={{ marginLeft: 2 }}>ADD</AppText>
        </Pressable>
      ) : (
        <View style={dlr.stepper}>
          <Pressable onPress={onRemove} style={dlr.stepBtn}>
            <MaterialCommunityIcons name="minus" size={13} color="#FFFFFF" />
          </Pressable>
          <AppText variant="caption" weight="bold" color="#FFFFFF">{cartQty}</AppText>
          <Pressable onPress={onAdd} style={dlr.stepBtn}>
            <MaterialCommunityIcons name="plus" size={13} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
    </View>
  );
}
const dlr = StyleSheet.create({
  row:     { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#F8F4F0", gap: 10 },
  left:    { flex: 1, flexDirection: "row", gap: 10, alignItems: "flex-start" },
  vegBox:  { width: 16, height: 16, borderRadius: 4, borderWidth: 1.5, justifyContent: "center", alignItems: "center", marginTop: 2, flexShrink: 0 },
  vegDot:  { width: 8, height: 8, borderRadius: 2 },
  addBtn:  { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderColor: "#FF6B35", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7, backgroundColor: "#FFF2ED" },
  stepper: { flexDirection: "row", alignItems: "center", backgroundColor: "#FF6B35", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6, gap: 8 },
  stepBtn: { width: 18, height: 18, justifyContent: "center", alignItems: "center" },
});

// ── KitchenSection ─────────────────────────────────────────────────────────
type ExtDish = Dish & { kitchenName: string; kitchenId: string; isOnline: boolean };

function KitchenSection({
  kitchenId, kitchenName, owner, category, isOnline,
  dishes, cartMap, onAdd, onRemove, onKitchenPress,
}: {
  kitchenId: string; kitchenName: string; owner: string;
  category: string; isOnline: boolean;
  dishes: ExtDish[];
  cartMap: Record<string, number>;
  onAdd: (d: ExtDish) => void;
  onRemove: (id: string) => void;
  onKitchenPress: () => void;
}) {
  if (dishes.length === 0) return null;
  return (
    <View style={ks.wrap}>
      <Pressable style={ks.header} onPress={onKitchenPress}>
        <View style={ks.avatar}>
          <AppText variant="title" weight="bold" color="#FFFFFF">{kitchenName[0].toUpperCase()}</AppText>
        </View>
        <View style={ks.info}>
          <AppText variant="label" weight="bold" color="#1C0A00" numberOfLines={1}>{kitchenName}</AppText>
          <AppText variant="caption" color="#9CA3AF">{owner} · {category}</AppText>
        </View>
        <View style={[ks.statusPill, { backgroundColor: isOnline ? "#F0FDF4" : "#F9FAFB" }]}>
          <View style={[ks.dot, { backgroundColor: isOnline ? "#22C55E" : "#D1D5DB" }]} />
          <AppText variant="caption" weight="bold" color={isOnline ? "#16A34A" : "#6B7280"}>
            {isOnline ? "Open" : "Closed"}
          </AppText>
        </View>
      </Pressable>
      {dishes.slice(0, 5).map((dish) => (
        <DishListRow
          key={dish.id}
          dish={dish}
          cartQty={cartMap[dish.id] ?? 0}
          onAdd={() => onAdd(dish)}
          onRemove={() => onRemove(dish.id)}
        />
      ))}
      {dishes.length > 5 && (
        <Pressable style={ks.moreBtn} onPress={onKitchenPress}>
          <AppText variant="bodySmall" weight="bold" color="#FF6B35">+{dishes.length - 5} more dishes</AppText>
          <MaterialCommunityIcons name="chevron-right" size={16} color="#FF6B35" />
        </Pressable>
      )}
    </View>
  );
}
const ks = StyleSheet.create({
  wrap:       { backgroundColor: "#FFFFFF", borderRadius: 20, marginHorizontal: 20, marginBottom: 14, borderWidth: 1, borderColor: "#F0EBE3", overflow: "hidden", shadowColor: "#C47020", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  header:     { flexDirection: "row", alignItems: "center", padding: 14, borderBottomWidth: 1, borderBottomColor: "#F8F4F0", gap: 12 },
  avatar:     { width: 44, height: 44, borderRadius: 13, backgroundColor: "#FF6B35", justifyContent: "center", alignItems: "center", flexShrink: 0 },
  info:       { flex: 1 },
  statusPill: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 },
  dot:        { width: 7, height: 7, borderRadius: 4 },
  moreBtn:    { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 12, gap: 4, borderTopWidth: 1, borderTopColor: "#F8F4F0" },
});

// ── Main ───────────────────────────────────────────────────────────────────
export default function CustomerHome() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState<DishCategory | "All">("All");
  const [search, setSearch]     = useState("");
  const [tick, setTick]         = useState(0);
  const [cartMap, setCartMap]   = useState<Record<string, number>>({});
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!user) return;
    const syncCart = () => {
      const c = getCart();
      const m: Record<string, number> = {};
      (c?.items ?? []).forEach((i) => { m[i.dish.id] = i.qty; });
      setCartMap(m);
    };
    const syncOrders = () => {
      const orders = getOrdersByCustomer(user.id);
      setActiveOrder(orders.find((o) => o.status !== "DELIVERED" && o.status !== "CANCELLED") ?? null);
    };
    const syncMisc = () => setTick((t) => t + 1);
    syncCart(); syncOrders(); syncMisc();
    const u1 = cartEvents.subscribe(syncCart);
    const u2 = orderEvents.subscribe(syncOrders);
    const u3 = menuEvents.subscribe(syncMisc);
    const u4 = kitchenStatusEvents.subscribe(syncMisc);
    return () => { u1(); u2(); u3(); u4(); };
  }, [user?.id]);

  if (!user || user.role !== "CUSTOMER") return <Redirect href="/(auth)/login" />;

  const approvedKitchens = registry.filter(
    (a) => a.role === "HOMEMAKER" && a.status === "APPROVED",
  );

  const allDishes: ExtDish[] = approvedKitchens.flatMap((k) =>
    getDishesByKitchen(k.applicant.id)
      .filter((d) => d.isAvailable)
      .map((d) => ({
        ...d,
        kitchenName: k.homemakerProfile?.kitchenName ?? "Kitchen",
        kitchenId: k.applicant.id,
        isOnline: isKitchenOnline(k.applicant.id),
      })),
  );

  const filteredDishes = allDishes.filter((d) => {
    const matchCat  = activeCategory === "All" || d.category === activeCategory;
    const q         = search.toLowerCase();
    const matchSrch = !q || d.name.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.kitchenName.toLowerCase().includes(q);
    return matchCat && matchSrch;
  });

  const featuredDishes = allDishes.filter((d) => d.isOnline).slice(0, 8);

  const kitchenGroups = useMemo(() => {
    const map = new Map<string, ExtDish[]>();
    filteredDishes.forEach((d) => {
      if (!map.has(d.kitchenId)) map.set(d.kitchenId, []);
      map.get(d.kitchenId)!.push(d);
    });
    return Array.from(map.entries());
  }, [filteredDishes]);

  const handleAdd    = (dish: ExtDish) => addToCart(dish, dish.kitchenId, dish.kitchenName);
  const handleRemove = (dishId: string) => removeFromCart(dishId);

  const hour     = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const initial  = (user.name ?? "C")[0].toUpperCase();

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => setTick((t) => t + 1)} />}
      >
        {/* Header */}
        <View style={s.header}>
          <View>
            <AppText variant="caption" color="#9CA3AF">{greeting} 👋</AppText>
            <AppText variant="h2" weight="bold" color="#1C0A00" style={{ marginTop: 2 }}>{user.name}</AppText>
          </View>
          <Pressable style={s.avatarBtn} onPress={() => router.push("/(customer)/c-profile" as any)}>
            <AppText variant="label" weight="bold" color="#FFFFFF">{initial}</AppText>
          </Pressable>
        </View>

        {/* Search */}
        <View style={s.searchWrap}>
          <MaterialCommunityIcons name="magnify" size={20} color="#9CA3AF" style={{ marginRight: 8 }} />
          <TextInput
            style={s.searchInput}
            placeholder="Search dishes, kitchens, categories..."
            placeholderTextColor="#C4B5A0"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <MaterialCommunityIcons name="close-circle" size={18} color="#C4B5A0" />
            </Pressable>
          )}
        </View>

        {/* Active order tracker */}
        {activeOrder && (
          <Pressable style={s.tracker} onPress={() => router.push("/(customer)/my-orders" as any)}>
            <View style={s.trackerPulse}>
              <View style={s.trackerDot} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="label" weight="bold" color="#1C0A00">
                {STATUS_STYLE[activeOrder.status]?.label} · {activeOrder.kitchenName}
              </AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
                {activeOrder.items.length} item{activeOrder.items.length > 1 ? "s" : ""} · ₹{activeOrder.total} · Tap to track
              </AppText>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={18} color="#FF6B35" />
          </Pressable>
        )}

        {/* Category chips */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.catRow}
        >
          {CATEGORIES.map((c) => (
            <Pressable
              key={c.key}
              style={[s.catChip, activeCategory === c.key && s.catChipActive]}
              onPress={() => { setActiveCategory(c.key); setSearch(""); }}
            >
              <AppText style={{ fontSize: 14 }}>{c.emoji}</AppText>
              <AppText
                variant="caption"
                weight={activeCategory === c.key ? "bold" : "regular"}
                color={activeCategory === c.key ? "#FFFFFF" : "#6B7280"}
              >
                {c.label}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>

        {/* Featured (only on All + no search) */}
        {!search && activeCategory === "All" && featuredDishes.length > 0 && (
          <>
            <View style={s.secHeader}>
              <AppText variant="title" weight="bold" color="#1C0A00">✨ Featured Today</AppText>
            </View>
            <ScrollView
              horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={s.featuredRow}
            >
              {featuredDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  kitchenName={dish.kitchenName}
                  cartQty={cartMap[dish.id] ?? 0}
                  onAdd={() => handleAdd(dish)}
                  onRemove={() => handleRemove(dish.id)}
                />
              ))}
            </ScrollView>
          </>
        )}

        {/* Kitchen sections with inline dishes */}
        <View style={s.secHeader}>
          <AppText variant="title" weight="bold" color="#1C0A00">
            {search ? `Results for "${search}"` : activeCategory === "All" ? "All Kitchens" : `${activeCategory} Near You`}
          </AppText>
          <AppText variant="caption" color="#9CA3AF">
            {filteredDishes.length} dish{filteredDishes.length !== 1 ? "es" : ""}
          </AppText>
        </View>

        {kitchenGroups.length === 0 ? (
          <View style={s.empty}>
            <MaterialCommunityIcons name="food-off-outline" size={48} color="#D1C4B8" />
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 16 }}>
              {search ? "No dishes found" : "No dishes available"}
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={s.emptyText}>
              {search
                ? `No results for "${search}".`
                : activeCategory !== "All"
                ? `No ${activeCategory} dishes right now.`
                : "Kitchens haven't added any dishes yet."}
            </AppText>
          </View>
        ) : (
          kitchenGroups.map(([kitchenId, dishes]) => {
            const k = approvedKitchens.find((a) => a.applicant.id === kitchenId);
            return (
              <KitchenSection
                key={kitchenId}
                kitchenId={kitchenId}
                kitchenName={k?.homemakerProfile?.kitchenName ?? "Kitchen"}
                owner={k?.homemakerProfile?.ownerName ?? ""}
                category={k?.homemakerProfile?.category ?? "Veg"}
                isOnline={isKitchenOnline(kitchenId)}
                dishes={dishes}
                cartMap={cartMap}
                onAdd={handleAdd}
                onRemove={handleRemove}
                onKitchenPress={() =>
                  router.push({ pathname: "/(customer)/kitchen/[id]", params: { id: kitchenId } } as any)
                }
              />
            );
          })
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      <CustomerBottomBar />
      <FloatingCartBar />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingTop: 12, paddingBottom: 16 },

  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", paddingHorizontal: 20, marginBottom: 14 },
  avatarBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: "#FF6B35", justifyContent: "center", alignItems: "center", shadowColor: "#FF6B35", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },

  searchWrap: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: "#F0EBE3", paddingHorizontal: 14, height: 50, marginHorizontal: 20, marginBottom: 16, shadowColor: "#C47020", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  searchInput: { flex: 1, fontSize: 14, color: "#1C0A00" },

  tracker: { flexDirection: "row", alignItems: "center", marginHorizontal: 20, marginBottom: 16, backgroundColor: "#FFF5EB", borderRadius: 16, padding: 14, borderWidth: 1, borderColor: "#FFD9AC", gap: 10 },
  trackerPulse: { width: 22, height: 22, borderRadius: 11, backgroundColor: "#FFDABD", justifyContent: "center", alignItems: "center" },
  trackerDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: "#FF6B35" },

  catRow: { gap: 8, paddingLeft: 20, paddingRight: 8, paddingBottom: 4, marginBottom: 14 },
  catChip: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#FFFFFF", borderRadius: 24, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: "#F0EBE3", shadowColor: "#C47020", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 1 },
  catChipActive: { backgroundColor: "#FF6B35", borderColor: "#FF6B35" },

  secHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginBottom: 12 },
  featuredRow: { paddingLeft: 20, paddingRight: 8, marginBottom: 18 },

  empty: { marginHorizontal: 20, backgroundColor: "#FFFFFF", borderRadius: 20, padding: 32, alignItems: "center", borderWidth: 1, borderColor: "#F0EBE3" },
  emptyText: { marginTop: 8, lineHeight: 20, paddingHorizontal: 16 },
});
