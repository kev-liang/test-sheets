import { create } from "zustand";
import { Realm } from "realm";
import merge from "lodash.merge";
import {
  fetchProjectSettings,
  saveProjectSettings,
} from "@/storage/ProjectSettingsRepository";
import { getRealm } from "@/storage/realm";
import {
  CommonSettings,
  ProjectSettingMode,
  ProjectSettings,
} from "@/types/project-settings.d";

interface ProjectSettingsStore {
  // Current project data
  projectId: string | null;
  projectName: string;
  lastUpdated: Date;

  settings: ProjectSettings;

  // Actions
  setProjectName: (name: string) => void;

  updateSettings: (updates: Partial<ProjectSettings>) => void;
  setMode: (mode: ProjectSettingMode) => void;

  // Project management
  setProject: (projectId: string) => void;
  createNewProject: (mode: ProjectSettingMode) => void;

  loadProject: (projectId: string) => Promise<void>;
  saveSettings: () => Promise<void>;
  clearCurrentProject: () => void;

  // State
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const createSettings = (
  mode: ProjectSettingMode,
  common?: CommonSettings
): ProjectSettings => {
  const baseCommon = common || {
    appearance: {
      backgroundColor: "#FFFFFF",
      textColor: "#000000",
      fontSize: 18,
      fontFamily: "system" as const,
    },
    controls: {
      countInTimer: 0,
    },
  };

  if (mode === ProjectSettingMode.script) {
    return {
      mode: ProjectSettingMode.script,
      scriptSettings: {
        wordsPerMinute: 120,
      },
      script: "",
      ...baseCommon,
    };
  } else {
    return {
      mode: ProjectSettingMode.summary,
      summarySettings: {
        autoAdvanceDelay: 5,
      },
      ...baseCommon,
    };
  }
};

export const useProjectSettingsStore = create<ProjectSettingsStore>(
  (set, get) => ({
    projectId: null,
    projectName: "",
    lastUpdated: new Date(),
    settings: createSettings(ProjectSettingMode.script),
    isLoading: false,
    isSaving: false,
    error: null,

    setProjectName: (name) =>
      set({ projectName: name, lastUpdated: new Date() }),

    updateSettings: (updates) => {
      set((state) => ({
        settings: merge({}, state.settings, updates) as ProjectSettings,
        lastUpdated: new Date(),
      }));
    },

    setMode: (newMode) =>
      set((state) => {
        if (newMode === state.settings.mode) return state;

        const { appearance, controls } = state.settings;
        const common = { appearance, controls };

        return {
          settings: createSettings(newMode, common),
          lastUpdated: new Date(),
        };
      }),

    setProject: (projectId: string) =>
      set({
        projectId,
      }),

    createNewProject: (mode: ProjectSettingMode) => {
      set({
        projectId: new Realm.BSON.ObjectID().toHexString(),
        projectName: "",
        settings: createSettings(mode),
        lastUpdated: new Date(),
        error: null,
      });
    },
    loadProject: async (projectId: string) => {
      const realm = await getRealm();

      set({ isLoading: true, error: null });

      try {
        const projectData = await fetchProjectSettings(realm, projectId);

        if (projectData) {
          set({
            projectId: projectData.projectId,
            projectName: projectData.projectName,
            settings: projectData.settings as ProjectSettings,
            lastUpdated: projectData.lastUpdated,
            isLoading: false,
          });
        } else {
          throw new Error(`Project ${projectId} doesn't exist`);
        }
      } catch (error) {
        console.error("Failed to load projects:", error);
        set({
          error: "Failed to load projects",
          isLoading: false,
        });
      }
    },

    saveSettings: async () => {
      const state = get();
      const realm = await getRealm();

      if (!state.projectId) return;

      set({ isSaving: true, error: null });

      try {
        const savedId = saveProjectSettings(realm, state.projectId, {
          projectId: state.projectId,
          projectName: state.projectName,
          settings: state.settings,
          lastUpdated: state.lastUpdated,
        });

        set({ isSaving: false });
      } catch (error) {
        console.error("Failed to save settings:", error);
        set({
          error: "Failed to save settings",
          isSaving: false,
        });
      }
    },

    clearCurrentProject: () =>
      set({
        projectId: null,
        projectName: "",
        settings: createSettings(ProjectSettingMode.script),
        lastUpdated: new Date(),
        error: null,
      }),
  })
);

export { ProjectSettingMode };
