import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { RootNavigator } from "../navigation/RootNavigator";
import { QueryProvider } from "./providers/QueryProvider";

export function App() {
	return (
		<SafeAreaProvider>
			<QueryProvider>
				<StatusBar barStyle="light-content" />
				<NavigationContainer>
					<RootNavigator />
				</NavigationContainer>
			</QueryProvider>
		</SafeAreaProvider>
	);
}
