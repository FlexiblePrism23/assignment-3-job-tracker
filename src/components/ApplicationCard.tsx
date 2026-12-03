import { StyleSheet, Text, View } from "react-native";
import type { Application } from "../storage/applicationStorage";

type Props = { application: Application };
const ApplicationCard = ({ application }: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.company}>{application.company}</Text>
      <Text style={styles.jobTitle}>{application.jobTitle}</Text>
      <View style={styles.row}>
        <Text
          style={[
            styles.status,
            application.status === "Applied" && styles.applied,
            application.status === "Interview" && styles.interview,
            application.status === "Offer" && styles.offer,
            application.status === "Rejected" && styles.rejected,
          ]}
        >
          {application.status}
        </Text>
        <Text style={styles.date}>{application.dateApplied}</Text>
      </View>
    </View>
  );
};
export default ApplicationCard;
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  company: { color: "#111827", fontSize: 17, fontWeight: "700" },
  jobTitle: { color: "#374151", fontSize: 14 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  status: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  applied: { backgroundColor: "#2563EB" },
  interview: { backgroundColor: "#B45309" },
  offer: { backgroundColor: "#15803D" },
  rejected: { backgroundColor: "#DC2626" },
  date: { color: "#6B7280", fontSize: 13 },
});
