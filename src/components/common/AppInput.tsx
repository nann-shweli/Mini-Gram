import { StyleSheet, TextInput } from "react-native";
import { colors } from "../../theme/colors";

export function AppInput(props: React.ComponentProps<typeof TextInput>) {
	return (
		<TextInput
			placeholderTextColor={colors.muted}
			style={styles.input}
			{...props}
		/>
	);
}

const styles = StyleSheet.create({
	input: {
		color: colors.text,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 8,
		padding: 13
	}
});
