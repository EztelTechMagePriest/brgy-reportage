import { StyleSheet } from "react-native";

export function createOptionSelectorStyles(theme, variant = "default") {
  const isAuth = variant === "auth";
  const authOptionBackground = "rgba(24, 24, 26, 0.58)";
  const authOptionBorder = "rgba(255, 255, 255, 0.08)";

  return StyleSheet.create({
    wrapper: {
      gap: 8,
    },
    label: {
      color: isAuth ? "rgba(237, 237, 237, 0.92)" : theme.textMuted,
      fontSize: isAuth ? 13 : 14,
      fontWeight: "500",
          },
    options: {
      backgroundColor: isAuth ? "transparent" : theme.inputBackground,
      borderRadius: 14,
      borderWidth: isAuth ? 0 : 1,
      borderColor: isAuth ? "transparent" : theme.border,
      padding: isAuth ? 0 : 8,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    option: {
      minHeight: 44,
      backgroundColor: isAuth ? authOptionBackground : theme.surfaceSoft,
      borderRadius: isAuth ? 10 : 6,
      borderWidth: 1,
      borderColor: isAuth ? authOptionBorder : theme.border,
      paddingHorizontal: 12,
      paddingVertical: 8,
      alignItems: "center",
      justifyContent: "center",
      minWidth: isAuth ? 0 : 88,
      flexBasis: isAuth ? "31%" : undefined,
      flexGrow: isAuth ? 1 : 0,
    },
    optionActive: {
      backgroundColor: theme.primary,
      borderColor: theme.primary,
    },
    optionText: {
      color: isAuth ? "rgba(237, 237, 237, 0.92)" : theme.text,
      fontSize: 14,
      fontWeight: "500",
    },
    optionTextActive: {
      color: "#ffffff",
    },
  });
}
