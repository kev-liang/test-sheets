import EmptyProjects from "@/components/projects/homeProjects/EmptyProjects";
import {
  ProjectSettingMode,
  useProjectSettingsStore,
} from "@/stores/project-settings-store";
import { ProjectMetadata, useProjectsStore } from "@/stores/projects-store";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import { Divider, List, Text, useTheme } from "react-native-paper";

const ProjectList = () => {
  const { projects } = useProjectsStore();
  const theme = useTheme();
  const navigation = useNavigation();
  const { loadProject } = useProjectSettingsStore();

  const styles = StyleSheet.create({
    projectItem: {
      backgroundColor: "#FFFFFF",
      padding: 16,
      borderRadius: 8,
      marginBottom: 12,
    },
    projectList: {
      flex: 1,
    },
    projectListContainer: {
      flex: 1,
      backgroundColor: "#F5F5F5",
      borderRadius: 8,
      padding: 20,
    },
    emptyText: {
      color: theme.colors.onSurfaceVariant,
      textAlign: "center",
    },
  });

  const handleProjectListPress = (project: ProjectMetadata) => {
    const projectMode = project.mode;
    if (projectMode === ProjectSettingMode.script) {
      navigation.navigate("CreateDirectScriptProject");
    } else if (projectMode === ProjectSettingMode.summary) {
      navigation.navigate("CreateSummaryScriptProject");
    }
    loadProject(project.id);
  };

  return (
    <View style={styles.projectListContainer}>
      {projects.length === 0 ? (
        <EmptyProjects />
      ) : (
        <List.Section>
          {projects
            .sort(
              (a, b) =>
                new Date(b.lastUpdated).getTime() -
                new Date(a.lastUpdated).getTime()
            )

            .map((project, index) => (
              <View key={`project-list-item-${index}`}>
                <List.Item
                  key={project.id}
                  title={project.name || "Untitled Project"}
                  left={(props) => (
                    <List.Icon {...props} icon="chevron-right" />
                  )}
                  onPress={() => {
                    handleProjectListPress(project);
                  }}
                  style={{
                    paddingVertical: 4,
                    paddingHorizontal: 8,
                  }}
                />
                {/* {index < projects.length - 1 && (
                <Divider style={{ backgroundColor: "black" }} />
              )} */}
              </View>
            ))}
        </List.Section>
        // <ScrollView style={styles.projectList}>
        //   {projects.map((project, index) => (
        //     <View key={index} style={styles.projectItem}>
        //       <Text variant="bodyMedium">
        //         {project.name || "Untitled Project"}
        //       </Text>
        //     </View>
        //   ))}
        // </ScrollView>
      )}
    </View>
  );
};

export default ProjectList;
