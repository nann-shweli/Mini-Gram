import { Image, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme/colors";
import { Avatar } from "../common/Avatar";
import { demoFaces } from "./StoryList";

export const demoPosts = [
	"https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80",
	"https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80"
];

export function PostCard({
	image,
	author = "leo.messi"
}: {
	image: string;
	author?: string;
}) {
	return (
		<View style={styles.post}>
			<View style={styles.head}>
				<Avatar uri={demoFaces[1]} size={34} />
				<View>
					<Text style={styles.bold}>
						{author} <Text style={styles.blue}>●</Text>
					</Text>
					<Text style={styles.sub}>Buenos Aires, Argentina</Text>
				</View>
				<Text style={styles.more}>•••</Text>
			</View>
			<Image source={{ uri: image }} style={styles.image} />
			<Text style={styles.actions}>
				♡ ◯ ➤ <Text style={styles.save}>♧</Text>
			</Text>
			<Text style={styles.bold}>2,147,903 likes</Text>
			<Text style={styles.copy}>
				<Text style={styles.bold}>{author} </Text>A night to remember. Forever
				grateful. 🏆
			</Text>
			<Text style={styles.comments}>View all 184 comments</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	post: { paddingBottom: 16, borderBottomWidth: 1, borderColor: "#20242a" },
	head: {
		height: 59,
		paddingHorizontal: 13,
		flexDirection: "row",
		alignItems: "center",
		gap: 9
	},
	bold: { color: colors.text, fontWeight: "700" },
	blue: { color: "#349aff" },
	sub: { color: colors.muted, fontSize: 12 },
	more: { color: "#fff", marginLeft: "auto" },
	image: { width: "100%", height: 430 },
	actions: {
		color: "#fff",
		fontSize: 29,
		paddingHorizontal: 13,
		paddingTop: 8
	},
	save: { marginLeft: "auto" },
	copy: { color: "#e8e9eb", lineHeight: 20, paddingHorizontal: 13 },
	comments: { color: colors.muted, paddingHorizontal: 13, marginTop: 5 }
});
