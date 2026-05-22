import React, { useState, useEffect } from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export default function GradientCheckbox() {
  const [checked, setChecked] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(checked ? 1 : 0, {
      duration: 250,
    });
  }, [checked]);

  const animatedBox = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: `${interpolate(progress.value, [0, 1], [0, 12])}deg`,
      },
      {
        scale: interpolate(progress.value, [0, 1], [1, 1.08]),
      },
    ],
  }));

  return (
    <Pressable onPress={() => setChecked(!checked)}>
      {/* BOX */}
      <Animated.View style={[styles.box, animatedBox]}>
        <LinearGradient
          colors={
            checked
              ? ['#a855f7', '#ec4899']
              : ['#ffffff', '#ffffff']
          }
          style={styles.gradient}
        />

        {/* TICK */}
        {checked && (
          <Svg width={18} height={18} style={styles.tick}>
            <Path
              d="M4 10L8 14L20 4"
              stroke="#fff"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#a855f7',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  gradient: {
    ...StyleSheet.absoluteFillObject,
  },

  tick: {
    position: 'absolute',
  },
});