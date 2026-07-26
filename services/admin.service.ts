import apiClient from "./apiClient";
import { BackendApiResponse } from "./auth.service";

export interface PendingHomemakerResponse {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  kitchenName: string;
  houseFlat?: string;
  area?: string;
  city?: string;
  state?: string;
  pincode?: string;
  fssaiNumber: string;
  fssaiCertificateUrl: string;
  accountStatus: string;
}

export interface PendingDeliveryPartnerResponse {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  vehicleType: string;
  vehicleRegistrationNumber: string;
  city?: string;
  drivingLicenseUrl: string;
  accountStatus: string;
}

class AdminService {
  async getPendingHomemakers() {
    const res = await apiClient.get<BackendApiResponse<PendingHomemakerResponse[]>>(
      "/api/admin/homemakers/pending"
    );
    return res.data;
  }

  async getPendingDeliveryPartners() {
    const res = await apiClient.get<BackendApiResponse<PendingDeliveryPartnerResponse[]>>(
      "/api/admin/delivery-partners/pending"
    );
    return res.data;
  }

  async approveUser(userId: string) {
    const res = await apiClient.put<BackendApiResponse<string>>(
      `/api/admin/users/${userId}/approve`
    );
    return res.data;
  }

  async rejectUser(userId: string) {
    const res = await apiClient.put<BackendApiResponse<string>>(
      `/api/admin/users/${userId}/reject`
    );
    return res.data;
  }
}

export default new AdminService();
