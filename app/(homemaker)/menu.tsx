// app/(homemaker)/menu.tsx — Menu management tab

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import HomemakerBottomBar from "@/components/homemaker/layout/HomemakerBottomBar";
import { findByApplicant } from "@/store/applicationRegistry";
import { useAuth } from "@/store/auth.store";
import {
    DishCategory,
    addDish,
    deleteDish,
    getDishesByKitchen,
    menuEvents,
    updateDish,
    type Dish,
} from "@/store/menuRegistry";

// ── constants ──────────────────────────────────────────────────────────────
const CATEGORIES: DishCategory[] = ["Breakfast", "Lunch", "Dinner", "Snacks", "Drinks", "Desserts"];

const CATEGORY_COLORS: Record<DishCategory, { bg: string; text: string }> = {
  Breakfast: { bg: "#FFF5EB", text: "#B35A00" },
  Lunch:     { bg: "#EFF6FF", text: "#1D4ED8" },
  Dinner:    { bg: "#F5F3FF", text: "#7C3AED" },
  Snacks:    { bg: "#FFFBEB", text: "#D97706" },
  Drinks:    { bg: "#F0FDF4", text: "#16A34A" },
  Desserts:  { bg: "#FEF2F2", text: "#DC2626" },
};

// ── sub-components ─────────────────────────────────────────────────────────

function DishCard({ dish, onToggle, onDelete }: {
  dish: Dish;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const cat = CATEGORY_COLORS[dish.category];
  return (
    <View style={dc.card}>
      {/* Left accent */}
      <View style={[dc.accent, { backgroundColor: dish.isVeg ? "#22C55E" : "#EF4444" }]} />

      <View style={dc.body}>
        <View style={dc.topRow}>
          <View style={dc.vegDot}>
            <View style={[dc.vegInner, { backgroundColor: dish.isVeg ? "#22C55E" : "#EF4444" }]} />
          </View>
          <AppText variant="label" weight="bold" color="#1C0A00" style={{ flex: 1 }}>
            {dish.name}
          </AppText>
          <View style={[dc.catBadge, { backgroundColor: cat.bg }]}>
            <AppText variant="caption" weight="bold" color={cat.text}>{dish.category}</AppText>
          </View>
        </View>

        {dish.description ? (
          <AppText variant="caption" color="#9CA3AF" numberOfLines={2} style={dc.desc}>
            {dish.description}
          </AppText>
        ) : null}

        <View style={dc.bottomRow}>
          <AppText variant="title" weight="bold" color="#F28C28">₹{dish.price}</AppText>
          <View style={dc.actions}>
            <Switch
              value={dish.isAvailable}
              onValueChange={onToggle}
              trackColor={{ false: "#E5E7EB", true: "#BBF7D0" }}
              thumbColor={dish.isAvailable ? "#22C55E" : "#9CA3AF"}
            />
            <Pressable style={dc.deleteBtn} onPress={onDelete}>
              <MaterialCommunityIcons name="trash-can-outline" size={18} color="#EF4444" />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const dc = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    overflow: "hidden",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  accent: { width: 4 },
  body: { flex: 1, padding: 14 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 },
  vegDot: {
    width: 16, height: 16, borderRadius: 4,
    borderWidth: 1.5, borderColor: "#D1D5DB",
    justifyContent: "center", alignItems: "center",
  },
  vegInner: { width: 8, height: 8, borderRadius: 2 },
  catBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  desc: { marginBottom: 10, lineHeight: 18 },
  bottomRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  actions: { flexDirection: "row", alignItems: "center", gap: 10 },
  deleteBtn: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: "#FEF2F2",
    justifyContent: "center", alignItems: "center",
  },
});

// ── Add Dish Modal ─────────────────────────────────────────────────────────

function AddDishModal({ kitchenId, visible, onClose }: {
  kitchenId: string;
  visible: boolean;
  onClose: () => void;
}) {
  const [name, setName]               = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice]             = useState("");
  const [category, setCategory]       = useState<DishCategory>("Lunch");
  const [isVeg, setIsVeg]             = useState(true);
  const [error, setError]             = useState("");

  const reset = () => {
    setName(""); setDescription(""); setPrice("");
    setCategory("Lunch"); setIsVeg(true); setError("");
  };

  const handleAdd = () => {
    if (!name.trim()) { setError("Dish name is required."); return; }
    const parsedPrice = parseFloat(price);
    if (!price || isNaN(parsedPrice) || parsedPrice <= 0) {
      setError("Enter a valid price."); return;
    }
    addDish({ kitchenId, name: name.trim(), description: description.trim(), price: parsedPrice, category, isVeg, isAvailable: true });
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={() => { reset(); onClose(); }}>
      <Pressable style={modal.backdrop} onPress={() => { reset(); onClose(); }} />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={modal.sheet}>
        {/* Handle */}
        <View style={modal.handle} />
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          {/* Title */}
          <View style={modal.titleRow}>
            <AppText variant="h3" weight="bold" color="#1C0A00">Add New Dish</AppText>
            <Pressable style={modal.closeBtn} onPress={() => { reset(); onClose(); }}>
              <MaterialCommunityIcons name="close" size={20} color="#6B7280" />
            </Pressable>
          </View>

          {/* Veg / Non-veg toggle */}
          <View style={modal.vegRow}>
            <Pressable
              style={[modal.vegBtn, isVeg && modal.vegActive]}
              onPress={() => setIsVeg(true)}
            >
              <View style={[modal.vegDot, { backgroundColor: "#22C55E" }]} />
              <AppText variant="bodySmall" weight={isVeg ? "bold" : "regular"}
                color={isVeg ? "#16A34A" : "#9CA3AF"}>Veg</AppText>
            </Pressable>
            <Pressable
              style={[modal.vegBtn, !isVeg && modal.nonVegActive]}
              onPress={() => setIsVeg(false)}
            >
              <View style={[modal.vegDot, { backgroundColor: "#EF4444" }]} />
              <AppText variant="bodySmall" weight={!isVeg ? "bold" : "regular"}
                color={!isVeg ? "#DC2626" : "#9CA3AF"}>Non-Veg</AppText>
            </Pressable>
          </View>

          {/* Name */}
          <Field label="Dish Name *">
            <TextInput
              style={modal.input}
              placeholder="e.g. Paneer Butter Masala"
              placeholderTextColor="#C4B5A0"
              value={name}
              onChangeText={(t) => { setName(t); setError(""); }}
            />
          </Field>

          {/* Description */}
          <Field label="Description (optional)">
            <TextInput
              style={[modal.input, modal.multiline]}
              placeholder="Short description of the dish..."
              placeholderTextColor="#C4B5A0"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </Field>

          {/* Price */}
          <Field label="Price (₹) *">
            <TextInput
              style={modal.input}
              placeholder="0.00"
              placeholderTextColor="#C4B5A0"
              value={price}
              onChangeText={(t) => { setPrice(t); setError(""); }}
              keyboardType="decimal-pad"
            />
          </Field>

          {/* Category */}
          <Field label="Category">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={modal.catRow}>
              {CATEGORIES.map((c) => (
                <Pressable
                  key={c}
                  style={[modal.catChip, category === c && modal.catChipActive]}
                  onPress={() => setCategory(c)}
                >
                  <AppText variant="caption" weight={category === c ? "bold" : "regular"}
                    color={category === c ? "#FFFFFF" : "#6B7280"}>{c}</AppText>
                </Pressable>
              ))}
            </ScrollView>
          </Field>

          {/* Error */}
          {error ? (
            <AppText variant="caption" color="#EF4444" style={{ marginBottom: 12 }}>{error}</AppText>
          ) : null}

          {/* Submit */}
          <AppButton title="Add to Menu" onPress={handleAdd} style={{ marginTop: 8 }} />
          <View style={{ height: 32 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={modal.field}>
      <AppText variant="caption" weight="bold" color="#7A6E64" style={modal.fieldLabel}>{label}</AppText>
      {children}
    </View>
  );
}

const modal = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)" },
  sheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28, borderTopRightRadius: 28,
    paddingHorizontal: 20, paddingTop: 12,
    maxHeight: "90%",
  },
  handle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: "#E5E7EB", alignSelf: "center", marginBottom: 16,
  },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  closeBtn: {
    width: 36, height: 36, borderRadius: 12,
    backgroundColor: "#F3F4F6", justifyContent: "center", alignItems: "center",
  },

  vegRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  vegBtn: {
    flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6,
    paddingVertical: 10, borderRadius: 12,
    borderWidth: 1.5, borderColor: "#E5E7EB", backgroundColor: "#FAFAFA",
  },
  vegActive:    { borderColor: "#22C55E", backgroundColor: "#F0FDF4" },
  nonVegActive: { borderColor: "#EF4444", backgroundColor: "#FEF2F2" },
  vegDot: { width: 10, height: 10, borderRadius: 3 },

  field: { marginBottom: 18 },
  fieldLabel: { marginBottom: 8 },
  input: {
    backgroundColor: "#FAFAF9",
    borderRadius: 14, borderWidth: 1, borderColor: "#E9DDD2",
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 15, color: "#1C0A00",
  },
  multiline: { minHeight: 80, paddingTop: 12 },

  catRow: { gap: 8, paddingVertical: 2 },
  catChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#F3EDE8",
  },
  catChipActive: { backgroundColor: "#F28C28" },
});

// ── Main screen ────────────────────────────────────────────────────────────

export default function MenuTab() {
  const { user } = useAuth();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState<DishCategory | "All">("All");

  if (!user || user.role !== "HOMEMAKER") return <Redirect href="/(auth)/login" />;
  const app = findByApplicant(user.id, "HOMEMAKER");
  if (!app || app.status !== "APPROVED") return <Redirect href="/(homemaker)/verification-status" />;

  // Sync dishes from registry
  useEffect(() => {
    const refresh = () => setDishes([...getDishesByKitchen(user.id)]);
    refresh();
    const unsub = menuEvents.subscribe(refresh);
    return () => { unsub(); };
  }, [user.id]);

  const filtered = activeCategory === "All"
    ? dishes
    : dishes.filter((d) => d.category === activeCategory);

  const categoryFilters: (DishCategory | "All")[] = ["All", ...CATEGORIES];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <AppText variant="h2" weight="bold" color="#1C0A00">Menu</AppText>
            <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
              {dishes.length} {dishes.length === 1 ? "dish" : "dishes"} · {app.homemakerProfile?.kitchenName}
            </AppText>
          </View>
          <Pressable style={styles.addBtn} onPress={() => setShowModal(true)}>
            <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
            <AppText variant="bodySmall" weight="bold" color="#FFFFFF" style={{ marginLeft: 5 }}>
              Add Dish
            </AppText>
          </Pressable>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { label: "Total",       value: dishes.length,                               color: "#F28C28", bg: "#FFF5EB" },
            { label: "Available",   value: dishes.filter((d) => d.isAvailable).length,  color: "#22C55E", bg: "#F0FDF4" },
            { label: "Unavailable", value: dishes.filter((d) => !d.isAvailable).length, color: "#9CA3AF", bg: "#F9FAFB" },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { borderTopColor: s.color }]}>
              <AppText variant="h3" weight="bold" color={s.color}>{s.value}</AppText>
              <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 3 }}>{s.label}</AppText>
            </View>
          ))}
        </View>

        {/* Category filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {categoryFilters.map((c) => (
            <Pressable
              key={c}
              style={[styles.chip, activeCategory === c && styles.chipActive]}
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

        {/* Dish list */}
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIconWrap}>
              <MaterialCommunityIcons name="silverware-fork-knife" size={38} color="#D1C4B8" />
            </View>
            <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 16 }}>
              {activeCategory === "All" ? "No dishes yet" : `No ${activeCategory} dishes`}
            </AppText>
            <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
              {activeCategory === "All"
                ? "Tap \"Add Dish\" to start building your menu."
                : `Tap "Add Dish" and select ${activeCategory} as the category.`}
            </AppText>
            <Pressable style={styles.emptyAddBtn} onPress={() => setShowModal(true)}>
              <MaterialCommunityIcons name="plus" size={16} color="#F28C28" />
              <AppText variant="bodySmall" weight="bold" color="#F28C28" style={{ marginLeft: 6 }}>
                Add Your First Dish
              </AppText>
            </Pressable>
          </View>
        ) : (
          filtered.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onToggle={() => updateDish(dish.id, { isAvailable: !dish.isAvailable })}
              onDelete={() => deleteDish(dish.id)}
            />
          ))
        )}
      </ScrollView>

      {/* Floating add button (visible when there are dishes) */}
      {dishes.length > 0 && (
        <Pressable style={styles.fab} onPress={() => setShowModal(true)}>
          <MaterialCommunityIcons name="plus" size={26} color="#FFFFFF" />
        </Pressable>
      )}

      <HomemakerBottomBar />

      <AddDishModal
        kitchenId={user.id}
        visible={showModal}
        onClose={() => setShowModal(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 100 },

  header: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "flex-start", marginBottom: 16,
  },
  addBtn: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#F28C28",
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: 14,
    shadowColor: "#F28C28", shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25, shadowRadius: 8, elevation: 4,
  },

  statsRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  statCard: {
    flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16,
    padding: 14, alignItems: "center",
    borderTopWidth: 3, borderWidth: 1, borderColor: "#F0EBE3",
  },

  filterRow: { gap: 8, paddingBottom: 16 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, backgroundColor: "#F3EDE8",
  },
  chipActive: { backgroundColor: "#F28C28" },

  empty: {
    backgroundColor: "#FFFFFF", borderRadius: 24,
    padding: 32, alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  emptyIconWrap: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: "#FAF6F2",
    justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  emptyText: { marginTop: 8, lineHeight: 20, paddingHorizontal: 16 },
  emptyAddBtn: {
    flexDirection: "row", alignItems: "center",
    marginTop: 20, paddingHorizontal: 20, paddingVertical: 12,
    borderRadius: 14, borderWidth: 1.5, borderColor: "#F28C28",
    backgroundColor: "#FFF5EB",
  },

  fab: {
    position: "absolute", bottom: 90, right: 24,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: "#F28C28",
    justifyContent: "center", alignItems: "center",
    shadowColor: "#F28C28", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 10, elevation: 8,
  },
});
