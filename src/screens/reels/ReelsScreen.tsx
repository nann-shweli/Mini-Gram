import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { demoPosts } from "../../components/feed/PostCard";
import { colors } from "../../theme/colors";

export function ReelsScreen() {
	return (
		<SafeAreaView style={styles.page}>
			<Image source={{ uri: demoPosts[0] }} style={styles.image} />
			<View style={styles.header}>
				<Text style={styles.icon}>＋</Text>
				<Text style={styles.title}>Reels</Text>
				<Text style={styles.icon}>♧</Text>
			</View>
			<View style={styles.side}>
				<Text style={styles.action}>
					♡<Text style={styles.count}>187K</Text>
				</Text>
				<Text style={styles.action}>
					◯<Text style={styles.count}>2,151</Text>
				</Text>
				<Text style={styles.action}>
					➤<Text style={styles.count}>5,645</Text>
				</Text>
			</View>
			<View style={styles.bottom}>
				<Text style={styles.bold}>football.daily Follow</Text>
				<Text style={styles.copy}>The beautiful game, from every angle. ⚽</Text>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	page: { flex: 1, backgroundColor: colors.background },
	image: { position: "absolute", width: "100%", height: "100%" },
	header: {
		height: 58,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 17
	},
	icon: { color: "#fff", fontSize: 30 },
	title: { color: "#fff", fontSize: 24, fontWeight: "800" },
	side: { position: "absolute", right: 18, bottom: 125, gap: 21 },
	action: { color: "#fff", fontSize: 38, textAlign: "center" },
	count: { fontSize: 12, fontWeight: "700" },
	bottom: { position: "absolute", bottom: 24, left: 16, gap: 10 },
	bold: { color: "#fff", fontWeight: "700" },
	copy: { color: "#fff" }
});
