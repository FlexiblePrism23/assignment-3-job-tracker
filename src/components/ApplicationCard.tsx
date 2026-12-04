import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Application } from "../storage/applicationStorage";

type Props = { application: Application; onPress: () => void };
const ApplicationCard = ({ application, onPress }: Props) => {
  return (
    <Pressable style={styles.card} onPress={onPress} accessibilityRole="button">
      <Text style={styles.company}>{application.company}</Text>
      <Text style={styles.jobTitle}>{application.jobTitle}</Text>
      <View style={styles.row}>
        <Text
          style={[
            styles.status,
            application.status === "Interview" && styles.interview,
            application.status === "Applied" && styles.applied,
            application.status === "Rejected" && styles.rejected,
            application.status === "Offer" && styles.offer,
          ]}
        >
          {application.status}
        </Text>
        <Text style={styles.date}>{application.dateApplied}</Text>
      </View>
    </Pressable>
  );
};
export default ApplicationCard;
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E1EBE3",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  company: { color: "#14532D", fontSize: 17, fontWeight: "700" },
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
  applied: { backgroundColor: "#15803D" },
  interview: { backgroundColor: "#A16207" },
  offer: { backgroundColor: "#14532D" },
  rejected: { backgroundColor: "#DC2626" },
  date: { color: "#6B7280", fontSize: 13 },
});
