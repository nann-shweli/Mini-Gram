import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";
import { AppButton } from "../../components/common/AppButton";
import { AppInput } from "../../components/common/AppInput";
import { useSessionStore } from "../../store/sessionStore";
import { colors } from "../../theme/colors";

const schema = z.object({
	email: z.string().email(),
	password: z.string().min(8)
});

type Values = z.infer<typeof schema>;

export function LoginScreen() {
	const login = useSessionStore((x) => x.setAccessToken);
	const { register, setValue, handleSubmit } = useForm<Values>({
		resolver: zodResolver(schema)
	});
	register("email");
	register("password");

	return (
		<View style={styles.page}>
			<Text style={styles.logo}>MiniGram</Text>
			<AppInput
				placeholder="Email"
				autoCapitalize="none"
				onChangeText={(x) => setValue("email", x)}
			/>
			<AppInput
				placeholder="Password"
				secureTextEntry
				onChangeText={(x) => setValue("password", x)}
			/>
			<AppButton
				label="Sign in"
				onPress={handleSubmit(() => login("development-session"))}
			/>
			<Text style={styles.help}>Forgot password? · Create account</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	page: {
		flex: 1,
		backgroundColor: colors.background,
		justifyContent: "center",
		padding: 24,
		gap: 13
	},
	logo: {
		color: "#fff",
		fontSize: 34,
		fontWeight: "800",
		textAlign: "center",
		marginBottom: 26
	},
	help: { color: colors.muted, textAlign: "center", marginTop: 10 }
});
