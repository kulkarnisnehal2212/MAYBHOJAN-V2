import { registry, upsert } from "@/store/applicationRegistry";
import { registryEvents } from "@/store/registryEvents";
import { Application, ApplicationStatus, UserRole } from "@/types/application";
import applicationService from "@/services/admin/application.service";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";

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

function now() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface State {
  applications: Application[];
}

type Action =
  | { type: "SET_APPLICATIONS"; payload: Application[] }
  | { type: "UPSERT"; payload: Application }
  | { type: "UPDATE_STATUS"; id: string; status: ApplicationStatus; note?: string }
  | { type: "SYNC" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_APPLICATIONS":
      return { applications: action.payload };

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
        ? [
            ...app.notes,
            {
              id: Date.now().toString(),
              message: action.note,
              createdAt: now(),
              createdBy: "Admin",
            },
          ]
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

interface ContextValue {
  applications: Application[];
  getApplication: (id: string) => Application | undefined;
  getByApplicant: (applicantId: string, role: UserRole) => Application | undefined;
  submitHomemaker: (payload: SubmitHomemakerPayload) => Application;
  submitDelivery: (payload: SubmitDeliveryPayload) => Application;
  updateStatus: (id: string, status: ApplicationStatus, note?: string) => Promise<Application | undefined>;
  sync: () => Promise<void>;
}

const ApplicationContext = createContext<ContextValue | null>(null);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    applications: [...registry],
  });

  const sync = useCallback(async () => {
    try {
      const apps = await applicationService.getApplications();
      dispatch({ type: "SET_APPLICATIONS", payload: apps });
    } catch {
      dispatch({ type: "SYNC" });
    }
  }, []);

  useEffect(() => {
    sync();
    const unsubscribe = registryEvents.subscribe(() => {
      sync();
    });
    return () => {
      unsubscribe();
    };
  }, [sync]);

  const getApplication = useCallback(
    (id: string) => state.applications.find((a) => a.id === id || a.applicant.id === id),
    [state.applications]
  );

  const getByApplicant = useCallback(
    (applicantId: string, role: UserRole) =>
      state.applications.find(
        (a) => a.applicant.id === applicantId && a.role === role
      ),
    [state.applications]
  );

  const submitHomemaker = useCallback(
    (payload: SubmitHomemakerPayload): Application => {
      const existing = registry.find(
        (a) => a.applicant.id === payload.applicantId && a.role === "HOMEMAKER"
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
      registryEvents.emit();
      return app;
    },
    []
  );

  const submitDelivery = useCallback(
    (payload: SubmitDeliveryPayload): Application => {
      const existing = registry.find(
        (a) => a.applicant.id === payload.applicantId && a.role === "DELIVERY"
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
        documents: [
          {
            id: "1",
            title: "Driving License",
            fileUrl: "",
            status: "PENDING",
            uploadedAt: now(),
          },
        ],
        timeline: [{ id: "1", title: "Application Submitted", createdAt: now() }],
        notes: [],
        submittedAt: now(),
        updatedAt: now(),
      };
      dispatch({ type: "UPSERT", payload: app });
      registryEvents.emit();
      return app;
    },
    []
  );

  const updateStatus = useCallback(
    async (id: string, status: ApplicationStatus, note?: string) => {
      const updated = await applicationService.updateStatus(id, status, note);
      sync();
      return updated;
    },
    [sync]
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
