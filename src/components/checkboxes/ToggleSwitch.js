import React, { useState, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

export default function ToggleSwitch() {
  const [enabled, setEnabled] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(enabled ? 1 : 0, {
      duration: 400,
    });
  }, [enabled]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: enabled ? '#b84fce' : '#d4acfb',
  }));

  const knobStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(progress.value, [0, 1], [0, 28]),
      },
    ],
    width: interpolate(progress.value, [0, 1], [22, 26]),
    height: interpolate(progress.value, [0, 1], [22, 26]),
  }));

  return (
    <Pressable onPress={() => setEnabled(v => !v)}>
      <Animated.View style={[styles.switch, trackStyle]}>
        <Animated.View style={[styles.knob, knobStyle]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  switch: {
    width: 60,
    height: 34,
    borderRadius: 20,
    justifyContent: 'center',
    padding: 4,
  },
  knob: {
    backgroundColor: '#fff',
    borderRadius: 50,
    elevation: 4,
  },
});