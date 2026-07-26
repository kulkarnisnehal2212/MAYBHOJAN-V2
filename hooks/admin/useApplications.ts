// hooks/admin/useApplications.ts

import { useCallback, useEffect, useState } from "react";
import applicationService from "@/services/admin/application.service";
import { Application, ApplicationStatus } from "@/types/application";

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await applicationService.getApplications();
      setApplications(data);
    } catch {
      setError("Unable to load applications");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const getApplication = useCallback(async (id: string) => {
    return applicationService.getApplication(id);
  }, []);

  const updateStatus = async (
    id: string,
    status: ApplicationStatus,
    note?: string,
  ) => {
    const updated = await applicationService.updateStatus(id, status, note);

    setApplications((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );

    return updated;
  };

  return {
    loading,
    refreshing,
    error,
    applications,

    refresh: loadApplications,

    getApplication,

    approve: (id: string, note?: string) => updateStatus(id, "APPROVED", note),

    reject: (id: string, note?: string) => updateStatus(id, "REJECTED", note),

    requestChanges: (id: string, note?: string) =>
      updateStatus(id, "CHANGES_REQUESTED", note),
  };
}
