import { StyleSheet, Text, View } from "react-native";
import { PostCard, demoPosts } from "../../components/feed/PostCard";
import { StoryList } from "../../components/feed/StoryList";
import { colors } from "../../theme/colors";
import FormContainer from "../../components/common/FormContainer";

export function FeedScreen() {
	return (
		<FormContainer style={styles.page}>
			<View style={styles.header}>
				<Text style={styles.icon}>＋</Text>
				<Text style={styles.logo}>MiniGram</Text>
				<Text style={styles.icon}>♡</Text>
			</View>
			<StoryList />
			<PostCard image={demoPosts[0]} />
			<PostCard image={demoPosts[1]} author="sasha.travel" />
		</FormContainer>
	);
}

const styles = StyleSheet.create({
	page: { flex: 1, backgroundColor: colors.background },
	header: {
		height: 58,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 17
	},
	icon: { color: "#fff", fontSize: 30 },
	logo: {
		color: "#fff",
		fontSize: 29,
		fontWeight: "700",
		fontFamily: "cursive"
	}
});
