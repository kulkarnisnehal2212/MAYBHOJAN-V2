// store/deliveryStatusRegistry.ts
// Tracks whether each delivery partner is online (accepting orders).
// Mirrors kitchenStatusRegistry — same pattern.

const statusMap = new Map<string, boolean>();

export function isDeliveryOnline(partnerId: string): boolean {
  if (!statusMap.has(partnerId)) return false; // delivery partners start OFFLINE
  return statusMap.get(partnerId)!;
}

export function setDeliveryOnline(partnerId: string, online: boolean): void {
  statusMap.set(partnerId, online);
  deliveryStatusEvents.emit(partnerId);
}

export function toggleDelivery(partnerId: string): boolean {
  const next = !isDeliveryOnline(partnerId);
  setDeliveryOnline(partnerId, next);
  return next;
}

// ── events ─────────────────────────────────────────────────────────────────
type Listener = (partnerId: string) => void;
const _ls = new Set<Listener>();
export const deliveryStatusEvents = {
  emit(id: string) { _ls.forEach((fn) => fn(id)); },
  subscribe(fn: Listener) { _ls.add(fn); return () => { _ls.delete(fn); }; },
};
