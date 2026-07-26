// services/admin/dashboard.service.ts
// Computes live dashboard stats from applicationRegistry.

import { getAll } from "@/store/applicationRegistry";
import { DashboardStats } from "@/types/admin";

export async function getDashboardStats(): Promise<DashboardStats> {
  const apps = getAll();

  const pendingHomemakers = apps.filter(
    (a) =>
      a.role === "HOMEMAKER" &&
      (a.status === "SUBMITTED" || a.status === "UNDER_REVIEW"),
  ).length;

  const pendingDeliveryPartners = apps.filter(
    (a) =>
      a.role === "DELIVERY" &&
      (a.status === "SUBMITTED" || a.status === "UNDER_REVIEW"),
  ).length;

  return {
    pendingApplications: pendingHomemakers + pendingDeliveryPartners,
    pendingHomemakers,
    pendingDeliveryPartners,
    totalOrdersToday: 0,
    preparingOrders: 0,
    readyOrders: 0,
    deliveredOrders: 0,
    todayRevenue: 0,
    revenueGrowth: 0,
  };
}
