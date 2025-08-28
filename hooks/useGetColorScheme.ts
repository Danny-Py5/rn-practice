import { useColorScheme } from "react-native";

export default function useGetColorScheme() {
  const colorScheme = useColorScheme();
  if (colorScheme === "dark") {
    return {
      color: "#fff",
      background: "#000",
    };
  } else {
    return {
      color: "#000",
      background: "#fff",
    };
  }
}
