import { create } from "zustand";
import uuid from "react-native-uuid";
import { getRealm } from "@/storage/realm";
import { Realm } from "realm";
import { fetchAllProjects } from "@/storage/ProjectSettingsRepository";
import { ProjectSettingMode } from "@/stores/project-settings-store";

export interface ProjectMetadata {
  id: string;
  name: string;
  lastUpdated: Date;
  createdAt: Date;
  mode: ProjectSettingMode;
}

interface ProjectsState {
  projects: ProjectMetadata[];
  currentProjectId: string | null;

  updateProject: (id: string, updates: Partial<ProjectMetadata>) => void;
  deleteProject: (id: string) => void;
  setCurrentProject: (id: string | null) => void;
  loadAllProjects: () => Promise<void>;
}

export const useProjectsStore = create<ProjectsState>((set, get) => ({
  projects: [],
  currentProjectId: null,

  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id
          ? { ...project, ...updates, lastUpdated: new Date() }
          : project
      ),
    })),

  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((project) => project.id !== id),
      currentProjectId:
        state.currentProjectId === id ? null : state.currentProjectId,
    })),

  setCurrentProject: (id) => set({ currentProjectId: id }),

  loadAllProjects: async () => {
    const realm = await getRealm();

    try {
      const realmProjects = fetchAllProjects(realm);

      const transformedProjects: ProjectMetadata[] = realmProjects.map(
        (project) => ({
          id: project.projectId,
          name: project.projectName,
          lastUpdated: project.lastUpdated,
          createdAt: project.lastUpdated,
          mode: project.settings.mode as ProjectSettingMode,
        })
      );

      set({
        projects: transformedProjects,
        currentProjectId:
          get().currentProjectId &&
          transformedProjects.some((p) => p.id === get().currentProjectId)
            ? get().currentProjectId
            : null,
      });
    } catch (error) {
      console.error("Failed to load all projects from Realm:", error);
    }
  },
}));
