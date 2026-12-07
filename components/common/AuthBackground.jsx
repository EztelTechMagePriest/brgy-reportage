import { memo } from "react";
import { Image, StyleSheet, View } from "react-native";

const wallpaperSource = require("../../assets/images/wallpaper.png");

function AuthBackground({ blurRadius = 6 }) {
  return (
    <View style={[styles.layer, { pointerEvents: "none" }]}>
      <Image source={wallpaperSource} style={styles.image} resizeMode="cover" blurRadius={blurRadius} />
      <View style={styles.gradientOverlay} />
      <View style={styles.bottomFade} />
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0f0f10",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 10, 11, 0.62)",
  },
  bottomFade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 240,
    backgroundColor: "rgba(10, 10, 11, 0.3)",
  },
});

export default memo(AuthBackground);
