// store/applicationRegistry.ts
// True singleton registry for applications.
// Imported by both application.store.tsx and application.service.ts.
// Because this module has NO React dependencies, Metro guarantees a single
// instance across the entire JS bundle — so writes from (homemaker) or
// (delivery) are immediately readable by (admin) without any bridge.

import { Application } from "@/types/application";

// The one and only array. Never replace this reference — only mutate it.
export const registry: Application[] = [];

export function upsert(app: Application): void {
  const idx = registry.findIndex((a) => a.id === app.id);
  if (idx !== -1) {
    registry[idx] = app;
  } else {
    registry.push(app);
  }
}

export function findById(id: string): Application | undefined {
  return registry.find((a) => a.id === id);
}

export function findByApplicant(
  applicantId: string,
  role: "HOMEMAKER" | "DELIVERY",
): Application | undefined {
  return registry.find(
    (a) => a.applicant.id === applicantId && a.role === role,
  );
}

export function getAll(): Application[] {
  return registry;
}
