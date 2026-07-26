// store/auth.store.ts
import React, {
  createContext,
  useContext,
  useReducer,
  ReactNode,
} from "react";
import authService from "@/services/auth.service";

export type UserRole = "ADMIN" | "HOMEMAKER" | "DELIVERY" | "DELIVERY_PARTNER" | "CUSTOMER" | null;

export type VerificationStatus =
  | "NONE"
  | "EMAIL_VERIFICATION_PENDING"
  | "PROFILE_INCOMPLETE"
  | "PROFILE_PENDING_APPROVAL"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "ACTIVE"
  | "REJECTED"
  | "CHANGES_REQUESTED";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
}

type AuthAction =
  | { type: "LOGIN"; payload: AuthUser }
  | { type: "LOGOUT" }
  | {
      type: "UPDATE_VERIFICATION";
      payload: {
        status: VerificationStatus;
        rejectionReason?: string;
      };
    };

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return {
        user: action.payload,
        isAuthenticated: true,
      };
    case "LOGOUT":
      return initialState;
    case "UPDATE_VERIFICATION":
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          verificationStatus: action.payload.status,
          rejectionReason: action.payload.rejectionReason,
        },
      };
    default:
      return state;
  }
}

interface AuthContextValue extends AuthState {
  login: (user: AuthUser) => void;
  logout: () => void;
  updateVerification: (
    status: VerificationStatus,
    rejectionReason?: string,
  ) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = (user: AuthUser) => {
    dispatch({ type: "LOGIN", payload: user });
  };

  const logout = () => {
    authService.logout();
    dispatch({ type: "LOGOUT" });
  };

  const updateVerification = (
    status: VerificationStatus,
    rejectionReason?: string,
  ) => {
    dispatch({ type: "UPDATE_VERIFICATION", payload: { status, rejectionReason } });
  };

  return (
    <AuthContext.Provider
      value={{ ...state, login, logout, updateVerification }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
