import React, { useState, useEffect } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export default function GooCheckbox() {
  const [checked, setChecked] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withSpring(checked ? 1 : 0);
  }, [checked]);

  const animatedTick = useAnimatedProps(() => ({
    strokeDashoffset: checked ? 0 : 20,
  }));

  return (
    <Pressable
      onPress={() => setChecked(!checked)}
      style={styles.wrapper}
    >
      {/* Circle */}
      <View style={[styles.circle, checked && styles.checked]} />

      {/* Tick SVG */}
      <Svg width={20} height={20} style={styles.svg}>
        <AnimatedPath
          d="M3 10L7 14L17 4"
          stroke="#fff"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="20"
          animatedProps={animatedTick}
        />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  circle: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#bfbfc0',
  },

  checked: {
    backgroundColor: '#866efb',
    borderColor: '#866efb',
  },

  svg: {
    position: 'absolute',
  },
});