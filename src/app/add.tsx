import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationForm from "../components/ApplicationForm";
import { useApplications } from "../context/ApplicationContext";

const Add = () => {
  const insets = useSafeAreaInsets();
  const { loading, loadError } = useApplications();

  if (loading)
    return (
      <View style={styles.centre}>
        <ActivityIndicator color="#2563EB" size="large" />
      </View>
    );
  if (loadError.length > 0)
    return (
      <View style={styles.centre}>
        <Text style={styles.error}>{loadError}</Text>
      </View>
    );
  return (
    <View style={[styles.screen, { paddingBottom: insets.bottom }]}>
      <ApplicationForm />
    </View>
  );
};
export default Add;
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  centre: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8FAFC",
    padding: 16,
  },
  error: { color: "#DC2626", textAlign: "center" },
});
