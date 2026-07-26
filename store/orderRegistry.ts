// store/orderRegistry.ts
// Singleton order store — the backbone of the customer→homemaker→delivery flow.
//
// Flow:
//   1. Customer browses kitchens, picks dishes → placeOrder()
//   2. Homemaker sees new PENDING order → acceptOrder() / rejectOrder()
//   3. Homemaker marks PREPARING → markPreparing(), then READY → markReady()
//   4. Delivery partner sees READY orders → assignDelivery()
//   5. Delivery partner marks DELIVERED → markDelivered()
//
// Every mutation calls orderEvents.emit() so all three roles re-render live.

export type OrderStatus =
  | "PENDING"
  | "ACCEPTED"
  | "PREPARING"
  | "READY"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export interface OrderItem {
  dishId: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  kitchenId: string;       // homemaker's user.id
  kitchenName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryPartnerId?: string;
  deliveryPartnerName?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  address: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

// ── singleton ──────────────────────────────────────────────────────────────

export const orderRegistry: Order[] = [];

function now(): string {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

// ── writes ─────────────────────────────────────────────────────────────────

export function placeOrder(payload: Omit<Order, "id" | "status" | "createdAt" | "updatedAt">): Order {
  const order: Order = {
    ...payload,
    id: `ORD_${Date.now()}`,
    status: "PENDING",
    createdAt: now(),
    updatedAt: now(),
  };
  orderRegistry.push(order);
  orderEvents.emit();
  return order;
}

function mutate(id: string, updates: Partial<Order>): Order | undefined {
  const idx = orderRegistry.findIndex((o) => o.id === id);
  if (idx === -1) return undefined;
  orderRegistry[idx] = { ...orderRegistry[idx], ...updates, updatedAt: now() };
  orderEvents.emit();
  return orderRegistry[idx];
}

export const acceptOrder    = (id: string) => mutate(id, { status: "ACCEPTED" });
export const rejectOrder    = (id: string) => mutate(id, { status: "CANCELLED" });
export const markPreparing  = (id: string) => mutate(id, { status: "PREPARING" });
export const markReady      = (id: string) => mutate(id, { status: "READY" });
export const markDelivered  = (id: string) => mutate(id, { status: "DELIVERED" });
export const cancelOrder    = (id: string) => mutate(id, { status: "CANCELLED" });

export function assignDelivery(id: string, partnerId: string, partnerName: string): Order | undefined {
  return mutate(id, { deliveryPartnerId: partnerId, deliveryPartnerName: partnerName, status: "OUT_FOR_DELIVERY" });
}

// ── reads ──────────────────────────────────────────────────────────────────

export function getOrdersByKitchen(kitchenId: string): Order[] {
  return [...orderRegistry.filter((o) => o.kitchenId === kitchenId)].reverse();
}

export function getOrdersByCustomer(customerId: string): Order[] {
  return [...orderRegistry.filter((o) => o.customerId === customerId)].reverse();
}

export function getOrdersByDeliveryPartner(partnerId: string): Order[] {
  return [...orderRegistry.filter((o) => o.deliveryPartnerId === partnerId)].reverse();
}

export function getReadyOrders(): Order[] {
  return orderRegistry.filter((o) => o.status === "READY");
}

export function getOrderById(id: string): Order | undefined {
  return orderRegistry.find((o) => o.id === id);
}

// ── events ─────────────────────────────────────────────────────────────────

type Listener = () => void;
const _listeners = new Set<Listener>();
export const orderEvents = {
  emit()  { _listeners.forEach((fn) => fn()); },
  subscribe(fn: Listener) { _listeners.add(fn); return () => _listeners.delete(fn); },
};
