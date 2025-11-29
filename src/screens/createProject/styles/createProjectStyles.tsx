import { StyleSheet } from "react-native";

export const createProjectStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: "bold",
  },
  input: {
    marginBottom: 12,
  },
  colorInput: {
    flex: 1,
  },
  colorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingVertical: 8,
  },
  fontFamilyOptions: {
    flexDirection: "row",
    gap: 12,
  },
  fontOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  selectedFont: {
    backgroundColor: "#e3f2fd",
    borderColor: "#2196f3",
  },
  divider: {
    marginVertical: 16,
  },
  projectNameInput: {
    fontSize: 32, // Bigger font size
    fontWeight: "400",
    lineHeight: 40,
    marginBottom: 24,
    backgroundColor: "transparent",
    paddingHorizontal: 0,
  },
  projectNameContent: {
    paddingVertical: 8,
    paddingHorizontal: 0,
    fontSize: 32, // Match the input style
    fontWeight: "400",
    borderBottomWidth: 2, // Custom underline
    borderBottomColor: "transparent", // Hidden by default
  },
});
