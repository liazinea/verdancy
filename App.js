import { StatusBar } from "expo-status-bar";
import Navigation from "./routes/Navigation";
import { useFonts } from "expo-font";
import { SafeAreaView, StyleSheet } from "react-native";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";

export default function App() {
  const [fontsLoaded] = useFonts({
    Bowlby: require("./assets/fonts/BowlbyOneSC-Regular.ttf"),
    Lavishly: require("./assets/fonts/LavishlyYours-Regular.ttf"),
    Darker: require("./assets/fonts/DarkerGrotesque-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <ActionSheetProvider>
      <SafeAreaView style={styles.app}>
        <StatusBar style="auto" />
        <Navigation />
      </SafeAreaView>
    </ActionSheetProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: "#1E2633" },
});
