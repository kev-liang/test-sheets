import { StyleSheet } from "react-native";
import { IconButton, Surface, Text, useTheme } from "react-native-paper";

const EmptyProjects = () => {
  const theme = useTheme();

  const styles = StyleSheet.create({
    emptyText: {
      color: theme.colors.onSurfaceVariant,
      textAlign: "center",
    },
  });

  return (
    <Text variant="bodyMedium" style={styles.emptyText}>
      Your projects will appear here.
    </Text>
  );
};

export default EmptyProjects;
