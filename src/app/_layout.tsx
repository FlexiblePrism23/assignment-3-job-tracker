import { Stack } from "expo-router";
import ApplicationProvider from "../context/ApplicationContext";

const RootLayout = () => {
  return (
    <ApplicationProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ApplicationProvider>
  );
};
export default RootLayout;