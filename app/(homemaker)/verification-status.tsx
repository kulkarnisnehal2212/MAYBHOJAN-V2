// app/(homemaker)/verification-status.tsx
// Polls the registry every 4 s. Reflects admin decisions in real time.

import { Ionicons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import applicationService from "@/services/admin/application.service";
import { useAuth } from "@/store/auth.store";
import { ApplicationStatus } from "@/types/application";

// ── step pipeline ─────────────────────────────────────────────────────────

type StepState = "done" | "active" | "pending";

const PIPELINE: { label: string; sub: string }[] = [
  { label: "Business Details", sub: "Kitchen info received" },
  { label: "Application Submitted", sub: "In the review queue" },
  { label: "Admin Review", sub: "Being assessed by our team" },
  { label: "Account Activated", sub: "You're ready to cook!" },
];

function getStates(status: ApplicationStatus): StepState[] {
  const map: Record<ApplicationStatus, StepState[]> = {
    DRAFT:                 ["done", "pending", "pending", "pending"],
    SUBMITTED:             ["done", "done",    "pending", "pending"],
    UNDER_REVIEW:          ["done", "done",    "active",  "pending"],
    DOCUMENT_VERIFICATION: ["done", "done",    "done",    "active" ],
    CHANGES_REQUESTED:     ["done", "done",    "active",  "pending"],
    APPROVED:              ["done", "done",    "done",    "done"   ],
    REJECTED:              ["done", "done",    "done",    "done"   ],
  };
  return map[status] ?? ["done", "pending", "pending", "pending"];
}

// ── status meta ───────────────────────────────────────────────────────────

const META: Record<ApplicationStatus, {
  icon: string; bg: string; color: string; title: string; sub: string;
}> = {
  DRAFT: {
    icon: "create-outline", bg: "#F3F4F6", color: "#6B7280",
    title: "Draft Saved",
    sub: "Complete your application to submit it for review.",
  },
  SUBMITTED: {
    icon: "time-outline", bg: "#FFF7ED", color: "#F59E0B",
    title: "In Review Queue",
    sub: "We've received your application and will begin reviewing it shortly.",
  },
  UNDER_REVIEW: {
    icon: "search-outline", bg: "#EFF6FF", color: "#3B82F6",
    title: "Under Review",
    sub: "Our team is currently reviewing your business information.",
  },
  DOCUMENT_VERIFICATION: {
    icon: "document-text-outline", bg: "#F5F3FF", color: "#8B5CF6",
    title: "Document Verification",
    sub: "We are verifying the documents you have submitted.",
  },
  CHANGES_REQUESTED: {
    icon: "alert-circle-outline", bg: "#FEF2F2", color: "#EF4444",
    title: "Changes Requested",
    sub: "Admin has requested changes. See the note below.",
  },
  APPROVED: {
    icon: "checkmark-circle", bg: "#F0FDF4", color: "#22C55E",
    title: "Congratulations! 🎉",
    sub: "Your kitchen is now live on MayBhojan. Customers can start ordering!",
  },
  REJECTED: {
    icon: "close-circle", bg: "#FEF2F2", color: "#EF4444",
    title: "Application Rejected",
    sub: "Unfortunately your application was not approved at this time.",
  },
};

// ── component ─────────────────────────────────────────────────────────────

export default function VerificationStatusScreen() {
  const { user, updateVerification } = useAuth();
  const [status, setStatus] = useState<ApplicationStatus>("SUBMITTED");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);

  // All hooks must be declared before any conditional returns
  const poll = useCallback(async () => {
    if (!user) return;
    try {
      const app = await applicationService.getApplicationByApplicant(
        user.id, "HOMEMAKER",
      );
      if (!app) return;
      setStatus(app.status);
      const lastNote = app.notes[app.notes.length - 1];
      setNote(lastNote?.message ?? "");
      updateVerification(
        app.status as any,
        app.status === "REJECTED" ? (lastNote?.message ?? "") : undefined,
      );
      if (app.status === "APPROVED") router.replace("/(homemaker)");
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    poll();
    const id = setInterval(poll, 4000);
    return () => clearInterval(id);
  }, [poll]);

  // Guard after all hooks are declared
  if (!user) return <Redirect href="/(auth)/login" />;

  const meta = META[status];
  const states = getStates(status);
  const isRejected = status === "REJECTED";
  const isApproved = status === "APPROVED";
  const isDone = isRejected || isApproved;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Status icon */}
        <View style={[styles.iconWrap, { backgroundColor: meta.bg }]}>
          {loading ? (
            <ActivityIndicator size="large" color={meta.color} />
          ) : (
            <Ionicons name={meta.icon as any} size={56} color={meta.color} />
          )}
        </View>

        <AppText variant="h2" weight="bold" align="center" style={styles.title}>
          {meta.title}
        </AppText>
        <AppText variant="body" align="center" color="#6B7280" style={styles.sub}>
          {meta.sub}
        </AppText>

        {/* Progress pipeline */}
        {!isRejected && (
          <View style={styles.pipeline}>
            <AppText variant="label" weight="bold" color="#1C0A00" style={styles.pipeTitle}>
              Application Progress
            </AppText>
            {PIPELINE.map((step, i) => (
              <PipelineRow
                key={i}
                label={step.label}
                sub={step.sub}
                state={states[i]}
                last={i === PIPELINE.length - 1}
              />
            ))}
          </View>
        )}

        {/* Admin note */}
        {note ? (
          <View style={[
            styles.noteCard,
            { borderColor: isRejected ? "#FECACA" : "#FED7AA",
              backgroundColor: isRejected ? "#FEF2F2" : "#FFF7ED" }
          ]}>
            <View style={styles.noteHeader}>
              <Ionicons
                name={isRejected ? "close-circle-outline" : "chatbubble-outline"}
                size={16}
                color={isRejected ? "#EF4444" : "#F28C28"}
              />
              <AppText variant="label" weight="bold"
                color={isRejected ? "#DC2626" : "#B35A00"}
                style={{ marginLeft: 6 }}
              >
                {isRejected ? "Rejection Reason" : "Admin Note"}
              </AppText>
            </View>
            <AppText variant="body" color="#374151" style={styles.noteText}>
              {note}
            </AppText>
          </View>
        ) : null}

        {/* Estimated time */}
        {!isDone && (
          <View style={styles.etaBadge}>
            <Ionicons name="time-outline" size={15} color="#F28C28" />
            <AppText variant="caption" color="#B35A00" style={{ marginLeft: 6 }}>
              Approval usually takes 24–48 hours
            </AppText>
          </View>
        )}
      </ScrollView>

      {/* Footer actions */}
      <View style={styles.footer}>
        {isRejected ? (
          <>
            <AppButton
              title="Resubmit Application"
              variant="primary"
              onPress={() => router.replace("/(homemaker)/business-info")}
            />
            <View style={{ height: 10 }} />
            <AppButton
              title="Contact Support"
              variant="secondary"
              onPress={() => Alert.alert("Support", "Email: support@maybhojan.com")}
            />
          </>
        ) : isApproved ? (
          <AppButton
            title="Go to Dashboard"
            variant="primary"
            onPress={() => router.replace("/(homemaker)")}
          />
        ) : (
          <AppButton
            title="Refresh Status"
            variant="secondary"
            onPress={poll}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

// ── PipelineRow ────────────────────────────────────────────────────────────

function PipelineRow({
  label, sub, state, last,
}: { label: string; sub: string; state: StepState; last: boolean }) {
  const iconName =
    state === "done" ? "checkmark-circle" :
    state === "active" ? "radio-button-on" : "ellipse-outline";
  const iconColor =
    state === "done" ? "#22C55E" :
    state === "active" ? "#F28C28" : "#D1D5DB";
  const labelColor =
    state === "pending" ? "#9CA3AF" : "#1C0A00";

  return (
    <View style={styles.pipeRow}>
      {/* Left: icon + connector */}
      <View style={styles.pipeLeft}>
        <Ionicons name={iconName as any} size={22} color={iconColor} />
        {!last && (
          <View style={[
            styles.connector,
            state === "done" && styles.connectorDone,
          ]} />
        )}
      </View>
      {/* Right: text */}
      <View style={styles.pipeText}>
        <AppText variant="label" weight={state !== "pending" ? "bold" : "regular"} color={labelColor}>
          {label}
        </AppText>
        {state !== "pending" && (
          <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
            {sub}
          </AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFF9F5" },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 16,
    alignItems: "center",
  },
  iconWrap: {
    width: 104,
    height: 104,
    borderRadius: 52,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  title: { marginBottom: 10, color: "#1C0A00" },
  sub: { lineHeight: 24, marginBottom: 28, paddingHorizontal: 8 },
  pipeline: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F0E6DC",
    marginBottom: 16,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  pipeTitle: { marginBottom: 20 },
  pipeRow: { flexDirection: "row", marginBottom: 4 },
  pipeLeft: { alignItems: "center", width: 28, marginRight: 14 },
  connector: {
    width: 2,
    flex: 1,
    minHeight: 28,
    backgroundColor: "#E5E7EB",
    borderRadius: 1,
    marginTop: 4,
    marginBottom: 4,
  },
  connectorDone: { backgroundColor: "#22C55E" },
  pipeText: { flex: 1, paddingBottom: 20 },
  noteCard: {
    width: "100%",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    marginBottom: 16,
  },
  noteHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  noteText: { lineHeight: 22 },
  etaBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5E8",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#FFD9AC",
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderColor: "#F0E6DC",
    backgroundColor: "#FFF9F5",
  },
});
