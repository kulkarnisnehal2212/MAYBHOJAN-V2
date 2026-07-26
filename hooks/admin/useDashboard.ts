import { useEffect, useState } from "react";
import { getDashboardStats } from "@/services/admin/dashboard.service";
import { DashboardStats } from "@/types/admin";

export function useDashboard() {
  const [stats, setStats] = useState<DashboardStats>();

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);

  return {
    stats,
  };
}
