import { ScreenWrapper } from "@/components/common/ScreenWrapper";
import {
  ProjectSettingMode,
  useProjectSettingsStore,
} from "@/stores/project-settings-store";
import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native-paper";
const CreateProjectModeScreen = () => {
  const { createNewProject } = useProjectSettingsStore();
  const navigation = useNavigation();

  const createProject = (projectSettingMode: ProjectSettingMode) => {
    if (projectSettingMode === ProjectSettingMode.script) {
      navigation.navigate("CreateDirectScriptProject");
    } else if (projectSettingMode === ProjectSettingMode.summary) {
      navigation.navigate("CreateSummaryScriptProject");
    }
    createNewProject(projectSettingMode);
  };

  return (
    <ScreenWrapper>
      <Button onPress={() => createProject(ProjectSettingMode.script)}>
        Direct Script
      </Button>
      <Button onPress={() => createProject(ProjectSettingMode.summary)}>
        Summary Script
      </Button>
    </ScreenWrapper>
  );
};

export default CreateProjectModeScreen;
