import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";

export const demoFaces = [
	"https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80",
	"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
	"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
];

export function StoryList() {
	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.list}
		>
			{["Your story", "jules", "sasha", "noah"].map((name, i) => (
				<View key={name} style={styles.story}>
					<View style={styles.ring}>
						<Image source={{ uri: demoFaces[i % 3] }} style={styles.image} />
					</View>
					{i === 0 && <Text style={styles.add}>+</Text>}
					<Text style={styles.name}>{name}</Text>
				</View>
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	list: {
		padding: 11,
		gap: 13,
		borderBottomWidth: 1,
		borderColor: colors.border
	},
	story: { width: 70, alignItems: "center" },
	ring: {
		width: 66,
		height: 66,
		borderRadius: 33,
		padding: 3,
		backgroundColor: "#ef396e"
	},
	image: {
		width: "100%",
		height: "100%",
		borderRadius: 30,
		borderWidth: 2,
		borderColor: colors.background
	},
	add: {
		position: "absolute",
		top: 47,
		right: 0,
		color: "#111",
		backgroundColor: "#fff",
		borderRadius: 12,
		width: 24,
		textAlign: "center",
		fontSize: 20,
		fontWeight: "700"
	},
	name: { color: "#d9dce0", fontSize: 12, marginTop: 5 }
});
