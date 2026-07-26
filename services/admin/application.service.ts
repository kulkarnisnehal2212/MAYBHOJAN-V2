import adminService, { PendingDeliveryPartnerResponse, PendingHomemakerResponse } from "../admin.service";
import { loadStoredTokens } from "../apiClient";
import { findByApplicant, findById, getAll, registry, upsert } from "@/store/applicationRegistry";
import { registryEvents } from "@/store/registryEvents";
import { Application, ApplicationStatus, UserRole } from "@/types/application";

function now() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

class ApplicationService {
  async getApplications(): Promise<Application[]> {
    try {
      const { authToken } = loadStoredTokens();
      if (!authToken) {
        return [...getAll()];
      }

      const [hmRes, dpRes] = await Promise.allSettled([
        adminService.getPendingHomemakers(),
        adminService.getPendingDeliveryPartners(),
      ]);

      const fetchedApps: Application[] = [];

      if (hmRes.status === "fulfilled" && hmRes.value && Array.isArray(hmRes.value.data)) {
        hmRes.value.data.forEach((hm: PendingHomemakerResponse) => {
          const app: Application = {
            id: hm.userId,
            role: "HOMEMAKER",
            status:
              hm.accountStatus === "ACTIVE" || hm.accountStatus === "APPROVED"
                ? "APPROVED"
                : hm.accountStatus === "REJECTED"
                ? "REJECTED"
                : "SUBMITTED",
            applicant: {
              id: hm.userId,
              name: hm.fullName || "Homemaker",
              email: hm.email || "",
              phone: hm.phone || "",
            },
            homemakerProfile: {
              businessName: hm.kitchenName || "Home Kitchen",
              kitchenName: hm.kitchenName || "Home Kitchen",
              ownerName: hm.fullName || "Homemaker Owner",
              category: "Home Food",
              fssaiNumber: hm.fssaiNumber || "FSSAI Pending",
              bankName: "HDFC Bank",
              accountNumber: "XXXXXXXX1234",
              ifscCode: "HDFC0001234",
            },
            documents: hm.fssaiCertificateUrl
              ? [
                  {
                    id: `doc_fssai_${hm.userId}`,
                    title: "FSSAI Certificate",
                    fileUrl: hm.fssaiCertificateUrl,
                    status: "VERIFIED",
                    uploadedAt: "Recently",
                  },
                ]
              : [],
            timeline: [{ id: "1", title: "Profile Submitted for Admin Review", createdAt: now() }],
            notes: [],
            submittedAt: "Today",
            updatedAt: "Today",
          };
          upsert(app);
          fetchedApps.push(app);
        });
      }

      if (dpRes.status === "fulfilled" && dpRes.value && Array.isArray(dpRes.value.data)) {
        dpRes.value.data.forEach((dp: PendingDeliveryPartnerResponse) => {
          const app: Application = {
            id: dp.userId,
            role: "DELIVERY",
            status:
              dp.accountStatus === "ACTIVE" || dp.accountStatus === "APPROVED"
                ? "APPROVED"
                : dp.accountStatus === "REJECTED"
                ? "REJECTED"
                : "SUBMITTED",
            applicant: {
              id: dp.userId,
              name: dp.fullName || "Delivery Partner",
              email: dp.email || "",
              phone: dp.phone || "",
            },
            deliveryProfile: {
              vehicleType: dp.vehicleType || "BIKE",
              vehicleNumber: dp.vehicleRegistrationNumber || "",
              drivingLicense: "License Uploaded",
              deliveryArea: dp.city || "City Area",
            },
            documents: dp.drivingLicenseUrl
              ? [
                  {
                    id: `doc_dl_${dp.userId}`,
                    title: "Driving License",
                    fileUrl: dp.drivingLicenseUrl,
                    status: "VERIFIED",
                    uploadedAt: "Recently",
                  },
                ]
              : [],
            timeline: [{ id: "1", title: "Profile Submitted for Admin Review", createdAt: now() }],
            notes: [],
            submittedAt: "Today",
            updatedAt: "Today",
          };
          upsert(app);
          fetchedApps.push(app);
        });
      }

      return [...getAll()];
    } catch (err) {
      return [...getAll()];
    }
  }

  async getApplication(id: string): Promise<Application | undefined> {
    const local = findById(id);
    if (local) return local;

    // Refresh applications list from backend
    const all = await this.getApplications();
    return all.find((a) => a.id === id || a.applicant.id === id);
  }

  async getApplicationByApplicant(
    applicantId: string,
    role: UserRole
  ): Promise<Application | undefined> {
    const local = findByApplicant(applicantId, role);
    if (local) return local;

    const all = await this.getApplications();
    return all.find((a) => a.applicant.id === applicantId && a.role === role);
  }

  async updateStatus(
    id: string,
    status: ApplicationStatus,
    note?: string
  ): Promise<Application> {
    let app = findById(id);

    const userId = app?.applicant?.id || id;

    if (status === "APPROVED") {
      try {
        await adminService.approveUser(userId);
      } catch (e) {
        // Fallback for local update if backend error
      }
    } else if (status === "REJECTED") {
      try {
        await adminService.rejectUser(userId);
      } catch (e) {
        // Fallback for local update if backend error
      }
    }

    const idx = registry.findIndex((a) => a.id === id || a.applicant.id === id);
    if (idx !== -1) {
      const existingApp = registry[idx];
      const updatedNotes = note
        ? [
            ...existingApp.notes,
            {
              id: Date.now().toString(),
              message: note,
              createdAt: now(),
              createdBy: "Admin",
            },
          ]
        : existingApp.notes;

      const updated: Application = {
        ...existingApp,
        status,
        updatedAt: now(),
        notes: updatedNotes,
        timeline: [
          ...existingApp.timeline,
          {
            id: Date.now().toString(),
            title: `Status updated to ${status.replace(/_/g, " ")}`,
            createdAt: now(),
          },
        ],
      };

      registry[idx] = updated;
      registryEvents.emit();
      return { ...updated };
    }

    if (!app) {
      throw new Error(`Application ${id} not found`);
    }

    return app;
  }
}

export default new ApplicationService();
