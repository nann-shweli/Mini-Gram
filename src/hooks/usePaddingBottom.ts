import { useSafeAreaInsets } from "react-native-safe-area-context";

export const usePaddingBottom = () => {
	const { bottom } = useSafeAreaInsets();

	const paddingBottom = Math.max(bottom, 16);

	return { paddingBottom };
};
