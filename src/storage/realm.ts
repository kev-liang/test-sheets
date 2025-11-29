import { Realm } from "@realm/react";

// Embedded objects for nested structures
export class AppearanceSettings extends Realm.Object {
  backgroundColor!: string;
  textColor!: string;
  fontSize!: number;
  fontFamily!: string;

  static schema: Realm.ObjectSchema = {
    name: "AppearanceSettings",
    embedded: true,
    properties: {
      backgroundColor: "string",
      textColor: "string",
      fontSize: "int",
      fontFamily: "string",
    },
  };
}

export class ControlSettings extends Realm.Object {
  countInTimer!: number;

  static schema: Realm.ObjectSchema = {
    name: "ControlSettings",
    embedded: true,
    properties: {
      countInTimer: "int",
    },
  };
}

export class ScriptSettings extends Realm.Object {
  wordsPerMinute!: number;

  static schema: Realm.ObjectSchema = {
    name: "ScriptSettings",
    embedded: true,
    properties: {
      wordsPerMinute: "int",
    },
  };
}

export class SummarySettings extends Realm.Object {
  autoAdvanceDelay!: number;

  static schema: Realm.ObjectSchema = {
    name: "SummarySettings",
    embedded: true,
    properties: {
      autoAdvanceDelay: "int",
    },
  };
}

export const REALM_PROJECT_SETTINGS_SCHEMA_NAME = "ProjectSettings";
// Main ProjectSettings schema
export class ProjectSettings extends Realm.Object<ProjectSettings> {
  _id!: Realm.BSON.ObjectId;
  projectId!: string;
  projectName!: string;
  lastUpdated!: Date;
  mode!: string;

  // Common settings
  appearance!: AppearanceSettings;
  controls!: ControlSettings;

  // Mode-specific settings (nullable)
  scriptSettings?: ScriptSettings;
  summarySettings?: SummarySettings;

  static schema: Realm.ObjectSchema = {
    name: REALM_PROJECT_SETTINGS_SCHEMA_NAME,
    primaryKey: "_id",
    properties: {
      _id: "objectId",
      projectId: { type: "string", indexed: true },
      projectName: "string",
      lastUpdated: "date",
      mode: "string",
      appearance: "AppearanceSettings",
      controls: "ControlSettings",
      scriptSettings: "ScriptSettings?",
      summarySettings: "SummarySettings?",
    },
  };
}

// Realm configuration
export const realmConfig: Realm.Configuration = {
  schema: [
    ProjectSettings,
    AppearanceSettings,
    ControlSettings,
    ScriptSettings,
    SummarySettings,
  ],
  schemaVersion: 1,
};

let realmInstance: Realm | null = null;

export const getRealm = async () => {
  if (!realmInstance) {
    realmInstance = await Realm.open(realmConfig);
  }
  return realmInstance;
};

export const deleteRealmData = async () => {
  const realm = await getRealm();
  realm.write(() => {
    realm.deleteAll();
  });
};
