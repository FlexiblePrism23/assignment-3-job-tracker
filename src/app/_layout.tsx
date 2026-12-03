import { Stack } from "expo-router";
import ApplicationProvider from "../context/ApplicationContext";

const RootLayout = () => {
  return (
    <ApplicationProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="add" options={{ title: "Add Application" }} />
      </Stack>
    </ApplicationProvider>
  );
};
export default RootLayout;
