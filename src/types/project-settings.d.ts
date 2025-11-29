// types/ProjectSettings.ts
export enum ProjectSettingMode {
  script = "script",
  summary = "summary",
}

export interface CommonSettings {
  appearance: {
    backgroundColor: string;
    textColor: string;
    fontSize: number;
    fontFamily: "system" | "serif" | "monospace";
  };
  controls: {
    countInTimer: number;
  };
}

export type ProjectSettings = {
  mode: ProjectSettingMode;
} & (
  | {
      mode: ProjectSettingMode.script;
      scriptSettings: {
        wordsPerMinute: number;
      };
      script: string;
    }
  | {
      mode: ProjectSettingMode.summary;
      summarySettings: {
        autoAdvanceDelay: number;
      };
    }
) &
  CommonSettings;

export interface ProjectSettingsData {
  projectId: string;
  projectName: string;
  settings: ProjectSettings;
  lastUpdated: Date;
  createdAt: Date;
}

export interface ProjectSummary {
  projectId: string;
  projectName: string;
  mode: ProjectSettingMode;
  lastUpdated: Date;
}

// Add this interface near your other types
interface RealmSettings {
  projectId: string;
  projectName: string;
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
  lastUpdated: Date;
  createdAt: Date;
}
