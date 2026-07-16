import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppButton } from "../../components/common/AppButton";
import { colors } from "../../theme/colors";

export function UploadScreen() {
	return (
		<SafeAreaView style={styles.page}>
			<View style={styles.header}>
				<Text style={styles.text}>Cancel</Text>
				<Text style={styles.title}>New post</Text>
				<Text style={styles.next}>Next</Text>
			</View>
			<View style={styles.empty}>
				<Text style={styles.icon}>▧</Text>
				<Text style={styles.heading}>Create something to share</Text>
				<Text style={styles.muted}>Choose a photo or video from your library.</Text>
				<View style={styles.button}>
					<AppButton label="Select from library" />
				</View>
			</View>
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
		justifyContent: "space-between",
		borderBottomWidth: 1,
		borderColor: colors.border
	},
	text: { color: "#fff" },
	title: { color: "#fff", fontSize: 19, fontWeight: "700" },
	next: { color: colors.primary, fontWeight: "800" },
	empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14 },
	icon: { color: "#fff", fontSize: 70 },
	heading: { color: "#fff", fontSize: 22, fontWeight: "700" },
	muted: { color: colors.muted },
	button: { width: 190, marginTop: 9 }
});
