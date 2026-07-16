import { Image, StyleSheet, View } from "react-native";
export function Avatar({
	uri,
	size = 40,
	ring = false
}: {
	uri: string;
	size?: number;
	ring?: boolean;
}) {
	return (
		<View
			style={[
				ring && styles.ring,
				{ width: size, height: size, borderRadius: size / 2 }
			]}
		>
			<Image
				source={{ uri }}
				style={{ width: "100%", height: "100%", borderRadius: size / 2 }}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	ring: { padding: 3, backgroundColor: "#ef396e" }
});
