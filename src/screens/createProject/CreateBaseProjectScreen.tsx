import React, { ReactNode } from "react";
import { KeyboardAvoidingView, View, ScrollView, Platform } from "react-native";
import { TextInput, Text, Divider, useTheme, Button } from "react-native-paper";
import { useProjectSettingsStore } from "@/stores/project-settings-store";
import CustomRichTextEditor from "@/screens/CustomRichTextEditor";
import { useProjectsStore } from "@/stores/projects-store";
import { createProjectStyles } from "@/screens/createProject/styles/createProjectStyles";
import ScriptSettings from "@/components/projects/createProject/ScriptSettings";
import { useNavigation } from "@react-navigation/native";

const CreateBaseProjectScreen = ({ children }: { children?: ReactNode }) => {
  const theme = useTheme();
  const {
    projectName,
    settings,
    updateSettings,
    setProject,
    createNewProject,
    setProjectName,
    saveSettings,
  } = useProjectSettingsStore();
  const { loadAllProjects } = useProjectsStore();
  const navigation = useNavigation();

  // Handle controls settings changes
  const handleCountInTimerChange = (timer: string) => {
    const numericTimer = parseInt(timer) || 0;
    updateSettings({
      controls: {
        countInTimer: numericTimer,
      },
    });
  };

  const handleUpdateSettings = (path: string, value: string | number) => {
    console.log("CHANGING", path, value);
    const keys = path.split(".");

    const updates = keys.reduceRight((acc, key, index) => {
      return index === keys.length - 1 ? { [key]: value } : { [key]: acc };
    }, {});

    updateSettings(updates);
  };

  const handleSaveProject = async () => {
    await saveSettings();
    await loadAllProjects();
  };

  const handleNext = () => {
    navigation.navigate("Camera");
  };

  return (
    <KeyboardAvoidingView
      style={createProjectStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView
        style={[
          createProjectStyles.container,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <View>
          <TextInput
            placeholder="Untitled Project 1"
            value={projectName}
            onChangeText={setProjectName}
            mode="flat"
            style={createProjectStyles.projectNameInput}
            contentStyle={createProjectStyles.projectNameContent}
            theme={{
              colors: {
                primary: theme.colors.primary,
              },
            }}
            activeUnderlineColor={theme.colors.primary} // Show underline only when active
          />
        </View>

        {/* <Divider style={createProjectStyles.divider} /> */}

        {/* <View style={createProjectStyles.section}>
        <Text variant="headlineSmall" style={createProjectStyles.sectionTitle}>
          Summary Settings
        </Text>
        
        <TextInput
          label="Auto-Advance Delay (seconds)"
          value={settings.summarySettings.autoAdvanceDelay.toString()}
          onChangeText={handleAutoAdvanceDelayChange}
          mode="outlined"
          style={createProjectStyles.input}
          keyboardType="numeric"
          left={<TextInput.Icon icon="timer-outline" />}
        />
      </View> */}

        {/* <Divider style={createProjectStyles.divider} />

        <View style={createProjectStyles.section}>
          <Text variant="headlineSmall" style={createProjectStyles.sectionTitle}>
            Appearance
          </Text>

          <TextInput
            label="Font Size"
            value={settings.appearance.fontSize.toString()}
            onChangeText={handleFontSizeChange}
            mode="outlined"
            style={createProjectStyles.input}
            keyboardType="numeric"
            left={<TextInput.Icon icon="format-size" />}
          />

          <View style={createProjectStyles.colorRow}>
            <TextInput
              label="Background Color"
              value={settings.appearance.backgroundColor}
              onChangeText={handleBackgroundColorChange}
              mode="outlined"
              style={[createProjectStyles.input, styles.colorInput]}
              placeholder="#FFFFFF"
              left={<TextInput.Icon icon="palette" />}
            />

            <View
              style={[
                createProjectStyles.colorPreview,
                { backgroundColor: settings.appearance.backgroundColor },
              ]}
            />
          </View>

          <View style={createProjectStyles.colorRow}>
            <TextInput
              label="Text Color"
              value={settings.appearance.textColor}
              onChangeText={handleTextColorChange}
              mode="outlined"
              style={[createProjectStyles.input, styles.colorInput]}
              placeholder="#000000"
              left={<TextInput.Icon icon="format-color-text" />}
            />

            <View
              style={[
                createProjectStyles.colorPreview,
                { backgroundColor: settings.appearance.textColor },
              ]}
            />
          </View> */}

        {/* <View style={createProjectStyles.settingRow}>
          <Text variant="bodyLarge">Font Family</Text>
          <View style={createProjectStyles.fontFamilyOptions}>
            {(["system", "serif", "monospace"] as const).map((font) => (
              <Text
                key={font}
                style={[
                  createProjectStyles.fontOption,
                  settings.appearance.fontFamily === font &&
                    createProjectStyles.selectedFont,
                ]}
                onPress={() =>
                  updateSettings({
                    appearance: { fontFamily: font },
                  })
                }
              >
                {font}
              </Text>
            ))}
          </View>
        </View> 
        </View>*/}

        <View style={createProjectStyles.section}>
          <Text
            variant="headlineSmall"
            style={createProjectStyles.sectionTitle}
          >
            Controls
          </Text>

          <TextInput
            label="Count-In Timer (seconds)"
            value={settings.controls.countInTimer.toString()}
            onChangeText={(e) =>
              handleUpdateSettings("controls.countInTimer", e)
            }
            mode="outlined"
            style={createProjectStyles.input}
            keyboardType="numeric"
            left={<TextInput.Icon icon="timer" />}
          />

          <ScriptSettings handleUpdateSettings={handleUpdateSettings} />
        </View>

        <Divider style={createProjectStyles.divider} />

        <View style={createProjectStyles.section}>
          <Text
            variant="headlineSmall"
            style={createProjectStyles.sectionTitle}
          >
            Script
          </Text>

          {/* <EditorScreen /> */}
          <CustomRichTextEditor onChangeText={handleUpdateSettings} />
        </View>
        <Button onPress={handleSaveProject}>Save</Button>
        <Button onPress={handleNext}>Next</Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CreateBaseProjectScreen;
