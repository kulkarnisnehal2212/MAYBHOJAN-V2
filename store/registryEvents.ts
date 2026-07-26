// store/registryEvents.ts
// Minimal event emitter — no dependencies, single module instance.
// Fires "change" whenever a new application is upserted into the registry.
// Admin screens subscribe on mount; submissions from homemaker/delivery
// screens trigger an immediate re-render of any subscribed admin screen.

type Listener = () => void;

const listeners = new Set<Listener>();

export const registryEvents = {
  emit() {
    listeners.forEach((fn) => fn());
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
