import apiClient from "./apiClient";
import { BackendApiResponse } from "./auth.service";

export interface HomemakerProfilePayload {
  kitchenName: string;
  houseFlat?: string;
  area?: string;
  city?: string;
  state?: string;
  pincode?: string;
  fssaiNumber: string;
  fssaiCertificateUrl: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
}

export interface DeliveryPartnerProfilePayload {
  fullName: string;
  phoneNumber: string;
  vehicleType: "BIKE" | "SCOOTER" | "BICYCLE";
  vehicleRegistrationNumber: string;
  drivingLicenseUrl: string;
}

export interface DocumentUploadResponse {
  message: string;
  url: string;
}

class OnboardingService {
  // Homemaker Document Upload
  async uploadFssaiDoc(file: File | Blob | { uri: string; name?: string; type?: string }) {
    const formData = new FormData();

    if (file instanceof File || file instanceof Blob) {
      formData.append("file", file);
    } else if (
      typeof file.uri === "string" &&
      (file.uri.startsWith("blob:") || file.uri.startsWith("data:"))
    ) {
      try {
        const fetchRes = await fetch(file.uri);
        const blob = await fetchRes.blob();
        formData.append("file", blob, file.name || "fssai_cert.jpg");
      } catch {
        formData.append("file", new Blob([], { type: "image/jpeg" }), "fssai_cert.jpg");
      }
    } else {
      formData.append("file", {
        uri: file.uri,
        name: file.name || "fssai_cert.jpg",
        type: file.type || "image/jpeg",
      } as any);
    }

    const res = await apiClient.post<DocumentUploadResponse>(
      "/api/homemaker/documents/fssai",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return res.data;
  }

  // Create Homemaker Profile
  async createHomemakerProfile(payload: HomemakerProfilePayload) {
    const res = await apiClient.post<BackendApiResponse<any>>(
      "/api/homemaker/profile",
      payload
    );
    return res.data;
  }

  // Get Homemaker Profile
  async getHomemakerProfile() {
    const res = await apiClient.get<BackendApiResponse<any>>(
      "/api/homemaker/profile"
    );
    return res.data;
  }

  // Delivery Partner Document Upload
  async uploadDrivingLicenseDoc(file: File | Blob | { uri: string; name?: string; type?: string }) {
    const formData = new FormData();

    if (file instanceof File || file instanceof Blob) {
      formData.append("file", file);
    } else if (
      typeof file.uri === "string" &&
      (file.uri.startsWith("blob:") || file.uri.startsWith("data:"))
    ) {
      try {
        const fetchRes = await fetch(file.uri);
        const blob = await fetchRes.blob();
        formData.append("file", blob, file.name || "driving_license.jpg");
      } catch {
        formData.append("file", new Blob([], { type: "image/jpeg" }), "driving_license.jpg");
      }
    } else {
      formData.append("file", {
        uri: file.uri,
        name: file.name || "driving_license.jpg",
        type: file.type || "image/jpeg",
      } as any);
    }

    const res = await apiClient.post<DocumentUploadResponse>(
      "/api/delivery-partner/documents/driving-license",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return res.data;
  }

  // Create Delivery Partner Profile
  async createDeliveryProfile(payload: DeliveryPartnerProfilePayload) {
    const res = await apiClient.post<BackendApiResponse<any>>(
      "/api/delivery-partner/profile",
      payload
    );
    return res.data;
  }

  // Get Delivery Partner Profile
  async getDeliveryProfile() {
    const res = await apiClient.get<BackendApiResponse<any>>(
      "/api/delivery-partner/profile"
    );
    return res.data;
  }
}

export default new OnboardingService();
