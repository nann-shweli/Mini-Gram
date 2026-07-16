import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppInput } from "../../components/common/AppInput";
import { demoPosts } from "../../components/feed/PostCard";
import { colors } from "../../theme/colors";

export function SearchScreen() {
	return (
		<SafeAreaView style={styles.page}>
			<AppInput placeholder="⌕  Search" style={styles.search} />
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.chips}
			>
				{["For you", "＋", "Football", "Travel", "Style", "Music"].map(
					(x, i) => (
						<Text key={x} style={[styles.chip, i === 0 && styles.selected]}>
							{x}
						</Text>
					)
				)}
			</ScrollView>
			<ScrollView>
				<View style={styles.grid}>
					{Array.from({ length: 21 }, (_, i) => (
						<View key={i} style={styles.tile}>
							<Image source={{ uri: demoPosts[i % 2] }} style={styles.image} />
							<Text style={styles.views}>◉ {(i + 2) * 127}K</Text>
						</View>
					))}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	page: { flex: 1, backgroundColor: colors.background },
	search: { margin: 13, backgroundColor: colors.surface, borderWidth: 0 },
	chips: { padding: 10, gap: 9 },
	chip: {
		color: "#e4e6e9",
		borderWidth: 1,
		borderColor: "#414852",
		borderRadius: 22,
		paddingHorizontal: 17,
		paddingVertical: 9
	},
	selected: { backgroundColor: "#303640", borderColor: "#303640" },
	grid: { flexDirection: "row", flexWrap: "wrap", gap: 2 },
	tile: { width: "33.1%", aspectRatio: 0.78, position: "relative" },
	image: { width: "100%", height: "100%" },
	views: {
		position: "absolute",
		bottom: 5,
		left: 6,
		color: "#fff",
		fontWeight: "700"
	}
});
