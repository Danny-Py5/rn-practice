import AppText from "@/components/AppText";
import useGetColorScheme from "@/hooks/useGetColorScheme";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const theme = useGetColorScheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.background,
      }}
    >
      <Text style={{ color: theme.color }}>
        Edit app/index.tsx to edit this screen.
      </Text>
      <Pressable onPress={() => router.push("/(tab)/home")}>
        <AppText>{"Go to home"}</AppText>
      </Pressable>
    </View>
  );
}
