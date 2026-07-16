import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthNavigator } from "./AuthNavigator";
import { MainNavigator } from "./MainNavigator";
import { useSessionStore } from "../store/sessionStore";

const Stack = createNativeStackNavigator();

export function RootNavigator() {
	const accessToken = useSessionStore((state) => state.accessToken);
	return (
		<Stack.Navigator screenOptions={{ headerShown: false }}>
			{accessToken ? (
				<Stack.Screen name="Main" component={MainNavigator} />
			) : (
				<Stack.Screen name="Login" component={AuthNavigator} />
			)}
		</Stack.Navigator>
	);
}
