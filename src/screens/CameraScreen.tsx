import React, { useState, useRef, useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Button, Text } from "react-native-paper";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types/navigation";
import CameraFooter from "@/components/camera/CameraFooter";
import { useTeleprompterStore } from "@/stores/teleprompter-store";
import CameraScriptScroll from "@/components/camera/CameraScriptScroll";
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList>;
};

export const CameraScreen: React.FC<Props> = ({ navigation }) => {
  const [facing, setFacing] = useState<"front" | "back">("front");
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission?.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Button mode="contained" onPress={requestPermission}>
          Grant Camera Permission
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
        <View style={styles.controls}>
          <Button
            mode="contained"
            onPress={() =>
              setFacing((current) => (current === "front" ? "back" : "front"))
            }
            style={styles.button}
            icon="camera-flip"
          >
            Flip
          </Button>
        </View>
      </View>
      <View style={styles.textContainer}>
        <CameraScriptScroll />
        <CameraFooter />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  cameraContainer: {
    flex: 1,
    position: "relative",
  },
  camera: {
    flex: 1,
  },
  controls: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  textContainer: {
    flex: 1,
    backgroundColor: "white",
    position: "relative",
  },
  cameraButton: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cameraButtonActive: {
    backgroundColor: "#f44336", // Red when scrolling
  },
  textInput: {
    flex: 1,
    fontSize: 16,
  },
  inputOutline: {
    borderRadius: 8,
  },
});
