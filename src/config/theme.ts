import { DefaultTheme, configureFonts } from "react-native-paper";

const fontConfig = {
  bodyMedium: {
    ...DefaultTheme.fonts.bodyMedium,
    fontFamily: "Inter",
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  titleMedium: {
    ...DefaultTheme.fonts.titleMedium,
    fontSize: 24,
    lineHeight: 32,
    fontFamily: "Inter",
    fontWeight: "bold" as const,
  },
};

export const CustomTheme = {
  ...DefaultTheme,
  fonts: configureFonts({ config: fontConfig }),
  colors: {
    ...DefaultTheme.colors,
    onSurface: "#333333",
    grey: {
      600: "#666",
    },
  },
};
