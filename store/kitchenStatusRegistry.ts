// store/kitchenStatusRegistry.ts
// Tracks whether each kitchen is online (accepting orders) or offline.
// Keyed by homemaker user.id. Defaults to true (online) when first seen.

const statusMap = new Map<string, boolean>();

export function isKitchenOnline(kitchenId: string): boolean {
  // Default to online if never set
  if (!statusMap.has(kitchenId)) return true;
  return statusMap.get(kitchenId)!;
}

export function setKitchenOnline(kitchenId: string, online: boolean): void {
  statusMap.set(kitchenId, online);
  kitchenStatusEvents.emit(kitchenId);
}

export function toggleKitchen(kitchenId: string): boolean {
  const next = !isKitchenOnline(kitchenId);
  setKitchenOnline(kitchenId, next);
  return next;
}

// ── events ─────────────────────────────────────────────────────────────────
type Listener = (kitchenId: string) => void;
const _listeners = new Set<Listener>();
export const kitchenStatusEvents = {
  emit(kitchenId: string) { _listeners.forEach((fn) => fn(kitchenId)); },
  subscribe(fn: Listener) {
    _listeners.add(fn);
    return () => { _listeners.delete(fn); };
  },
};
