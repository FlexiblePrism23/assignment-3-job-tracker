import { Link, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationForm from "../../components/ApplicationForm";
import { useApplications } from "../../context/ApplicationContext";

const Edit = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { applications, loading, loadError } = useApplications();
  const insets = useSafeAreaInsets();
  const application = applications.filter((item) => item.id === id)[0];

  if (loading)

    return (
      <View style={styles.centre}>
        <ActivityIndicator color="#15803D" size="large" />
      </View>
    );
  if (loadError.length > 0)

    return (
      <View style={styles.centre}>
        <Text style={styles.error}>{loadError}</Text>
      </View>
    );

  if (!application) {

    return (
      <View style={styles.centre}>
        <Text style={styles.error}>Application not found.</Text>
        <Link href="/" style={styles.link}>
          Return to applications
        </Link>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { paddingBottom: insets.bottom }]}>
      <ApplicationForm key={application.id} application={application} />
    </View>
  );
};
export default Edit;

const styles = StyleSheet.create({

  screen: { flex: 1, backgroundColor: "#F6FBF7" },
  centre: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6FBF7",
    padding: 16,
    gap: 12,
  },
  error: { color: "#DC2626", textAlign: "center" },
  link: { color: "#15803D", fontWeight: "600" },
});