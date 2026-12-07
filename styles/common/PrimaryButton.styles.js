import { StyleSheet } from "react-native";

export function createPrimaryButtonStyles(theme) {
  return StyleSheet.create({
    pressable: {
      width: "100%",
    },
    button: {
      minHeight: 48,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      color: "#ffffff",
      fontSize: 15,
      fontWeight: "500",
    },
    primary: {
      backgroundColor: theme.primary,
    },
    secondary: {
      backgroundColor: theme.secondary,
    },
    buttonDisabled: {
      opacity: 0.5,
    },
  });
}
