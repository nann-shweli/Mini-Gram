import React, { Children, ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import {
	KeyboardStickyView,
	KeyboardAwareScrollView
} from "react-native-keyboard-controller";

import Footer from "./Footer";
import { usePaddingBottom } from "../../hooks/usePaddingBottom";
import { isIos } from "../../utils/native";

type FormContainerProps = {
	style?: StyleProp<ViewStyle>;
	children: ReactNode | ReactNode[];
	full?: boolean;
};

const FormContainer = ({ children, style, full }: FormContainerProps) => {
	const { paddingBottom } = usePaddingBottom();
	const footerChildren = Children.toArray(children).filter(
		(child: any) => child.type === Footer
	);

	const contentChildren = Children.toArray(children).filter(
		(child: any) => child.type !== Footer
	);

	const bottomOffset = paddingBottom + 250;
	const offset = {
		closed: isIos ? 0 : -16,
		opened: isIos ? 24 : paddingBottom - 16
	};

	const contentContainerStyle = {
		paddingHorizontal: full ? 0 : 16,
		paddingBottom
	};

	return (
		<>
			<KeyboardAwareScrollView
				contentContainerStyle={[contentContainerStyle, style]}
				bottomOffset={bottomOffset}
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
			>
				<View>{contentChildren}</View>
			</KeyboardAwareScrollView>
			{footerChildren ? (
				<KeyboardStickyView offset={offset}>
					{footerChildren}
				</KeyboardStickyView>
			) : null}
		</>
	);
};

export default FormContainer;
