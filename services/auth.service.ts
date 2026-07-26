import apiClient, { setAuthTokens } from "./apiClient";

export interface RegisterRequestPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface ResendOtpPayload {
  email: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface BackendApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  fullName: string;
  email: string;
  role: "CUSTOMER" | "HOMEMAKER" | "DELIVERY_PARTNER" | "ADMIN";
  accountStatus:
    | "EMAIL_VERIFICATION_PENDING"
    | "PROFILE_INCOMPLETE"
    | "PROFILE_PENDING_APPROVAL"
    | "APPROVED"
    | "REJECTED"
    | "ACTIVE"
    | "DISABLED"
    | "SUSPENDED";
}

class AuthService {
  async registerCustomer(payload: RegisterRequestPayload) {
    const res = await apiClient.post<BackendApiResponse<void>>(
      "/auth/customer/register",
      payload
    );
    return res.data;
  }

  async registerHomemaker(payload: RegisterRequestPayload) {
    const res = await apiClient.post<BackendApiResponse<void>>(
      "/auth/homemaker/register",
      payload
    );
    return res.data;
  }

  async registerDeliveryPartner(payload: RegisterRequestPayload) {
    const res = await apiClient.post<BackendApiResponse<void>>(
      "/auth/delivery-partner/register",
      payload
    );
    return res.data;
  }

  async verifyOtp(payload: VerifyOtpPayload) {
    const res = await apiClient.post<BackendApiResponse<void>>(
      "/auth/verify-otp",
      payload
    );
    return res.data;
  }

  async resendOtp(payload: ResendOtpPayload) {
    const res = await apiClient.post<BackendApiResponse<void>>(
      "/auth/resend-otp",
      payload
    );
    return res.data;
  }

  async login(payload: LoginPayload) {
    const res = await apiClient.post<BackendApiResponse<LoginResponseData>>(
      "/auth/login",
      payload
    );
    const data = res.data.data;
    if (data && data.accessToken) {
      setAuthTokens(data.accessToken, data.refreshToken);
    }
    return res.data;
  }

  async logout(refreshTokenToken?: string) {
    try {
      if (refreshTokenToken) {
        await apiClient.post("/auth/logout", { refreshToken: refreshTokenToken });
      }
    } finally {
      setAuthTokens(null, null);
    }
  }
}

export default new AuthService();
