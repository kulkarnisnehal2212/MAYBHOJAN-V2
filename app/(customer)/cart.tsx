// app/(customer)/cart.tsx — Cart + place order → fires to homemaker

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import CustomerBottomBar from "@/components/customer/layout/CustomerBottomBar";
import { useAuth } from "@/store/auth.store";
import {
    addToCart,
    cartEvents,
    clearCart,
    getCart,
    getCartItems,
    getCartTotal,
    removeFromCart,
    type CartItem,
} from "@/store/cartRegistry";
import { placeOrder } from "@/store/orderRegistry";

export default function CartScreen() {
  const { user } = useAuth();
  const [items, setItems]       = useState<CartItem[]>([]);
  const [total, setTotal]       = useState(0);
  const [kitchenId, setKitchenId]     = useState("");
  const [kitchenName, setKitchenName] = useState("");
  const [address, setAddress]   = useState("");
  const [note, setNote]         = useState("");
  const [placing, setPlacing]   = useState(false);

  useEffect(() => {
    const refresh = () => {
      setItems(getCartItems());
      setTotal(getCartTotal());
      const c = getCart();
      setKitchenId(c?.kitchenId ?? "");
      setKitchenName(c?.kitchenName ?? "");
    };
    refresh();
    const unsub = cartEvents.subscribe(refresh);
    return () => { unsub(); };
  }, []);

  if (!user || user.role !== "CUSTOMER") return <Redirect href="/(auth)/login" />;

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    if (!address.trim()) {
      Alert.alert("Address Required", "Please enter your delivery address.");
      return;
    }

    try {
      setPlacing(true);
      placeOrder({
        kitchenId,
        kitchenName,
        customerId: user.id,
        customerName: user.name,
        customerPhone: user.phone ?? "",
        items: items.map((i) => ({
          dishId: i.dish.id,
          name: i.dish.name,
          qty: i.qty,
          price: i.dish.price,
        })),
        total,
        address: address.trim(),
        note: note.trim() || undefined,
      });

      clearCart();
      router.replace("/(customer)/my-orders" as any);
    } catch {
      Alert.alert("Error", "Could not place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.topBar}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={20} color="#1C0A00" />
          </Pressable>
          <AppText variant="title" weight="bold" color="#1C0A00">Your Cart</AppText>
          <View style={{ width: 38 }} />
        </View>
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <MaterialCommunityIcons name="cart-outline" size={44} color="#D1C4B8" />
          </View>
          <AppText variant="title" weight="bold" color="#9C8070" style={{ marginTop: 16 }}>
            Your cart is empty
          </AppText>
          <AppText variant="bodySmall" color="#B0A090" align="center" style={styles.emptyText}>
            Browse kitchens and add dishes to get started.
          </AppText>
          <Pressable style={styles.browseBtn} onPress={() => router.replace("/(customer)" as any)}>
            <AppText variant="bodySmall" weight="bold" color="#FF6B35">Browse Kitchens</AppText>
          </Pressable>
        </View>
        <CustomerBottomBar />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={20} color="#1C0A00" />
        </Pressable>
        <AppText variant="title" weight="bold" color="#1C0A00">Your Cart</AppText>
        <Pressable onPress={clearCart}>
          <AppText variant="caption" color="#EF4444">Clear</AppText>
        </Pressable>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          {/* Kitchen tag */}
          <View style={styles.kitchenTag}>
            <MaterialCommunityIcons name="storefront-outline" size={14} color="#B35A00" />
            <AppText variant="caption" weight="bold" color="#B35A00" style={{ marginLeft: 6 }}>
              {kitchenName}
            </AppText>
          </View>

          {/* Items */}
          <View style={styles.itemsCard}>
            {items.map((item) => (
              <View key={item.dish.id} style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <View style={[styles.vegDot, { backgroundColor: item.dish.isVeg ? "#22C55E" : "#EF4444" }]} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodySmall" weight="bold" color="#1C0A00">{item.dish.name}</AppText>
                    <AppText variant="caption" color="#9CA3AF">₹{item.dish.price} each</AppText>
                  </View>
                </View>
                <View style={styles.stepper}>
                  <Pressable style={styles.stepBtn} onPress={() => removeFromCart(item.dish.id)}>
                    <MaterialCommunityIcons name="minus" size={14} color="#FF6B35" />
                  </Pressable>
                  <AppText variant="label" weight="bold" color="#1C0A00">{item.qty}</AppText>
                  <Pressable style={styles.stepBtn} onPress={() => addToCart(item.dish, kitchenId, kitchenName)}>
                    <MaterialCommunityIcons name="plus" size={14} color="#FF6B35" />
                  </Pressable>
                </View>
                <AppText variant="label" weight="bold" color="#FF6B35" style={styles.itemTotal}>
                  ₹{item.dish.price * item.qty}
                </AppText>
              </View>
            ))}
          </View>

          {/* Delivery address */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <MaterialCommunityIcons name="map-marker-outline" size={16} color="#FF6B35" />
              <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginLeft: 8 }}>
                Delivery Address *
              </AppText>
            </View>
            <TextInput
              style={styles.addressInput}
              placeholder="Enter your full delivery address..."
              placeholderTextColor="#C4B5A0"
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Note */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <MaterialCommunityIcons name="note-text-outline" size={16} color="#9CA3AF" />
              <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginLeft: 8 }}>
                Note for Kitchen <AppText variant="caption" color="#9CA3AF">(optional)</AppText>
              </AppText>
            </View>
            <TextInput
              style={styles.addressInput}
              placeholder="e.g. Less spicy, no onion..."
              placeholderTextColor="#C4B5A0"
              value={note}
              onChangeText={setNote}
            />
          </View>

          {/* Bill summary */}
          <View style={styles.billCard}>
            <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginBottom: 14 }}>
              Bill Summary
            </AppText>
            {items.map((item) => (
              <View key={item.dish.id} style={styles.billRow}>
                <AppText variant="bodySmall" color="#6B7280">
                  {item.dish.name} × {item.qty}
                </AppText>
                <AppText variant="bodySmall" color="#1C0A00">₹{item.dish.price * item.qty}</AppText>
              </View>
            ))}
            <View style={styles.billDivider} />
            <View style={styles.billRow}>
              <AppText variant="label" weight="bold" color="#1C0A00">Total</AppText>
              <AppText variant="title" weight="bold" color="#FF6B35">₹{total}</AppText>
            </View>
          </View>
        </ScrollView>

        {/* Sticky place order */}
        <View style={styles.footer}>
          <AppButton
            title={`Place Order · ₹${total}`}
            loading={placing}
            onPress={handlePlaceOrder}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  topBar: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderColor: "#F0EBE3",
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },

  kitchenTag: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFF0E0", alignSelf: "flex-start",
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 14,
  },

  itemsCard: {
    backgroundColor: "#FFFFFF", borderRadius: 20,
    paddingHorizontal: 16, marginBottom: 14,
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  itemRow: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#F8F4F0",
  },
  itemInfo: { flex: 1, flexDirection: "row", alignItems: "flex-start", gap: 10 },
  vegDot: { width: 12, height: 12, borderRadius: 3, marginTop: 3 },
  stepper: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#FFF2ED", borderRadius: 10, gap: 10,
    paddingHorizontal: 10, paddingVertical: 6, marginHorizontal: 10,
  },
  stepBtn: { width: 20, height: 20, justifyContent: "center", alignItems: "center" },
  itemTotal: { minWidth: 48, textAlign: "right" },

  sectionCard: {
    backgroundColor: "#FFFFFF", borderRadius: 18,
    padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  addressInput: {
    backgroundColor: "#FAFAF9", borderRadius: 12,
    borderWidth: 1, borderColor: "#E9DDD2",
    paddingHorizontal: 14, paddingVertical: 10,
    fontSize: 14, color: "#1C0A00", minHeight: 56,
  },

  billCard: {
    backgroundColor: "#FFFFFF", borderRadius: 18,
    padding: 18, marginBottom: 14,
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  billRow: {
    flexDirection: "row", justifyContent: "space-between",
    marginBottom: 8,
  },
  billDivider: { height: 1, backgroundColor: "#F8F4F0", marginVertical: 10 },

  footer: {
    backgroundColor: "#FFFFFF", paddingHorizontal: 16,
    paddingTop: 12, paddingBottom: 24,
    borderTopWidth: 1, borderColor: "#F0EBE3",
    shadowColor: "#000", shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06, shadowRadius: 10, elevation: 10,
  },

  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 32 },
  emptyIcon: {
    width: 88, height: 88, borderRadius: 28,
    backgroundColor: "#FAF6F2", justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#F0EBE3",
  },
  emptyText: { marginTop: 8, lineHeight: 20 },
  browseBtn: {
    marginTop: 20, paddingHorizontal: 24, paddingVertical: 12,
    borderRadius: 14, borderWidth: 1.5, borderColor: "#FF6B35",
    backgroundColor: "#FFF2ED",
  },
});
