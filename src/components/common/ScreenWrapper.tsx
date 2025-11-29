// components/ScreenWrapper.tsx
import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLayout } from "@/hooks/useLayout";

interface ScreenWrapperProps extends ViewProps {
  children: React.ReactNode;
  safeArea?: boolean;
  customPadding?: {
    horizontal?: number;
    top?: number;
    bottom?: number;
  };
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  safeArea = true,
  customPadding,
  style,
  ...props
}) => {
  const { spacing } = useLayout();

  const containerStyle = [
    styles.container,
    {
      paddingHorizontal: customPadding?.horizontal ?? spacing.screenPadding,
      paddingTop: customPadding?.top ?? spacing.topPadding,
      paddingBottom: customPadding?.bottom ?? spacing.screenPadding,
    },
    style,
  ];

  const Container = safeArea ? SafeAreaView : View;

  return (
    <Container style={containerStyle} {...props}>
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
