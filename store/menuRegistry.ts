// store/menuRegistry.ts
// Singleton menu store — same pattern as applicationRegistry.
// Keyed by kitchenId (the homemaker's user.id).

export type DishCategory = "Breakfast" | "Lunch" | "Dinner" | "Snacks" | "Drinks" | "Desserts";

export interface Dish {
  id: string;
  kitchenId: string;
  name: string;
  description: string;
  price: number;
  category: DishCategory;
  isVeg: boolean;
  isAvailable: boolean;
  createdAt: string;
}

export const menuRegistry: Dish[] = [];

export function addDish(dish: Omit<Dish, "id" | "createdAt">): Dish {
  const newDish: Dish = {
    ...dish,
    id: `DISH_${Date.now()}`,
    createdAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
  };
  menuRegistry.push(newDish);
  menuEvents.emit();
  return newDish;
}

export function updateDish(id: string, updates: Partial<Omit<Dish, "id" | "kitchenId">>): void {
  const idx = menuRegistry.findIndex((d) => d.id === id);
  if (idx !== -1) {
    menuRegistry[idx] = { ...menuRegistry[idx], ...updates };
    menuEvents.emit();
  }
}

export function deleteDish(id: string): void {
  const idx = menuRegistry.findIndex((d) => d.id === id);
  if (idx !== -1) {
    menuRegistry.splice(idx, 1);
    menuEvents.emit();
  }
}

export function getDishesByKitchen(kitchenId: string): Dish[] {
  return menuRegistry.filter((d) => d.kitchenId === kitchenId);
}

// ── events ─────────────────────────────────────────────────────────────────
type Listener = () => void;
const _listeners = new Set<Listener>();
export const menuEvents = {
  emit() { _listeners.forEach((fn) => fn()); },
  subscribe(fn: Listener) { _listeners.add(fn); return () => _listeners.delete(fn); },
};
