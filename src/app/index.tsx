import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationForm from "../components/ApplicationForm";

const Index = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ApplicationForm />
    </View>
  );
};
export default Index;
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: "#F8FAFC" } });
