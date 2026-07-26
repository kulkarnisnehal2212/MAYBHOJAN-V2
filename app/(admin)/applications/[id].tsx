// app/(admin)/applications/[id].tsx — Application review screen

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Linking,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import StatusBadge from "@/components/admin/common/StatusBadge";
import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

import applicationService from "@/services/admin/application.service";
import { useApplicationStore } from "@/store/application.store";
import { Application } from "@/types/application";

// ── helpers ────────────────────────────────────────────────────────────────

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
}

// ── sub-components ─────────────────────────────────────────────────────────

function SectionCard({ title, icon, children }: {
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  children: React.ReactNode;
}) {
  return (
    <View style={card.container}>
      <View style={card.header}>
        <View style={card.iconWrap}>
          <MaterialCommunityIcons name={icon} size={16} color="#F28C28" />
        </View>
        <AppText variant="label" weight="bold" color="#1C0A00">{title}</AppText>
      </View>
      {children}
    </View>
  );
}

const card = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
  },
});

function DetailRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <View style={dr.row}>
      <AppText variant="caption" color="#9CA3AF" style={dr.label}>{label}</AppText>
      <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={dr.value}>
        {value || "—"}
      </AppText>
    </View>
  );
}

const dr = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F4F0",
  },
  label: { flex: 1 },
  value: { flex: 2, textAlign: "right" },
});

// ── main screen ────────────────────────────────────────────────────────────

export default function ReviewApplicationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { sync } = useApplicationStore();

  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [noteInput, setNoteInput] = useState("");
  const [rejectError, setRejectError] = useState(false);
  const [changesError, setChangesError] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<{ title: string; url: string } | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    const app = await applicationService.getApplication(id);
    if (app) setApplication(app);
    setLoading(false);
  }, [id]);

  useEffect(() => { load(); }, [load]);

  // ── actions ──────────────────────────────────────────────────────────────

  const [confirmAction, setConfirmAction] = useState<{
    type: "APPROVED" | "REJECTED" | "CHANGES_REQUESTED";
    note: string;
  } | null>(null);

  const act = async (
    status: "APPROVED" | "REJECTED" | "CHANGES_REQUESTED",
    note: string,
  ) => {
    try {
      setActionLoading(true);
      setConfirmAction(null);
      const updated = await applicationService.updateStatus(id!, status, note);
      setApplication(updated);
      sync();
      setNoteInput("");
    } catch {
      console.error("Could not update application.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleApprove = () => {
    setConfirmAction({
      type: "APPROVED",
      note: noteInput.trim() || "Application approved.",
    });
  };

  const handleReject = () => {
    if (!noteInput.trim()) {
      setConfirmAction(null);
      // show inline error
      setRejectError(true);
      return;
    }
    setRejectError(false);
    setConfirmAction({ type: "REJECTED", note: noteInput.trim() });
  };

  const handleChanges = () => {
    if (!noteInput.trim()) {
      setConfirmAction(null);
      setChangesError(true);
      return;
    }
    setChangesError(false);
    setConfirmAction({ type: "CHANGES_REQUESTED", note: noteInput.trim() });
  };

  const handleAddNote = async (note: string) => {
    if (!id || !note.trim()) return;
    try {
      const updated = await applicationService.updateStatus(
        id, application!.status, note.trim(),
      );
      setApplication(updated);
      sync();
    } catch {
      console.error("Could not save note.");
    }
  };

  // ── loading / not found ───────────────────────────────────────────────────

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#F28C28" />
      </SafeAreaView>
    );
  }

  if (!application) {
    return (
      <SafeAreaView style={styles.centered}>
        <MaterialCommunityIcons name="file-search-outline" size={56} color="#D1C4B8" />
        <AppText variant="body" color="#9CA3AF" style={{ marginTop: 12 }}>Application not found.</AppText>
        <Pressable onPress={() => router.back()} style={{ marginTop: 16 }}>
          <AppText variant="bodySmall" color="#F28C28">← Go Back</AppText>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isHomemaker = application.role === "HOMEMAKER";
  const isFinished = application.status === "APPROVED" || application.status === "REJECTED";
  const accentColor = isHomemaker ? "#F28C28" : "#3B82F6";

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1C0A00" />
        </Pressable>
        <AppText variant="title" weight="bold" color="#1C0A00">Review Application</AppText>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Applicant hero card ── */}
          <View style={[styles.heroCard, { borderTopColor: accentColor }]}>
            {/* Avatar */}
            <View style={[styles.avatarWrap, { backgroundColor: `${accentColor}18` }]}>
              <AppText variant="h2" weight="bold" color={accentColor}>
                {initials(application.applicant.name)}
              </AppText>
            </View>

            <View style={styles.heroInfo}>
              <AppText variant="h3" weight="bold" color="#1C0A00">
                {application.applicant.name}
              </AppText>
              <AppText variant="caption" color="#6B7280" style={{ marginTop: 2 }}>
                {application.applicant.email}
              </AppText>
              <AppText variant="caption" color="#6B7280">
                {application.applicant.phone}
              </AppText>
              <View style={styles.heroBottom}>
                <StatusBadge status={application.status} />
                <View style={[styles.rolePill, { backgroundColor: `${accentColor}18` }]}>
                  <MaterialCommunityIcons
                    name={isHomemaker ? "storefront-outline" : "motorbike"}
                    size={12}
                    color={accentColor}
                  />
                  <AppText variant="caption" weight="bold" color={accentColor} style={{ marginLeft: 4 }}>
                    {isHomemaker ? "Homemaker" : "Delivery"}
                  </AppText>
                </View>
              </View>
            </View>
          </View>

          {/* ── Meta row ── */}
          <View style={styles.metaRow}>
            {[
              { label: "App ID",    value: application.id },
              { label: "Submitted", value: application.submittedAt },
              { label: "Updated",   value: application.updatedAt },
            ].map((m) => (
              <View key={m.label} style={styles.metaItem}>
                <AppText variant="caption" color="#9CA3AF">{m.label}</AppText>
                <AppText variant="caption" weight="bold" color="#1C0A00" style={{ marginTop: 2 }}>
                  {m.value}
                </AppText>
              </View>
            ))}
          </View>

          {/* ── Profile details ── */}
          {isHomemaker && application.homemakerProfile ? (
            <>
              <SectionCard title="Kitchen Details" icon="storefront-outline">
                <DetailRow label="Kitchen Name" value={application.homemakerProfile.kitchenName} />
                <DetailRow label="Owner Name"   value={application.homemakerProfile.ownerName} />
                <DetailRow label="Category"     value={application.homemakerProfile.category} />
                <DetailRow label="FSSAI Number" value={application.homemakerProfile.fssaiNumber} />
              </SectionCard>
              <SectionCard title="Bank Details" icon="bank-outline">
                <DetailRow label="Bank Name"      value={application.homemakerProfile.bankName} />
                <DetailRow label="Account Number" value={application.homemakerProfile.accountNumber} />
                <DetailRow label="IFSC Code"      value={application.homemakerProfile.ifscCode} />
              </SectionCard>
            </>
          ) : application.deliveryProfile ? (
            <SectionCard title="Vehicle Details" icon="motorbike">
              <DetailRow label="Vehicle Type"    value={application.deliveryProfile.vehicleType} />
              <DetailRow label="Vehicle Number"  value={application.deliveryProfile.vehicleNumber} />
              <DetailRow label="Driving License" value={application.deliveryProfile.drivingLicense} />
              <DetailRow label="Delivery Area"   value={application.deliveryProfile.deliveryArea} />
            </SectionCard>
          ) : null}

          {/* ── Documents ── */}
          {application.documents.length > 0 && (
            <SectionCard title="Documents" icon="file-document-outline">
              {application.documents.map((doc) => (
                <Pressable
                  key={doc.id}
                  style={styles.docRow}
                  onPress={() =>
                    setPreviewDoc({
                      title: doc.title,
                      url: doc.fileUrl || "https://res.cloudinary.com/dszmgf1la/image/upload/v1/sample_fssai.pdf",
                    })
                  }
                >
                  <View style={styles.docIcon}>
                    <MaterialCommunityIcons name="file-pdf-box" size={20} color="#F28C28" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="label" color="#1C0A00">{doc.title}</AppText>
                    <AppText variant="caption" color="#F28C28" weight="bold" style={{ marginTop: 2 }}>
                      Click to view certificate in pop-up
                    </AppText>
                  </View>
                  <View style={[styles.docStatus, { backgroundColor: "#F0FDF4" }]}>
                    <MaterialCommunityIcons name="check-circle" size={14} color="#22C55E" />
                    <AppText
                      variant="caption"
                      weight="bold"
                      color="#22C55E"
                      style={{ marginLeft: 4 }}
                    >
                      Uploaded
                    </AppText>
                  </View>
                </Pressable>
              ))}
            </SectionCard>
          )}

          {/* ── Timeline ── */}
          {application.timeline.length > 0 && (
            <SectionCard title="Timeline" icon="timeline-clock-outline">
              {application.timeline.map((t, i) => (
                <View key={t.id} style={styles.timelineRow}>
                  <View style={styles.timelineLeft}>
                    <View style={[styles.timelineDot, { backgroundColor: i === 0 ? "#22C55E" : "#F28C28" }]} />
                    {i < application.timeline.length - 1 && <View style={styles.timelineLine} />}
                  </View>
                  <View style={styles.timelineContent}>
                    <AppText variant="bodySmall" weight="bold" color="#1C0A00">{t.title}</AppText>
                    <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>{t.createdAt}</AppText>
                  </View>
                </View>
              ))}
            </SectionCard>
          )}

          {/* ── Admin notes ── */}
          <SectionCard title="Admin Notes" icon="note-text-outline">
            {application.notes.length === 0 ? (
              <AppText variant="caption" color="#C4B5A0" style={{ marginBottom: 14 }}>
                No notes yet.
              </AppText>
            ) : (
              application.notes.map((n) => (
                <View key={n.id} style={styles.noteItem}>
                  <View style={styles.noteHeader}>
                    <View style={styles.noteAvatar}>
                      <AppText variant="caption" weight="bold" color="#FFFFFF">A</AppText>
                    </View>
                    <AppText variant="caption" weight="bold" color="#1C0A00">{n.createdBy}</AppText>
                    <AppText variant="caption" color="#9CA3AF" style={{ marginLeft: "auto" }}>{n.createdAt}</AppText>
                  </View>
                  <AppText variant="bodySmall" color="#374151" style={{ marginTop: 8, lineHeight: 20 }}>
                    {n.message}
                  </AppText>
                </View>
              ))
            )}
            <AppInput
              label="Add Note"
              value={noteInput}
              onChangeText={setNoteInput}
              placeholder="Write reason or feedback..."
              multiline
              style={styles.noteInput}
            />
            {noteInput.trim() ? (
              <Pressable
                style={styles.addNoteBtn}
                onPress={() => { handleAddNote(noteInput.trim()); }}
              >
                <MaterialCommunityIcons name="send" size={16} color="#FFFFFF" />
                <AppText variant="bodySmall" weight="bold" color="#FFFFFF" style={{ marginLeft: 6 }}>
                  Add Note
                </AppText>
              </Pressable>
            ) : null}
          </SectionCard>

          {/* ── Decision area ── */}
          {!isFinished && (
            <View style={styles.decisionCard}>
              <View style={styles.decisionHeader}>
                <MaterialCommunityIcons name="gavel" size={18} color="#F28C28" />
                <AppText variant="title" weight="bold" color="#1C0A00" style={{ marginLeft: 8 }}>
                  Make a Decision
                </AppText>
              </View>
              <AppText variant="caption" color="#9CA3AF" style={styles.decisionHint}>
                A note is required for Reject and Request Changes. Optional for Approve.
              </AppText>

              <AppInput
                label="Note (optional for Approve)"
                value={noteInput}
                onChangeText={(t) => {
                  setNoteInput(t);
                  setRejectError(false);
                  setChangesError(false);
                  setConfirmAction(null);
                }}
                placeholder="Add context for your decision..."
                multiline
                style={styles.decisionInput}
              />

              {/* Inline confirm prompt */}
              {confirmAction && (
                <View style={[
                  styles.confirmBox,
                  {
                    backgroundColor:
                      confirmAction.type === "APPROVED" ? "#F0FDF4" :
                      confirmAction.type === "REJECTED" ? "#FEF2F2" : "#FFF7ED",
                    borderColor:
                      confirmAction.type === "APPROVED" ? "#BBF7D0" :
                      confirmAction.type === "REJECTED" ? "#FECACA" : "#FED7AA",
                  },
                ]}>
                  <AppText variant="bodySmall" weight="bold" color="#1C0A00" style={{ marginBottom: 12 }}>
                    {confirmAction.type === "APPROVED"
                      ? `Approve ${application?.applicant.name}?`
                      : confirmAction.type === "REJECTED"
                      ? "Reject this application?"
                      : "Request changes from applicant?"}
                  </AppText>
                  <View style={styles.confirmRow}>
                    <Pressable
                      style={styles.confirmCancel}
                      onPress={() => setConfirmAction(null)}
                    >
                      <AppText variant="bodySmall" weight="bold" color="#6B7280">Cancel</AppText>
                    </Pressable>
                    <Pressable
                      style={[
                        styles.confirmGo,
                        {
                          backgroundColor:
                            confirmAction.type === "APPROVED" ? "#22C55E" :
                            confirmAction.type === "REJECTED" ? "#DC2626" : "#F28C28",
                        },
                      ]}
                      onPress={() => act(confirmAction.type, confirmAction.note)}
                    >
                      {actionLoading ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                      ) : (
                        <AppText variant="bodySmall" weight="bold" color="#FFFFFF">
                          {confirmAction.type === "APPROVED" ? "Yes, Approve"
                            : confirmAction.type === "REJECTED" ? "Yes, Reject"
                            : "Send Request"}
                        </AppText>
                      )}
                    </Pressable>
                  </View>
                </View>
              )}

              {rejectError && (
                <AppText variant="caption" color="#DC2626" style={styles.inlineError}>
                  Add a rejection reason in the note above before rejecting.
                </AppText>
              )}
              {changesError && (
                <AppText variant="caption" color="#F28C28" style={styles.inlineError}>
                  Describe what changes are needed in the note above.
                </AppText>
              )}

              <AppButton
                title="✓  Approve"
                variant="primary"
                loading={false}
                onPress={handleApprove}
                style={styles.approveBtn}
              />
              <AppButton
                title="↺  Request Changes"
                variant="secondary"
                loading={false}
                onPress={handleChanges}
                style={styles.changesBtn}
              />
              <AppButton
                title="✕  Reject"
                variant="primary"
                loading={false}
                onPress={handleReject}
                style={styles.rejectBtn}
              />
            </View>
          )}

          {/* ── Finished banner ── */}
          {isFinished && (
            <View style={[styles.finishedBanner, {
              backgroundColor: application.status === "APPROVED" ? "#F0FDF4" : "#FEF2F2",
              borderColor:     application.status === "APPROVED" ? "#BBF7D0" : "#FECACA",
            }]}>
              <MaterialCommunityIcons
                name={application.status === "APPROVED" ? "check-circle" : "close-circle"}
                size={28}
                color={application.status === "APPROVED" ? "#16A34A" : "#DC2626"}
              />
              <View style={{ marginLeft: 14, flex: 1 }}>
                <AppText variant="label" weight="bold"
                  color={application.status === "APPROVED" ? "#16A34A" : "#DC2626"}
                >
                  Application {application.status === "APPROVED" ? "Approved" : "Rejected"}
                </AppText>
                <AppText variant="caption" color="#6B7280" style={{ marginTop: 3 }}>
                  Last updated {application.updatedAt}
                </AppText>
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ── Document Pop-Up Modal ── */}
      <Modal
        visible={!!previewDoc}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setPreviewDoc(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <MaterialCommunityIcons name="file-document-outline" size={22} color="#F28C28" />
                <AppText variant="title" weight="bold" color="#1C0A00" style={{ marginLeft: 8 }}>
                  {previewDoc?.title || "Certificate Document"}
                </AppText>
              </View>
              <Pressable onPress={() => setPreviewDoc(null)} style={styles.modalCloseBtn}>
                <Ionicons name="close" size={22} color="#4B5563" />
              </Pressable>
            </View>

            {/* Document View */}
            <View style={styles.modalBody}>
              {Platform.OS === "web" ? (
                <iframe
                  src={previewDoc?.url}
                  style={{ width: "100%", height: 420, border: "none", borderRadius: 12 }}
                  title="Document Preview"
                />
              ) : (
                <Image
                  source={{ uri: previewDoc?.url }}
                  style={{ width: "100%", height: 350, borderRadius: 12 }}
                  resizeMode="contain"
                />
              )}
            </View>

            {/* Modal Footer */}
            <View style={styles.modalFooter}>
              <Pressable
                style={styles.externalLinkBtn}
                onPress={() => {
                  if (previewDoc?.url) {
                    if (Platform.OS === "web") {
                      window.open(previewDoc.url, "_blank");
                    } else {
                      Linking.openURL(previewDoc.url);
                    }
                  }
                }}
              >
                <MaterialCommunityIcons name="open-in-new" size={16} color="#FFFFFF" />
                <AppText variant="bodySmall" weight="bold" color="#FFFFFF" style={{ marginLeft: 6 }}>
                  Open Full Screen
                </AppText>
              </Pressable>
              <AppButton
                title="Close"
                variant="secondary"
                onPress={() => setPreviewDoc(null)}
                style={{ flex: 1, marginLeft: 12 }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F6F2" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F8F6F2" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#F8F6F2",
    borderBottomWidth: 1,
    borderColor: "#EFE9E2",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE3",
  },

  scroll: { padding: 16, paddingBottom: 60 },

  // hero
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#F0EBE3",
    borderTopWidth: 4,
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    flexShrink: 0,
  },
  heroInfo: { flex: 1 },
  heroBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    flexWrap: "wrap",
  },
  rolePill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  // meta row
  metaRow: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    justifyContent: "space-between",
  },
  metaItem: { alignItems: "center", flex: 1 },

  // document row
  docRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F4F0",
    gap: 12,
  },
  docIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFF5EB",
    justifyContent: "center",
    alignItems: "center",
  },
  docStatus: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  // timeline
  timelineRow: { flexDirection: "row", marginBottom: 4 },
  timelineLeft: { width: 24, alignItems: "center", marginRight: 14 },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#F0EBE3",
    marginTop: 4,
    marginBottom: 4,
    borderRadius: 1,
  },
  timelineContent: { flex: 1, paddingBottom: 16 },

  // notes
  noteItem: {
    backgroundColor: "#FAFAF9",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F0EBE3",
  },
  noteHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  noteAvatar: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: "#F28C28",
    justifyContent: "center",
    alignItems: "center",
  },
  noteInput: {
    minHeight: 80,
    textAlignVertical: "top",
    marginTop: 12,
    marginBottom: 8,
  },
  addNoteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6B7280",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
    alignSelf: "flex-end",
  },

  // decision
  decisionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#F0EBE3",
    shadowColor: "#C47020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  decisionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  decisionHint: { lineHeight: 18, marginBottom: 16 },
  decisionInput: { minHeight: 80, textAlignVertical: "top", marginBottom: 16 },
  approveBtn: { marginBottom: 10 },
  changesBtn: { marginBottom: 10 },
  rejectBtn: { backgroundColor: "#DC2626", marginBottom: 0 },

  // inline confirm
  confirmBox: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  confirmRow: {
    flexDirection: "row",
    gap: 10,
  },
  confirmCancel: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  confirmGo: {
    flex: 2,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 40,
  },
  inlineError: {
    marginBottom: 12,
    lineHeight: 18,
  },

  // finished
  finishedBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
  },

  // Modal Pop-Up styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    width: "100%",
    maxWidth: 640,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  modalCloseBtn: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },
  modalBody: {
    marginVertical: 14,
    alignItems: "center",
  },
  modalFooter: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  externalLinkBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F28C28",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
});
