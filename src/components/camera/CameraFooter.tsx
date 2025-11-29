import { useTeleprompterStore } from "@/stores/teleprompter-store";
import { Ionicons } from "@expo/vector-icons";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

const CameraFooter = () => {
  const { isRecording, setIsRecording } = useTeleprompterStore();

  const handleCameraPress = () => {
    setIsRecording(!isRecording);
  };

  return (
    <SafeAreaView edges={["bottom"]} style={styles.cameraView}>
      <View style={styles.footerContent}>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => console.log("Settings pressed")}
        >
          <Ionicons name="settings" size={24} color="black" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.cameraButton,
            isRecording && styles.cameraButtonActive,
          ]}
          onPress={handleCameraPress}
        >
          <Ionicons name="camera" size={32} color="white" />
        </TouchableOpacity>

        <View style={styles.placeholder} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  cameraView: {
    height: 120,
    paddingTop: 16,
    backgroundColor: "#000",
  },
  cameraButton: {
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
  },
  cameraButtonActive: {
    backgroundColor: "#f44336", // Red when scrolling
  },
  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 20,
  },
  placeholder: {
    width: 50, // Same width as settings button for centering
  },
  settingsButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CameraFooter;
