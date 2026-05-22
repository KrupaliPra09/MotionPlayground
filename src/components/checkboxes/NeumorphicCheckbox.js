import React, { useState, useEffect } from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';

export default function NeumorphicCheckbox() {
  const [checked, setChecked] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(checked ? 1 : 0, {
      duration: 200,
    });
  }, [checked]);

  const animatedBox = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        progress.value,
        [0, 1],
        ['#e5e5e5', '#22cc3f']
      ),
      transform: [
        {
          scale: progress.value ? 1.05 : 1,
        },
      ],
    };
  });

  return (
    <Pressable
      onPress={() => setChecked(!checked)}
      style={styles.wrapper}
    >
      <Text style={styles.label}>Checkbox</Text>

      <Animated.View style={[styles.box, animatedBox]} />

      {checked && <View style={styles.innerDot} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  label: {
    fontSize: 16,
    fontWeight: '700',
  },

  box: {
    width: 28,
    height: 28,
    borderRadius: 10,

    backgroundColor: '#e5e5e5',

    // soft shadow (neumorphism feel)
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },

    elevation: 4,
  },

  innerDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 5,
    backgroundColor: '#fff',
    right: 13,
  },
});