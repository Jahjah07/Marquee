import { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView
} from "react-native";
import { router } from "expo-router";

const COLORS = ["#ffffff", "#ff3333", "#00ff99", "#00aaff", "#ffcc00"];
const BACKGROUNDS = ["#000000", "#111111", "#222222", "#333333", "#444444"];

const GLOW_PRESETS = [
  { label: "Neon Blue", color: "#00baff" },
  { label: "Electric Green", color: "#00ff66" },
  { label: "Hot Pink", color: "#ff00aa" },
  { label: "Ice White", color: "#d7ffff" },
  { label: "Golden Yellow", color: "#ffdd33" },
];

export default function Dashboard() {
  const [text, setText] = useState("");

  const [textColor, setTextColor] = useState("#ffffff");
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [bg, setBg] = useState("#000000");
  const [glowColor, setGlowColor] = useState<string>("none");

  const goToPlay = () => {
    router.push({
      pathname: "/fullscreen",
      params: {
        text,
        textColor,
        direction,
        bg,
        glowColor,
      }
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Marquee Setup</Text>

      {/* TEXT INPUT */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Your Text</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your text..."
          placeholderTextColor="#999"
          value={text}
          onChangeText={setText}
        />
      </View>

      {/* TEXT COLOR */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Text Color</Text>
        <View style={styles.row}>
          {COLORS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[
                styles.colorDot,
                { backgroundColor: c },
                textColor === c && styles.selectedDot,
              ]}
              onPress={() => setTextColor(c)}
            />
          ))}
        </View>
      </View>

      {/* DIRECTION */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Direction</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.dirBtn,
              direction === "left" && styles.dirBtnActive,
            ]}
            onPress={() => setDirection("left")}
          >
            <Text style={styles.dirBtnText}>Left → Right</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.dirBtn,
              direction === "right" && styles.dirBtnActive,
            ]}
            onPress={() => setDirection("right")}
          >
            <Text style={styles.dirBtnText}>Right → Left</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* BACKGROUND */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Background</Text>
        <View style={styles.row}>
          {BACKGROUNDS.map((b) => (
            <TouchableOpacity
              key={b}
              style={[
                styles.bgDot,
                { backgroundColor: b },
                bg === b && styles.selectedDot,
              ]}
              onPress={() => setBg(b)}
            />
          ))}
        </View>
      </View>

      {/* GLOW */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Neon Glow (Optional)</Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.noneBtn,
              glowColor === "none" && styles.noneBtnActive,
            ]}
            onPress={() => setGlowColor("none")}
          >
            <Text style={styles.noneBtnText}>None</Text>
          </TouchableOpacity>

          {GLOW_PRESETS.map((g) => (
            <TouchableOpacity
              key={g.label}
              style={[
                styles.glowDot,
                { backgroundColor: g.color },
                glowColor === g.color && styles.selectedDot,
              ]}
              onPress={() => setGlowColor(g.color)}
            />
          ))}
        </View>
      </View>

      {/* PLAY BUTTON */}
      <TouchableOpacity
        style={[styles.playButton, !text && { opacity: 0.5 }]}
        onPress={goToPlay}
        disabled={!text}
      >
        <Text style={styles.playText}>Play</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 80,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
    color: "#1e0a66ff",
  },

  card: {
    backgroundColor: "#151515",
    padding: 18,
    borderRadius: 14,
    marginBottom: 20,
  },

  cardLabel: {
    color: "#bbb",
    fontSize: 15,
    marginBottom: 10,
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderColor: "#333",
    padding: 14,
    borderRadius: 10,
    fontSize: 18,
    color: "white",
    backgroundColor: "#1e1e1e",
  },

  row: {
    flexDirection: "row",
    gap: 14,
    flexWrap: "wrap",
    alignItems: "center",
  },

  colorDot: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: "transparent",
  },

  bgDot: {
    width: 42,
    height: 42,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "transparent",
  },

  glowDot: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: "transparent",
  },

  selectedDot: {
    borderColor: "#fff",
    shadowColor: "#fff",
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },

  dirBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#444",
    backgroundColor: "#1b1b1b",
    borderRadius: 10,
  },

  dirBtnActive: {
    backgroundColor: "#333",
    borderColor: "#888",
  },

  dirBtnText: {
    fontSize: 15,
    color: "white",
  },

  noneBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#444",
    backgroundColor: "#1b1b1b",
  },

  noneBtnActive: {
    backgroundColor: "#333",
    borderColor: "#888",
  },

  noneBtnText: {
    color: "white",
    fontSize: 14,
  },

  playButton: {
    backgroundColor: "#007aff",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  playText: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },
});
