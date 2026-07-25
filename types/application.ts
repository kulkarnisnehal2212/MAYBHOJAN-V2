// types/application.ts

export type UserRole = "HOMEMAKER" | "DELIVERY";

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "DOCUMENT_VERIFICATION"
  | "CHANGES_REQUESTED"
  | "APPROVED"
  | "REJECTED";

export interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface Document {
  id: string;
  title: string;
  fileUrl: string;
  status: "PENDING" | "VERIFIED" | "REJECTED";
  uploadedAt: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
}

export interface AdminNote {
  id: string;
  message: string;
  createdAt: string;
  createdBy: string;
}

export interface HomemakerProfile {
  businessName: string;
  kitchenName: string;
  ownerName: string;
  category: string;
  fssaiNumber: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}

export interface DeliveryProfile {
  vehicleType: string;
  vehicleNumber: string;
  drivingLicense: string;
  deliveryArea: string;
}

export interface Application {
  id: string;

  role: UserRole;

  status: ApplicationStatus;

  applicant: Applicant;

  homemakerProfile?: HomemakerProfile;

  deliveryProfile?: DeliveryProfile;

  documents: Document[];

  timeline: TimelineEvent[];

  notes: AdminNote[];

  submittedAt: string;

  updatedAt: string;
}
