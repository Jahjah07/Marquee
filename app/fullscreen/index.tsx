import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import Marquee from "@/components/Marquee";

import * as NavigationBar from "expo-navigation-bar";
import { setStatusBarHidden } from "expo-status-bar";

export default function Fullscreen() {
  const params = useLocalSearchParams<{
    text: string;
    textColor: string;
    direction: "left" | "right";
    bg: string;
    glowColor: string;     // ← NEW
  }>();

  const [locked, setLocked] = useState(false);
  const [speed, setSpeed] = useState(45000);
  const [fontSize, setFontSize] = useState(132);

  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [showFontMenu, setShowFontMenu] = useState(false);

  // 🚀 IMMERSIVE MODE
  useEffect(() => {
    setStatusBarHidden(true, "fade");
    NavigationBar.setBehaviorAsync("inset-swipe");
    NavigationBar.setVisibilityAsync("hidden");

    return () => {
      setStatusBarHidden(true, "fade");
      NavigationBar.setVisibilityAsync("visible");
    };
  }, []);

  const speedOptions = [
    { label: "Very Slow", value: 55000 },
    { label: "Slow", value: 45000 },
    { label: "Normal", value: 35000 },
    { label: "Fast", value: 20000 },
    { label: "Very Fast", value: 10000 },
  ];

  const fontOptions = [
    { label: "Small", value: 124 },
    { label: "Medium", value: 132 },
    { label: "Large", value: 140 },
    { label: "XL", value: 152 },
    { label: "XXL", value: 164 },
  ];

  return (
    <View style={[styles.container, { backgroundColor: params.bg }]}>
      
      {/* FULLSCREEN MARQUEE */}
      <Marquee
        text={params.text}
        speed={speed}
        direction={params.direction}
        fontSize={fontSize}
        color={params.textColor}
        glowColor={params.glowColor}   // ← NEW
      />

      {/* LEFT SPEED DROPDOWN */}
      {!locked && (
        <View style={styles.leftControl}>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setShowSpeedMenu(!showSpeedMenu)}
          >
            <Text style={styles.dropdownText}>Speed ▾</Text>
          </TouchableOpacity>

          {showSpeedMenu && (
            <View style={styles.dropdownMenu}>
              {speedOptions.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setSpeed(opt.value);
                    setShowSpeedMenu(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      )}

      {/* RIGHT FONT DROPDOWN */}
      {!locked && (
        <View style={styles.rightControl}>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setShowFontMenu(!showFontMenu)}
          >
            <Text style={styles.dropdownText}>Size ▾</Text>
          </TouchableOpacity>

          {showFontMenu && (
            <View style={styles.dropdownMenu}>
              {fontOptions.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFontSize(opt.value);
                    setShowFontMenu(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      )}

      {/* LOCK BUTTON */}
      {!locked && (
        <TouchableOpacity style={styles.lockBtn} onPress={() => setLocked(true)}>
          <Text style={styles.lockText}>Lock</Text>
        </TouchableOpacity>
      )}

      {/* UNLOCK OVERLAY */}
      {locked && (
        <TouchableOpacity
          style={styles.unlockZone}
          onLongPress={() => setLocked(false)}
        >
          <Text style={styles.unlockHint}>Long press to unlock</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center" },

  leftControl: { position: "absolute", bottom: 50, left: 20 },
  rightControl: { position: "absolute", bottom: 50, right: 20 },

  dropdownButton: {
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 8,
  },
  dropdownText: { color: "white", fontSize: 16 },

  dropdownMenu: {
    marginTop: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 8,
    paddingVertical: 6,
  },

  dropdownItem: {
    padding: 10,
    borderBottomColor: "rgba(255,255,255,0.2)",
    borderBottomWidth: 1,
  },
  dropdownItemText: { color: "white", fontSize: 15 },

  lockBtn: {
    position: "absolute",
    top: 40,
    right: 20,
    padding: 10,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 8,
  },
  lockText: { color: "white", fontSize: 16 },

  unlockZone: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  unlockHint: { color: "white", opacity: 0.3, fontSize: 16 },
});
