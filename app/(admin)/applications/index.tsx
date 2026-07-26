// app/(admin)/applications/index.tsx

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ApplicationCard from "@/components/admin/applications/ApplicationCard";
import ApplicationTabs, { ApplicationFilter } from "@/components/admin/applications/ApplicationTabs";
import EmptyState from "@/components/admin/common/EmptyState";
import SearchBar from "@/components/admin/common/SearchBar";
import AdminBottomBar from "@/components/admin/layout/AdminBottomBar";
import AppText from "@/components/common/AppText";

import { useApplicationStore } from "@/store/application.store";
import { ApplicationStatus } from "@/types/application";

const STATUS_MAP: Record<ApplicationFilter, ApplicationStatus[]> = {
  ALL:          [],
  PENDING:      ["SUBMITTED", "UNDER_REVIEW"],
  UNDER_REVIEW: ["UNDER_REVIEW", "DOCUMENT_VERIFICATION"],
  APPROVED:     ["APPROVED"],
  REJECTED:     ["REJECTED"],
};

export default function ApplicationsListScreen() {
  const router = useRouter();
  const { applications, sync } = useApplicationStore();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ApplicationFilter>("ALL");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    sync();
  }, [sync]);

  const onRefresh = () => {
    setRefreshing(true);
    sync();
    setTimeout(() => setRefreshing(false), 300);
  };

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const matchesFilter =
        filter === "ALL" || STATUS_MAP[filter].includes(app.status);
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        app.applicant.name.toLowerCase().includes(q) ||
        app.applicant.email.toLowerCase().includes(q) ||
        app.applicant.phone.includes(q) ||
        app.id.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [applications, filter, search]);

  const pendingCount = useMemo(
    () => applications.filter(
      (a) => a.status === "SUBMITTED" || a.status === "UNDER_REVIEW",
    ).length,
    [applications],
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <AppText variant="h2" weight="bold" color="#1C0A00">Applications</AppText>
          <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 2 }}>
            {applications.length} total · {pendingCount} pending review
          </AppText>
        </View>
        {pendingCount > 0 && (
          <View style={styles.pendingBadge}>
            <MaterialCommunityIcons name="clock-alert-outline" size={14} color="#FFFFFF" />
            <AppText variant="caption" color="#FFFFFF" weight="bold" style={{ marginLeft: 4 }}>
              {pendingCount}
            </AppText>
          </View>
        )}
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search by name, email, phone..."
        />
      </View>

      {/* Filter tabs */}
      <ApplicationTabs selected={filter} onChange={setFilter} />

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <EmptyState
            title="No Applications"
            subtitle={
              search
                ? "No results match your search."
                : filter !== "ALL"
                ? `No ${filter.toLowerCase().replace("_", " ")} applications.`
                : "Applications will appear here once submitted."
            }
          />
        }
        renderItem={({ item }) => (
          <ApplicationCard
            id={item.id}
            applicantName={item.applicant.name}
            role={item.role}
            status={item.status}
            submittedAt={item.submittedAt}
            phone={item.applicant.phone}
            email={item.applicant.email}
            onPress={() =>
              router.push({
                pathname: "/(admin)/applications/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
      />

      <AdminBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F6F2" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  pendingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F59E0B",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 4,
  },
  searchWrap: { paddingHorizontal: 20 },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
});
