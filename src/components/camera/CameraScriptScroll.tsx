import { useEffect, useRef, useState } from "react";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Button, Text } from "react-native-paper";
import { testScript } from "@/screens/testScript";
import { useTeleprompterStore } from "@/stores/teleprompter-store";

const CameraScriptScroll = () => {
  const { isRecording, startScrolling } = useTeleprompterStore();
  const [contentHeight, setContentHeight] = useState(1);
  const scrollPositionRef = useRef(0);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (!isRecording) return;
    startScrolling(scrollViewRef, contentHeight, scrollPositionRef.current);
  }, [isRecording]);

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      onScroll={(event) => {
        scrollPositionRef.current = event.nativeEvent.contentOffset.y;
      }}
      onContentSizeChange={(_width, height) => {
        setContentHeight(height);
      }}
      scrollEventThrottle={16}
    >
      <Text style={{ fontSize: 36 }}>{testScript}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
});
export default CameraScriptScroll;
