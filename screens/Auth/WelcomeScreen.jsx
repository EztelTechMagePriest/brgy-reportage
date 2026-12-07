import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import ScreenContainer from "../../components/common/ScreenContainer";
import { welcomeScreenStyles as styles } from "../../styles/auth/WelcomeScreen.styles";

const wallpaperSource = require("../../assets/images/wallpaper.png");
const logoSource = require("../../assets/images/brgywatch-logo.png");

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.backgroundImage}>
      <Image source={wallpaperSource} style={StyleSheet.absoluteFill} resizeMode="cover" blurRadius={6} />
      {/* Neutral scrim, darker at the bottom so the buttons sit on calm space */}
      <LinearGradient
        colors={["rgba(10,10,11,0.55)", "rgba(10,10,11,0.62)", "rgba(10,10,11,0.88)"]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      <ScreenContainer contentStyle={styles.content} safeStyle={styles.safeArea}>
        <View style={styles.hero}>
          <Image source={logoSource} style={styles.logo} resizeMode="contain" />
          <Text style={styles.tagline}>
            Report trash, flooding and broken streetlights in your purok, and follow each one until the barangay resolves it
          </Text>
        </View>

        <View style={styles.buttonStack}>
          <Pressable
            style={({ pressed }) => [styles.button, styles.primaryButton, pressed && styles.pressed]}
            onPress={() => navigation.replace("Login")}
          >
            <Text style={styles.primaryButtonText}>Sign in</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.button, styles.secondaryButton, pressed && styles.pressed]}
            onPress={() => navigation.replace("Signup")}
          >
            <Text style={styles.secondaryButtonText}>Create account</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    </View>
  );
}
