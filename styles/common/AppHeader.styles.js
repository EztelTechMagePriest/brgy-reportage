import { StyleSheet } from "react-native";

export function createAppHeaderStyles(theme) {
  return StyleSheet.create({
    header: {
      paddingTop: 0,
    },
    toolbarHeader: {
      backgroundColor: theme.background,
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    },
    toolbarRow: {
      justifyContent: "flex-start",
      gap: 12,
      minHeight: 40,
    },
    textBlock: {
      flex: 1,
    },
    title: {
      color: theme.text,
      fontSize: 26,
      fontWeight: "600",
    },
    toolbarTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: "600",
    },
    menuButton: {
      width: 44,
      height: 44,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 10,
      borderWidth: 1,
    },
    toolbarIconButton: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 0,
    },
  });
}
