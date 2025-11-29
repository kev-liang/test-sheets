// hooks/useLayout.ts
import { useWindowDimensions } from "react-native";

export const useLayout = () => {
  const { width, height } = useWindowDimensions();

  // Responsive spacing based on screen size
  const getSpacing = (base = 20) => {
    if (width < 375) return Math.round(base * 0.8); // Small phones
    if (width > 414) return Math.round(base * 1.2); // Large phones
    return base;
  };

  return {
    spacing: {
      screenPadding: getSpacing(20),
      topPadding: getSpacing(16),
      section: getSpacing(24),
    },
    screenWidth: width,
    screenHeight: height,
    isSmallScreen: width < 375,
    isLargeScreen: width > 414,
  };
};
