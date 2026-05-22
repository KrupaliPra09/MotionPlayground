import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

export default function GooeySearch() {
  const [focus, setFocus] = useState(false);

  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  const onFocus = () => {
    setFocus(true);
    scale.value = withTiming(1.05, { duration: 250 });
    glow.value = withTiming(1, { duration: 250 });
  };

  const onBlur = () => {
    setFocus(false);
    scale.value = withTiming(1, { duration: 250 });
    glow.value = withTiming(0, { duration: 250 });
  };

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
  }));

  return (
    <View style={styles.wrapper}>
      {/* BACKGROUND BLOBS */}
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />
      <View style={[styles.blob, styles.blob3]} />

      {/* INPUT BOX */}
      <Animated.View style={[styles.inputBox, containerStyle]}>
        <Animated.View style={[styles.glow, glowStyle]} />

        <TextInput
          placeholder="Search..."
          placeholderTextColor="#aaa"
          style={styles.input}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 320,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },

  inputBox: {
    width: "90%",
    height: 50,
    borderRadius: 25,
    backgroundColor: "#111",
    justifyContent: "center",
    paddingHorizontal: 16,
    overflow: "hidden",
  },

  input: {
    color: "#fff",
    fontSize: 16,
  },

  glow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(139,92,246,0.25)",
    borderRadius: 25,
  },

  blob: {
    position: "absolute",
    borderRadius: 50,
    opacity: 0.5,
  },

  blob1: {
    width: 120,
    height: 60,
    backgroundColor: "#6366f1",
    left: 0,
  },

  blob2: {
    width: 100,
    height: 60,
    backgroundColor: "#d946ef",
    right: 0,
  },

  blob3: {
    width: 160,
    height: 60,
    backgroundColor: "#8b5cf6",
    left: 80,
  },
});