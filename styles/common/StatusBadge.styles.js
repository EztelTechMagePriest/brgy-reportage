import { StyleSheet } from "react-native";

export function createStatusBadgeStyles(theme) {
  return StyleSheet.create({
    badge: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: 6,
      paddingVertical: 4,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    text: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: "500",
    },
  });
}
