import { StyleSheet } from "react-native";

export function createReportCardStyles(theme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.surface,
      borderRadius: 14,
      padding: 16,
      gap: 12,
      borderWidth: 1,
      borderColor: theme.border,
    },
    cardPressed: {
      backgroundColor: theme.surfaceMuted,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 12,
    },
    titleGroup: {
      flex: 1,
      gap: 4,
    },
    title: {
      color: theme.text,
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 22,
    },
    meta: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 18,
    },
    description: {
      color: theme.text,
      fontSize: 14,
      lineHeight: 20,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    location: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 13,
    },
    time: {
      color: theme.textSoft,
      fontSize: 12,
      fontVariant: ["tabular-nums"],
    },
    footer: {
      marginTop: 4,
    },
  });
}
