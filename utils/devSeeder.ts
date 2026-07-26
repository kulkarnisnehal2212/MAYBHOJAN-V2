// utils/devSeeder.ts
// Development-only helper that seeds fake users + approved applications
// so you can jump straight to any dashboard without going through
// the full registration + admin approval flow.
//
// Called by the dev quick-login buttons on the login screen.
// Remove this file (and the buttons) before shipping to production.

import { upsert } from "@/store/applicationRegistry";
import { registryEvents } from "@/store/registryEvents";
import { userRegistry } from "@/store/userRegistry";

// ── seed a homemaker ───────────────────────────────────────────────────────

export function seedHomemaker() {
  const EMAIL    = "homemaker@dev.com";
  const PASSWORD = "Dev@1234";
  const USER_ID  = "HM_DEV_001";

  // Register user if not already present
  const existing = userRegistry.find((u) => u.email === EMAIL);
  if (!existing) {
    userRegistry.push({
      id: USER_ID,
      name: "Priya Sharma",
      email: EMAIL,
      phone: "+91 9876543210",
      password: PASSWORD,
      role: "HOMEMAKER",
    });
  }

  // Upsert an APPROVED application
  upsert({
    id: "HM_DEV_APP_001",
    role: "HOMEMAKER",
    status: "APPROVED",
    applicant: {
      id: USER_ID,
      name: "Priya Sharma",
      email: EMAIL,
      phone: "+91 9876543210",
    },
    homemakerProfile: {
      businessName: "Priya's Home Kitchen",
      kitchenName:  "Priya's Home Kitchen",
      ownerName:    "Priya Sharma",
      category:     "Veg",
      fssaiNumber:  "12345678901234",
      bankName:     "HDFC Bank",
      accountNumber:"50100123456789",
      ifscCode:     "HDFC0001234",
    },
    documents: [],
    timeline: [{ id: "1", title: "Application Approved (Dev Seed)", createdAt: "Now" }],
    notes: [],
    submittedAt: "Dev",
    updatedAt:   "Dev",
  });

  registryEvents.emit();
  return { email: EMAIL, password: PASSWORD, id: USER_ID };
}

// ── seed a delivery partner ────────────────────────────────────────────────

export function seedDelivery() {  const EMAIL    = "delivery@dev.com";
  const PASSWORD = "Dev@1234";
  const USER_ID  = "DL_DEV_001";

  const existing = userRegistry.find((u) => u.email === EMAIL);
  if (!existing) {
    userRegistry.push({
      id: USER_ID,
      name: "Rahul Singh",
      email: EMAIL,
      phone: "+91 9999988888",
      password: PASSWORD,
      role: "DELIVERY",
    });
  }

  upsert({
    id: "DL_DEV_APP_001",
    role: "DELIVERY",
    status: "APPROVED",
    applicant: {
      id: USER_ID,
      name: "Rahul Singh",
      email: EMAIL,
      phone: "+91 9999988888",
    },
    deliveryProfile: {
      vehicleType:    "Bike",
      vehicleNumber:  "MH12AB1234",
      drivingLicense: "DEV_LICENSE",
      deliveryArea:   "Pune",
    },
    documents: [{ id: "1", title: "Driving License", fileUrl: "", status: "VERIFIED", uploadedAt: "Dev" }],
    timeline: [{ id: "1", title: "Application Approved (Dev Seed)", createdAt: "Now" }],
    notes: [],
    submittedAt: "Dev",
    updatedAt:   "Dev",
  });

  registryEvents.emit();
  return { email: EMAIL, password: PASSWORD, id: USER_ID };
}

// ── seed a customer ────────────────────────────────────────────────────────

export function seedCustomer() {
  const EMAIL    = "customer@dev.com";
  const PASSWORD = "Dev@1234";
  const USER_ID  = "CU_DEV_001";

  const existing = userRegistry.find((u) => u.email === EMAIL);
  if (!existing) {
    userRegistry.push({
      id: USER_ID,
      name: "Anjali Mehta",
      email: EMAIL,
      phone: "+91 9876500001",
      password: PASSWORD,
      role: "CUSTOMER",
    });
  }

  registryEvents.emit();
  return { email: EMAIL, password: PASSWORD, id: USER_ID };
}
