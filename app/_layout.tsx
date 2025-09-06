import useGetColorScheme from "@/hooks/useGetColorScheme";
import { Stack } from "expo-router";

export default function RootLayout() {
  const theme = useGetColorScheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#777" },
        headerTitleStyle: { color: theme.color },
        headerTintColor: theme.color,
      }}
    >
      <Stack.Screen name="index" options={{ title: "First Screen" }} />
      <Stack.Screen name="(tab)" options={{ headerShown: false }} />
    </Stack>
  );
}
