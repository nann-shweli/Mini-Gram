import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSessionStore } from "../../store/sessionStore";
import { colors } from "../../theme/colors";

export function SettingsScreen() {
	const logout = useSessionStore((x) => x.setAccessToken);
	return (
		<SafeAreaView style={styles.page}>
			<View style={styles.content}>
				<Text style={styles.title}>Settings</Text>
				{["Account", "Notifications", "Privacy", "Help"].map((x) => (
					<Text key={x} style={styles.item}>
						{x} ›
					</Text>
				))}
				<Pressable onPress={() => logout(null)}>
					<Text style={styles.logout}>Log out</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	page: { flex: 1, backgroundColor: colors.background },
	content: { padding: 22, gap: 22 },
	title: { color: "#fff", fontSize: 25, fontWeight: "800" },
	item: {
		color: "#fff",
		fontSize: 17,
		borderBottomWidth: 1,
		borderColor: colors.border,
		paddingBottom: 16
	},
	logout: { color: colors.danger, fontSize: 17, fontWeight: "700" }
});
