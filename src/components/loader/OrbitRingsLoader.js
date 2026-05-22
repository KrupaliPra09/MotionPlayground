// OrbitRingsLoader.js

import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';

import Svg, { Circle } from 'react-native-svg';

import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const OrbitRingsLoader = () => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, {
        duration: 2000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, []);

  // OUTER RING
  const ringAProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: interpolate(
        progress.value,
        [0, 1],
        [-330, -990],
      ),
      strokeWidth: interpolate(
        progress.value,
        [0, 0.5, 1],
        [20, 30, 20],
      ),
    };
  });

  // CENTER RING
  const ringBProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: interpolate(
        progress.value,
        [0, 1],
        [-110, -330],
      ),
      strokeWidth: interpolate(
        progress.value,
        [0, 0.5, 1],
        [20, 30, 20],
      ),
    };
  });

  // LEFT RING
  const ringCProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: interpolate(
        progress.value,
        [0, 1],
        [0, -440],
      ),
      strokeWidth: interpolate(
        progress.value,
        [0, 0.5, 1],
        [20, 30, 20],
      ),
    };
  });

  // RIGHT RING
  const ringDProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: interpolate(
        progress.value,
        [0, 1],
        [0, -440],
      ),
      strokeWidth: interpolate(
        progress.value,
        [0, 0.5, 1],
        [20, 30, 20],
      ),
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={240} height={240} viewBox="0 0 240 240">

        {/* OUTER RING */}
        <AnimatedCircle
          cx="120"
          cy="120"
          r="105"
          fill="none"
          stroke="#f42f25"
          strokeLinecap="round"
          strokeDasharray="60 600"
          animatedProps={ringAProps}
        />

        {/* CENTER RING */}
        <AnimatedCircle
          cx="120"
          cy="120"
          r="35"
          fill="none"
          stroke="#f49725"
          strokeLinecap="round"
          strokeDasharray="20 200"
          animatedProps={ringBProps}
        />

        {/* LEFT RING */}
        <AnimatedCircle
          cx="85"
          cy="120"
          r="70"
          fill="none"
          stroke="#255ff4"
          strokeLinecap="round"
          strokeDasharray="40 400"
          animatedProps={ringCProps}
        />

        {/* RIGHT RING */}
        <AnimatedCircle
          cx="155"
          cy="120"
          r="70"
          fill="none"
          stroke="#f42582"
          strokeLinecap="round"
          strokeDasharray="40 400"
          animatedProps={ringDProps}
        />
      </Svg>
    </View>
  );
};

export default OrbitRingsLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});