import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppInput } from "../../components/common/AppInput";
import { demoFaces, StoryList } from "../../components/feed/StoryList";
import { colors } from "../../theme/colors";

export function ChatListScreen() {
	return (
		<SafeAreaView style={styles.page}>
			<View style={styles.header}>
				<Text style={styles.title}>yourname⌄</Text>
				<Text style={styles.icon}>✎</Text>
			</View>
			<AppInput placeholder="⌕  Search" style={styles.search} />
			<StoryList />
			<View style={styles.pills}>
				<Text style={styles.on}>● Primary</Text>
				<Text style={styles.pill}>General</Text>
				<Text style={styles.pill}>Requests</Text>
			</View>
			<ScrollView>
				{["Shwe Li", "Noah Kim", "sasha.travel", "May"].map((x, i) => (
					<View key={x} style={styles.row}>
						<Image source={{ uri: demoFaces[i % 3] }} style={styles.face} />
						<View style={styles.grow}>
							<Text style={styles.bold}>{x}</Text>
							<Text style={styles.sub}>
								{i ? "Sent a photo" : "See you at 8?"} · {i + 1}h
							</Text>
						</View>
						{i < 3 && <View style={styles.dot} />}
					</View>
				))}
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	page: { flex: 1, backgroundColor: colors.background },
	header: {
		height: 58,
		paddingHorizontal: 18,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between"
	},
	title: { color: "#fff", fontSize: 25, fontWeight: "800" },
	icon: { color: "#fff", fontSize: 28 },
	search: { margin: 13, backgroundColor: colors.surface, borderWidth: 0 },
	pills: { flexDirection: "row", gap: 9, padding: 13 },
	pill: {
		backgroundColor: colors.surface,
		padding: 12,
		color: "#e6e7e8",
		borderRadius: 10,
		flex: 1,
		textAlign: "center"
	},
	on: {
		backgroundColor: "#fff",
		padding: 12,
		color: colors.background,
		borderRadius: 10,
		flex: 1,
		textAlign: "center"
	},
	row: { padding: 14, flexDirection: "row", alignItems: "center", gap: 13 },
	face: { width: 58, height: 58, borderRadius: 29 },
	grow: { flex: 1 },
	bold: { color: "#fff", fontWeight: "700" },
	sub: { color: colors.muted, marginTop: 4 },
	dot: {
		width: 10,
		height: 10,
		borderRadius: 5,
		backgroundColor: colors.primary
	}
});
