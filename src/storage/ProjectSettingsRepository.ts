import { Realm } from "realm";
import {
  ProjectSettings,
  REALM_PROJECT_SETTINGS_SCHEMA_NAME,
} from "@/storage/realm";

export interface ProjectSettingsData {
  projectId: string;
  projectName: string;
  lastUpdated: Date;
  settings: {
    mode: string;
    appearance: {
      backgroundColor: string;
      textColor: string;
      fontSize: number;
      fontFamily: string;
    };
    controls: {
      countInTimer: number;
    };
    scriptSettings?: {
      wordsPerMinute: number;
    };
    summarySettings?: {
      autoAdvanceDelay: number;
    };
  };
}

export const fetchProjectSettings = async (
  realm: Realm,
  projectId: string
): Promise<ProjectSettingsData | null> => {
  const project = realm.objectForPrimaryKey<ProjectSettings>(
    REALM_PROJECT_SETTINGS_SCHEMA_NAME,
    new Realm.BSON.ObjectId(projectId)
  );

  if (!project) {
    return null;
  }

  return {
    projectId: project.projectId,
    projectName: project.projectName,
    lastUpdated: project.lastUpdated,
    settings: {
      mode: project.mode,
      appearance: {
        backgroundColor: project.appearance.backgroundColor,
        textColor: project.appearance.textColor,
        fontSize: project.appearance.fontSize,
        fontFamily: project.appearance.fontFamily,
      },
      controls: {
        countInTimer: project.controls.countInTimer,
      },
      ...(project.scriptSettings && {
        scriptSettings: {
          wordsPerMinute: project.scriptSettings.wordsPerMinute,
        },
      }),
      ...(project.summarySettings && {
        summarySettings: {
          autoAdvanceDelay: project.summarySettings.autoAdvanceDelay,
        },
      }),
    },
  };
};

export const saveProjectSettings = (
  realm: Realm,
  id: string,
  data: ProjectSettingsData
) => {
  realm.write(() => {
    const projectSettings = realm.create(
      REALM_PROJECT_SETTINGS_SCHEMA_NAME,
      {
        _id: new Realm.BSON.ObjectID(id),
        projectId: data.projectId,
        projectName: data.projectName,
        lastUpdated: data.lastUpdated,
        mode: data.settings.mode,
        appearance: {
          backgroundColor: data.settings.appearance.backgroundColor,
          textColor: data.settings.appearance.textColor,
          fontSize: data.settings.appearance.fontSize,
          fontFamily: data.settings.appearance.fontFamily,
        },
        controls: {
          countInTimer: data.settings.controls.countInTimer,
        },
        scriptSettings: data.settings.scriptSettings
          ? {
              wordsPerMinute: data.settings.scriptSettings.wordsPerMinute,
            }
          : undefined,
        summarySettings: data.settings.summarySettings
          ? {
              autoAdvanceDelay: data.settings.summarySettings.autoAdvanceDelay,
            }
          : undefined,
      },
      Realm.UpdateMode.Modified
    );
  });
};

export const deleteProjectSettings = (
  realm: Realm,
  projectId: string
): void => {
  realm.write(() => {
    const project = realm.objectForPrimaryKey(
      REALM_PROJECT_SETTINGS_SCHEMA_NAME,
      new Realm.BSON.ObjectId(projectId)
    );
    if (project) {
      realm.delete(project);
    }
  });
};

export const fetchAllProjects = (realm: Realm): ProjectSettingsData[] => {
  const projects = realm.objects<ProjectSettings>(
    REALM_PROJECT_SETTINGS_SCHEMA_NAME
  );

  return projects.map((p) => ({
    projectId: p.projectId,
    projectName: p.projectName,
    lastUpdated: p.lastUpdated,
    settings: {
      mode: p.mode,
      appearance: {
        backgroundColor: p.appearance.backgroundColor,
        textColor: p.appearance.textColor,
        fontSize: p.appearance.fontSize,
        fontFamily: p.appearance.fontFamily,
      },
      controls: {
        countInTimer: p.controls.countInTimer,
      },
      ...(p.scriptSettings && {
        scriptSettings: {
          wordsPerMinute: p.scriptSettings.wordsPerMinute,
        },
      }),
      ...(p.summarySettings && {
        summarySettings: {
          autoAdvanceDelay: p.summarySettings.autoAdvanceDelay,
        },
      }),
    },
  }));
};
