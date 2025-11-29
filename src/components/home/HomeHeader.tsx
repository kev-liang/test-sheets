import { View, TextStyle } from "react-native";
import { Text } from "react-native-paper";

const HomeHeader = () => {
  return (
    <View style={styles.header}>
      <Text variant="titleMedium">Your Projects</Text>
    </View>
  );
};

const styles = {
  header: {
    backgroundColor: "white",
    elevation: 0,
    shadowOpacity: 0,
  },
};

export default HomeHeader;
