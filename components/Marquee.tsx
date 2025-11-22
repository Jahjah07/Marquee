import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useFrameCallback,
  useDerivedValue,
} from "react-native-reanimated";

type Props = {
  text: string;
  speed: number;          
  direction: "left" | "right";
  fontSize: number;
  color: string;
  glowColor: string;      // ← NEW
};

export default function Marquee({
  text,
  speed,
  direction,
  fontSize,
  color,
  glowColor,
}: Props) {
  const time = useSharedValue(0);
  const [textWidth, setTextWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const gap = containerWidth;
  const totalWidth = textWidth + gap;
  const dir = direction === "left" ? -1 : 1;

  // 🔥 Constant-velocity engine (never stops)
  useFrameCallback((frameInfo) => {
    const delta = frameInfo.timeSincePreviousFrame ?? 0;
    time.value += (delta * (12000 / speed)) * dir; 
  });

  const x = useDerivedValue(() => {
    if (totalWidth === 0) return 0;

    let pos = time.value % totalWidth;
    if (pos < 0) pos += totalWidth;

    return pos;
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -x.value }],
  }));

  // 💡 Neon glow style
  const glowStyle =
    glowColor !== "none"
      ? {
          textShadowColor: glowColor,
          textShadowRadius: 40,
          textShadowOffset: { width: 0, height: 0 },
        }
      : {};

  return (
    <View
      style={styles.wrapper}
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      <Animated.View style={[styles.row, animatedStyle]}>

        {/* FIRST COPY */}
        <Text
          style={[styles.text, { fontSize, color }, glowStyle]}
          onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
        >
          {text}
        </Text>

        {/* GAP */}
        <View style={{ width: gap }} />

        {/* SECOND COPY */}
        <Text style={[styles.text, { fontSize, color }, glowStyle]}>
          {text}
        </Text>

      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    height: "100%",
    overflow: "hidden",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
  },
  text: {
    fontWeight: "bold",
    paddingHorizontal: 20,
  },
});
