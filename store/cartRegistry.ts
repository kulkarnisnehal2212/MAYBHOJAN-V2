// store/cartRegistry.ts
// Per-customer cart — one cart at a time (single kitchen constraint).
// If a customer adds a dish from a different kitchen, the cart is cleared first.

import { Dish } from "@/store/menuRegistry";

export interface CartItem {
  dish: Dish;
  qty: number;
}

interface Cart {
  kitchenId: string;
  kitchenName: string;
  items: CartItem[];
}

// Singleton — one cart for the whole session
let cart: Cart | null = null;

export function getCart(): Cart | null {
  return cart;
}

export function getCartItems(): CartItem[] {
  return cart?.items ?? [];
}

export function getCartTotal(): number {
  return (cart?.items ?? []).reduce((sum, i) => sum + i.dish.price * i.qty, 0);
}

export function getCartCount(): number {
  return (cart?.items ?? []).reduce((sum, i) => sum + i.qty, 0);
}

export function addToCart(dish: Dish, kitchenId: string, kitchenName: string): "added" | "cleared_and_added" {
  // Different kitchen — clear and start fresh
  if (cart && cart.kitchenId !== kitchenId) {
    cart = { kitchenId, kitchenName, items: [] };
    const existing = cart.items.find((i) => i.dish.id === dish.id);
    if (existing) existing.qty += 1;
    else cart.items.push({ dish, qty: 1 });
    cartEvents.emit();
    return "cleared_and_added";
  }
  if (!cart) cart = { kitchenId, kitchenName, items: [] };
  const existing = cart.items.find((i) => i.dish.id === dish.id);
  if (existing) existing.qty += 1;
  else cart.items.push({ dish, qty: 1 });
  cartEvents.emit();
  return "added";
}

export function removeFromCart(dishId: string): void {
  if (!cart) return;
  const idx = cart.items.findIndex((i) => i.dish.id === dishId);
  if (idx === -1) return;
  if (cart.items[idx].qty > 1) cart.items[idx].qty -= 1;
  else cart.items.splice(idx, 1);
  if (cart.items.length === 0) cart = null;
  cartEvents.emit();
}

export function clearCart(): void {
  cart = null;
  cartEvents.emit();
}

// ── events ─────────────────────────────────────────────────────────────────
type Listener = () => void;
const _listeners = new Set<Listener>();
export const cartEvents = {
  emit() { _listeners.forEach((fn) => fn()); },
  subscribe(fn: Listener) { _listeners.add(fn); return () => _listeners.delete(fn); },
};
