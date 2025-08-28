import useGetColorScheme from "@/hooks/useGetColorScheme";
import { Text } from "react-native";

function AppText({ children }: { children: string }) {
  const theme = useGetColorScheme();
  return <Text style={{ color: theme.color }}>{children}</Text>;
}

export default AppText;
