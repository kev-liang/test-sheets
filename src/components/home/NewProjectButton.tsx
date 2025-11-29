import { StyleSheet } from "react-native";
import { Button } from "react-native-paper";

const NewProjectButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <Button
      mode="contained"
      onPress={onPress}
      icon="plus"
      style={styles.newProjectButton}
      contentStyle={styles.newProjectButtonContent}
      labelStyle={styles.newProjectButtonLabel}
      buttonColor="#5DD5F5"
      textColor="#000000"
    >
      New Project
    </Button>
  );
};

const styles = StyleSheet.create({
  newProjectButton: {
    borderRadius: 8,
    marginBottom: 16,
  },
  newProjectButtonContent: {
    paddingVertical: 8,
  },
  newProjectButtonLabel: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Inter",
  },
});

export default NewProjectButton;
