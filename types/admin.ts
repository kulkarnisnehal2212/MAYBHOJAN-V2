export interface DashboardStats {
  pendingApplications: number;
  pendingHomemakers: number;
  pendingDeliveryPartners: number;
  totalOrdersToday: number;
  preparingOrders: number;
  readyOrders: number;
  deliveredOrders: number;
  todayRevenue: number;
  revenueGrowth: number;
}

export interface RecentActivity {
  id: string;
  type: "APPLICATION" | "ORDER" | "DELIVERY";
  title: string;
  subtitle: string;
  createdAt: string;
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  route: string;
}
