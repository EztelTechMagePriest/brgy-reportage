import { StyleSheet } from "react-native";

export const welcomeScreenStyles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    backgroundColor: "#0f0f10",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "transparent",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  logo: {
    width: 260,
    height: 260,
  },
  tagline: {
    maxWidth: 300,
    color: "rgba(237, 237, 237, 0.8)",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
  buttonStack: {
    gap: 12,
  },
  button: {
    minHeight: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    backgroundColor: "#2563eb",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
  },
  secondaryButton: {
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.16)",
  },
  secondaryButtonText: {
    color: "#ededed",
    fontSize: 16,
    fontWeight: "500",
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});
