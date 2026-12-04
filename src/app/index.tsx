import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationCard from "../components/ApplicationCard";
import { useApplications } from "../context/ApplicationContext";
const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const FILTERS = ["All", ...STATUSES];

const Index = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { applications, loading, loadError } = useApplications();
  const [filter, setFilter] = useState("All");
  const sorted = [...applications].sort((a, b) =>
    a.dateApplied < b.dateApplied ? 1 : a.dateApplied > b.dateApplied ? -1 : 0,
  );
  const visible =
    filter === "All" ? sorted : sorted.filter((item) => item.status === filter);
  if (loading)
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#15803D" />
      </View>
    );
  if (loadError.length > 0)
    return (
      <View style={styles.centre}>
        <Text style={styles.error}>{loadError}</Text>
      </View>
    );

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Job Application Tracker</Text>
        <Text style={styles.subtitle}>
          Keep track of your job applications!
        </Text>
      </View>
      <Pressable
        style={styles.add}
        accessibilityRole="button"
        onPress={() => router.push("/add")}
      >
        <Text style={styles.addText}>+ Add Application</Text>
      </Pressable>
      <FlatList
        data={visible}
        renderItem={({ item }) => (
          <ApplicationCard
            application={item}
            onPress={() =>
              router.push({ pathname: "/edit/[id]", params: { id: item.id } })
            }
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.summary}>
            <Text style={styles.heading}>
              Total applications: {applications.length}
            </Text>

            <View style={styles.row}>
              {STATUSES.map((status) => (
                <View
                  key={status}
                  style={[
                    styles.stat,
                    status === "Applied" && styles.applied,
                    status === "Interview" && styles.interview,
                    status === "Offer" && styles.offer,
                    status === "Rejected" && styles.rejected,
                  ]}
                >
                  <Text style={styles.statNumber}>
                    {
                      applications.filter((item) => item.status === status)
                        .length
                    }
                  </Text>
                  <Text style={styles.statLabel}>{status}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.heading}>Filter applications</Text>

            <View style={styles.row}>
              {FILTERS.map((status) => (
                <Pressable
                  key={status}
                  onPress={() => setFilter(status)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: filter === status }}
                  style={[
                    styles.filter,
                    filter === status && styles.filterSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === status && styles.filterSelectedText,
                    ]}
                  >
                    {status}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.subtle}>
              Showing {visible.length} of {applications.length}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            {applications.length === 0
              ? "No applications yet. Tap '+ Add Application' at the top to create your applications."
              : "No applications match this filter."}
          </Text>
        }
      />
    </View>
  );
};
export default Index;
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F6FBF7" },
  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#F6FBF7",
  },
  error: { color: "#DC2626", fontSize: 16, textAlign: "center" },
  header: { backgroundColor: "#15803D", padding: 16, gap: 4 },
  title: { color: "#FFFFFF", fontSize: 23, fontWeight: "700" },
  subtitle: { color: "#FFFFFF", fontSize: 13 },
  add: {
    backgroundColor: "#15803D",
    padding: 14,
    marginHorizontal: 16,
    marginTop: 14,
    alignItems: "center",
    borderRadius: 12,
  },
  addText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  list: { padding: 16 },
  summary: { gap: 10, marginBottom: 14 },
  heading: { fontSize: 16, fontWeight: "700", color: "#14532D" },
  row: { flexDirection: "row", gap: 4 },
  stat: {
    flex: 1,
    alignItems: "center",
    borderRadius: 9,
    paddingVertical: 12,
    gap: 4,
  },
  applied: { backgroundColor: "#15803D" },
  interview: { backgroundColor: "#A16207" },
  offer: { backgroundColor: "#14532D" },
  rejected: { backgroundColor: "#DC2626" },
  statNumber: { color: "#FFFFFF", fontSize: 20, fontWeight: "700" },
  statLabel: { color: "#FFFFFF", fontSize: 11, fontWeight: "600" },
  filter: {
    flex: 1,
    backgroundColor: "#E1EBE3",
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  filterSelected: { backgroundColor: "#15803D" },
  filterText: { fontSize: 11, color: "#374151", fontWeight: "600" },
  filterSelectedText: { color: "#FFFFFF" },
  subtle: { color: "#6B7280", fontSize: 13 },
  separator: { height: 10 },
  empty: { textAlign: "center", color: "#6B7280", padding: 20 },
});