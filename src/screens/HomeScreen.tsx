import { ScreenWrapper } from "@/components/common/ScreenWrapper";
import HomeHeader from "@/components/home/HomeHeader";
import NewProjectButton from "@/components/home/NewProjectButton";
import ProjectList from "@/components/projects/homeProjects/ProjectList";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";

export default function HomeScreen() {
  const navigation = useNavigation();
  const handleNewProject = () => {
    // Add new project logic here
    navigation.navigate("ProjectMode");
  };

  return (
    // <View style={styles.container}>
    <ScreenWrapper>
      <HomeHeader />
      <NewProjectButton onPress={handleNewProject} />
      <ProjectList />
    </ScreenWrapper>
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 6,
    paddingTop: 40,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000000",
    fontFamily: "Inter",
  },
});
