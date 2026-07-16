import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { ChatListScreen } from "../screens/chat/ChatListScreen";
import { FeedScreen } from "../screens/feed/FeedScreen";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { ReelsScreen } from "../screens/reels/ReelsScreen";
import { SearchScreen } from "../screens/search/SearchScreen";
import { UploadScreen } from "../screens/upload/UploadScreen";
import { MainTabParamList } from "./types";

const Tab = createBottomTabNavigator<MainTabParamList>();

const icon = (x: string) => (
	<Text style={{ color: "#fff", fontSize: 30 }}>{x}</Text>
);

export function MainNavigator() {
	return (
		<Tab.Navigator
			screenOptions={{
				headerShown: false,
				tabBarShowLabel: false,
				tabBarStyle: { backgroundColor: "#090d10", borderTopColor: "#20242a" }
			}}
		>
			<Tab.Screen
				name="Home"
				component={FeedScreen}
				options={{ tabBarIcon: () => icon("⌂") }}
			/>
			<Tab.Screen
				name="Reels"
				component={ReelsScreen}
				options={{ tabBarIcon: () => icon("▷") }}
			/>
			<Tab.Screen
				name="Create"
				component={UploadScreen}
				options={{ tabBarIcon: () => icon("＋") }}
			/>
			<Tab.Screen
				name="Explore"
				component={SearchScreen}
				options={{ tabBarIcon: () => icon("⌕") }}
			/>
			<Tab.Screen
				name="Profile"
				component={ProfileScreen}
				options={{ tabBarIcon: () => icon("◉") }}
			/>
			<Tab.Screen
				name="Messages"
				component={ChatListScreen}
				options={{ tabBarButton: () => null }}
			/>
		</Tab.Navigator>
	);
}
