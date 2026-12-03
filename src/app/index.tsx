import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationForm from "../components/ApplicationForm";
import { useApplications } from "../context/ApplicationContext";

const Index = () => {
  const { applications, loading, loadError } = useApplications();
  const insets = useSafeAreaInsets();
  // Early returns avoid drawing the form before reading saved data.
  if (loading) return <View style={styles.centre}><ActivityIndicator size="large" color="#2563EB" /></View>;
  if (loadError.length > 0) return <View style={styles.centre}><Text style={styles.error}>{loadError}</Text></View>;
  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* This counter automatically redraws when the Context changes. */}
      <Text style={styles.counter}>Saved Applications: {applications.length}</Text>
      <ApplicationForm />
    </View>
  );
};
export default Index;
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  centre: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16, backgroundColor: "#F8FAFC" },
  counter: { backgroundColor: "#1D4ED8", color: "#FFFFFF", fontSize: 18, fontWeight: "bold", padding: 16, textAlign: "center" },
  error: { color: "#DC2626", fontSize: 16, textAlign: "center" },
});