import useGetColorScheme from "@/hooks/useGetColorScheme";
import React from "react";
import { Text, View } from "react-native";

export default function SettingsScreen() {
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
      <Text style={{ color: theme.color }}>Settings</Text>
    </View>
  );
}
