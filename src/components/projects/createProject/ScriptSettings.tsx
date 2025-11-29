import { createProjectStyles } from "@/screens/createProject/styles/createProjectStyles";
import { useProjectSettingsStore } from "@/stores/project-settings-store";
import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button, Menu, Divider } from "react-native-paper";
import { Dropdown } from "react-native-paper-dropdown";

const ScriptSettings = ({
  handleUpdateSettings,
}: {
  handleUpdateSettings: (path: string, value: string | number) => void;
}) => {
  const {
    projectName,
    settings,
    updateSettings,
    setProject,
    createNewProject,
    setProjectName,
    saveSettings,
  } = useProjectSettingsStore();
  const [visible, setVisible] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState("");

  const speeds = [
    { label: "Slow (80 words/min)", value: "slow", wpm: 80 },
    { label: "Medium (120 words/min)", value: "medium", wpm: 120 },
    { label: "Fast (180 words/min)", value: "fast", wpm: 180 },
    { label: "Very Fast (250 words/min)", value: "very-fast", wpm: 250 },
  ];

  const setScrollSpeedSetting = (value?: string) => {
    if (!value) return;
    setScrollSpeed(value);

    const currSpeedConfig = speeds.find((speed) => (speed.value = value));
    if (!currSpeedConfig) return;

    handleUpdateSettings("scriptSettings.wordsPerMinute", currSpeedConfig.wpm);
  };

  return (
    <View style={createProjectStyles.section}>
      <Dropdown
        label="Scroll Speed"
        options={speeds}
        value={scrollSpeed}
        mode="outlined"
        onSelect={setScrollSpeedSetting}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownButton: {
    justifyContent: "flex-start",
  },
  dropdownButtonContent: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
  },
  menuContent: {
    marginTop: 8,
    maxWidth: 300,
  },
  menuItem: {
    minWidth: 200,
  },
  selectedItem: {
    fontWeight: "600",
  },
});

export default ScriptSettings;
