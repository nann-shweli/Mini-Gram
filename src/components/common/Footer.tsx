import { ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { usePaddingBottom } from "../../hooks/usePaddingBottom";
// import { useTheme } from "@/hooks/useTheme";

type FooterProps = {
	style?: StyleProp<ViewStyle>;
	children: ReactNode;
};

const Footer = ({ style, children }: FooterProps) => {
	// const { themeColors } = useTheme();
	const { paddingBottom } = usePaddingBottom();

	const containerStyle = [
		{
			paddingBottom
			// backgroundColor: themeColors.container.backgroundColor
		}
	];

	return (
		<View style={[styles.container, containerStyle, style]}>{children}</View>
	);
};

const styles = StyleSheet.create({
	container: {
		padding: 12,
		gap: 8
	}
});

export default Footer;
