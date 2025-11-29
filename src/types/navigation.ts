export type RootStackParamList = {
  Home: undefined;
  Camera: undefined;
  ProjectMode: undefined;
  CreateDirectScriptProject: undefined;
  CreateSummaryScriptProject: undefined;
};

// For TypeScript navigation props
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
