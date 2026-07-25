// app/(delivery)/verification-pending.tsx
// Polls registry every 4 s.
// APPROVED → verification-approved
// REJECTED → verification-rejected

import { Redirect, router } from "expo-router";
import { useCallback, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import VerificationPending from "@/components/delivery/status/VerificationPending";
import applicationService from "@/services/admin/application.service";
import { useAuth } from "@/store/auth.store";

export default function VerificationPendingScreen() {
  const { user, updateVerification } = useAuth();

  // All hooks before any conditional return
  const pollStatus = useCallback(async () => {
    if (!user) return;
    try {
      const app = await applicationService.getApplicationByApplicant(
        user.id,
        "DELIVERY",
      );
      if (!app) return;

      updateVerification(app.status as any);

      if (app.status === "APPROVED") {
        router.replace("/(delivery)/verification-approved");
      } else if (app.status === "REJECTED") {
        const lastNote = app.notes[app.notes.length - 1];
        router.replace({
          pathname: "/(delivery)/verification-rejected",
          params: { reason: lastNote?.message ?? "" },
        });
      }
    } catch {
      // silent
    }
  }, [user?.id]);

  useEffect(() => {
    pollStatus();
    const interval = setInterval(pollStatus, 4000);
    return () => clearInterval(interval);
  }, [pollStatus]);

  // Guard after all hooks
  if (!user) return <Redirect href="/(auth)/login" />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF9F5" }}>
      <VerificationPending onRefresh={pollStatus} />
    </SafeAreaView>
  );
}
