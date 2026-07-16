import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../../theme/colors";

export function AppButton({
	label,
	onPress
}: {
	label: string;
	onPress?: () => void;
}) {
	return (
		<Pressable onPress={onPress} style={styles.button}>
			<Text style={styles.label}>{label}</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	button: {
		backgroundColor: colors.primary,
		borderRadius: 8,
		padding: 12,
		alignItems: "center"
	},
	label: { color: colors.text, fontWeight: "800" }
});
