import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { demoFaces } from "../../components/feed/StoryList";
import { demoPosts } from "../../components/feed/PostCard";
import { colors } from "../../theme/colors";

export function ProfileScreen() {
	return (
		<SafeAreaView style={styles.page}>
			<ScrollView>
				<View style={styles.header}>
					<Text style={styles.icon}>＋</Text>
					<Text style={styles.title}>yourname⌄</Text>
					<Text style={styles.icon}>☰</Text>
				</View>
				<View style={styles.top}>
					<Image source={{ uri: demoFaces[0] }} style={styles.face} />
					<View style={styles.stats}>
						{[
							["12", "posts"],
							["1,284", "followers"],
							["286", "following"]
						].map(([n, l]) => (
							<Text key={l} style={styles.stat}>
								<Text style={styles.number}>{n}</Text>
								{"\n"}
								{l}
							</Text>
						))}
					</View>
				</View>
				<Text style={styles.bold}>Your Name</Text>
				<Text style={styles.copy}>
					Building things, taking photos, and finding good coffee.
				</Text>
				<View style={styles.buttons}>
					<Text style={styles.button}>Edit profile</Text>
					<Text style={styles.button}>Share profile</Text>
				</View>
				<View style={styles.grid}>
					{Array.from({ length: 12 }, (_, i) => (
						<Image key={i} source={{ uri: demoPosts[i % 2] }} style={styles.tile} />
					))}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	page: { flex: 1, backgroundColor: colors.background },
	header: {
		height: 58,
		paddingHorizontal: 17,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between"
	},
	icon: { color: "#fff", fontSize: 29 },
	title: { color: "#fff", fontSize: 24, fontWeight: "800" },
	top: { padding: 18, flexDirection: "row", alignItems: "center" },
	face: { width: 88, height: 88, borderRadius: 44 },
	stats: { flex: 1, flexDirection: "row", justifyContent: "space-around" },
	stat: { color: "#c9cdd3", textAlign: "center" },
	number: { color: "#fff", fontSize: 19, fontWeight: "700" },
	bold: { color: "#fff", fontWeight: "700", marginHorizontal: 18 },
	copy: { color: "#e5e6e8", margin: 18 },
	buttons: { flexDirection: "row", gap: 8, margin: 18 },
	button: {
		color: "#fff",
		backgroundColor: colors.surface,
		padding: 10,
		textAlign: "center",
		borderRadius: 8,
		flex: 1,
		fontWeight: "700"
	},
	grid: { flexDirection: "row", flexWrap: "wrap", gap: 2 },
	tile: { width: "33.1%", aspectRatio: 1 }
});
