import { Platform } from "react-native";

export const { OS } = Platform;
export const isIos = Platform.OS === "ios";
export const isAndroid = Platform.OS === "android";
export const isWeb = Platform.OS === "web";
