// store/application.store.tsx
// Single source of truth for all applications.
// Every write goes through applicationRegistry (singleton array).
// After each write, registryEvents.emit() notifies any admin screen
// that is subscribed via useRegistrySync() to pull fresh state.

import { registry, upsert } from "@/store/applicationRegistry";
import { registryEvents } from "@/store/registryEvents";
import { Application, ApplicationStatus, UserRole } from "@/types/application";
import React, {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useReducer,
} from "react";

// ── payload types ──────────────────────────────────────────────────────────

export interface SubmitHomemakerPayload {
  applicantId: string;
  applicantName: string;
  email: string;
  phone: string;
  kitchenName: string;
  ownerName: string;
  fssaiNumber: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}

export interface SubmitDeliveryPayload {
  applicantId: string;
  applicantName: string;
  email: string;
  phone: string;
  vehicleType: string;
  vehicleNumber: string;
  drivingLicense: string;
  deliveryArea: string;
}

// ── helpers ────────────────────────────────────────────────────────────────

function now() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ── reducer ────────────────────────────────────────────────────────────────

interface State { applications: Application[] }

type Action =
  | { type: "UPSERT"; payload: Application }
  | { type: "UPDATE_STATUS"; id: string; status: ApplicationStatus; note?: string }
  | { type: "SYNC" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SYNC":
      return { applications: [...registry] };

    case "UPSERT": {
      upsert(action.payload);
      return { applications: [...registry] };
    }

    case "UPDATE_STATUS": {
      const idx = registry.findIndex((a) => a.id === action.id);
      if (idx === -1) return state;
      const app = registry[idx];
      const newNotes = action.note
        ? [...app.notes, {
            id: Date.now().toString(),
            message: action.note,
            createdAt: now(),
            createdBy: "Admin",
          }]
        : app.notes;
      const updated: Application = {
        ...app,
        status: action.status,
        updatedAt: now(),
        notes: newNotes,
        timeline: [
          ...app.timeline,
          {
            id: Date.now().toString(),
            title: `Status changed to ${action.status.replace(/_/g, " ")}`,
            createdAt: now(),
          },
        ],
      };
      registry[idx] = updated;
      return { applications: [...registry] };
    }

    default:
      return state;
  }
}

// ── context ────────────────────────────────────────────────────────────────

interface ContextValue {
  applications: Application[];
  getApplication: (id: string) => Application | undefined;
  getByApplicant: (applicantId: string, role: UserRole) => Application | undefined;
  submitHomemaker: (payload: SubmitHomemakerPayload) => Application;
  submitDelivery: (payload: SubmitDeliveryPayload) => Application;
  updateStatus: (id: string, status: ApplicationStatus, note?: string) => Application | undefined;
  sync: () => void;
}

const ApplicationContext = createContext<ContextValue | null>(null);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    applications: [...registry],
  });

  // Subscribe to external registry events (e.g. from another screen/tab)
  useEffect(() => {
    const unsub = registryEvents.subscribe(() => {
      dispatch({ type: "SYNC" });
    });
    return () => { unsub(); };
  }, []);

  const sync = useCallback(() => dispatch({ type: "SYNC" }), []);

  const getApplication = useCallback(
    (id: string) => state.applications.find((a) => a.id === id),
    [state.applications],
  );

  const getByApplicant = useCallback(
    (applicantId: string, role: UserRole) =>
      state.applications.find(
        (a) => a.applicant.id === applicantId && a.role === role,
      ),
    [state.applications],
  );

  const submitHomemaker = useCallback(
    (payload: SubmitHomemakerPayload): Application => {
      const existing = registry.find(
        (a) => a.applicant.id === payload.applicantId && a.role === "HOMEMAKER",
      );
      const id = existing?.id ?? `HM${Date.now()}`;
      const app: Application = {
        id,
        role: "HOMEMAKER",
        status: "SUBMITTED",
        applicant: {
          id: payload.applicantId,
          name: payload.applicantName,
          email: payload.email,
          phone: payload.phone,
        },
        homemakerProfile: {
          businessName: payload.kitchenName,
          kitchenName: payload.kitchenName,
          ownerName: payload.ownerName,
          category: "Veg",
          fssaiNumber: payload.fssaiNumber,
          bankName: payload.bankName,
          accountNumber: payload.accountNumber,
          ifscCode: payload.ifscCode,
        },
        documents: [],
        timeline: [{ id: "1", title: "Application Submitted", createdAt: now() }],
        notes: [],
        submittedAt: now(),
        updatedAt: now(),
      };
      dispatch({ type: "UPSERT", payload: app });
      // Notify admin screens on other navigators
      registryEvents.emit();
      return app;
    },
    [],
  );

  const submitDelivery = useCallback(
    (payload: SubmitDeliveryPayload): Application => {
      const existing = registry.find(
        (a) => a.applicant.id === payload.applicantId && a.role === "DELIVERY",
      );
      const id = existing?.id ?? `DL${Date.now()}`;
      const app: Application = {
        id,
        role: "DELIVERY",
        status: "SUBMITTED",
        applicant: {
          id: payload.applicantId,
          name: payload.applicantName,
          email: payload.email,
          phone: payload.phone,
        },
        deliveryProfile: {
          vehicleType: payload.vehicleType,
          vehicleNumber: payload.vehicleNumber,
          drivingLicense: payload.drivingLicense,
          deliveryArea: payload.deliveryArea,
        },
        documents: [{
          id: "1",
          title: "Driving License",
          fileUrl: "",
          status: "PENDING",
          uploadedAt: now(),
        }],
        timeline: [{ id: "1", title: "Application Submitted", createdAt: now() }],
        notes: [],
        submittedAt: now(),
        updatedAt: now(),
      };
      dispatch({ type: "UPSERT", payload: app });
      // Notify admin screens on other navigators
      registryEvents.emit();
      return app;
    },
    [],
  );

  const updateStatus = useCallback(
    (id: string, status: ApplicationStatus, note?: string) => {
      dispatch({ type: "UPDATE_STATUS", id, status, note });
      registryEvents.emit();
      return registry.find((a) => a.id === id);
    },
    [],
  );

  return (
    <ApplicationContext.Provider
      value={{
        applications: state.applications,
        getApplication,
        getByApplicant,
        submitHomemaker,
        submitDelivery,
        updateStatus,
        sync,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplicationStore() {
  const ctx = useContext(ApplicationContext);
  if (!ctx) throw new Error("useApplicationStore must be inside ApplicationProvider");
  return ctx;
}
