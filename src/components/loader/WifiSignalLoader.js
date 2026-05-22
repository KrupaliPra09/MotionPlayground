import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
} from 'react-native';

import Svg, { Circle } from 'react-native-svg';

import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const WifiSignalLoader = () => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, {
        duration: 1800,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, []);

  const createAnimatedProps = (
    start,
    end,
  ) =>
    useAnimatedProps(() => ({
      strokeDashoffset: interpolate(
        progress.value,
        [0, 1],
        [start, end],
      ),
    }));

  const outerProps = createAnimatedProps(25, 276);
  const middleProps = createAnimatedProps(17, 187);
  const innerProps = createAnimatedProps(9, 97);

  return (
    <View style={styles.container}>

      {/* OUTER */}
      <Svg
        style={styles.outer}
        width={86}
        height={86}
        viewBox="0 0 86 86"
      >
        <Circle
          cx="43"
          cy="43"
          r="40"
          stroke="#c3c8de"
          strokeWidth="6"
          fill="none"
          strokeDasharray="62.75 188.25"
          strokeLinecap="round"
        />

        <AnimatedCircle
          cx="43"
          cy="43"
          r="40"
          stroke="#4f29f0"
          strokeWidth="6"
          fill="none"
          strokeDasharray="62.75 188.25"
          strokeLinecap="round"
          animatedProps={outerProps}
        />
      </Svg>

      {/* MIDDLE */}
      <Svg
        style={styles.middle}
        width={60}
        height={60}
        viewBox="0 0 60 60"
      >
        <Circle
          cx="30"
          cy="30"
          r="27"
          stroke="#c3c8de"
          strokeWidth="6"
          fill="none"
          strokeDasharray="42.5 127.5"
          strokeLinecap="round"
        />

        <AnimatedCircle
          cx="30"
          cy="30"
          r="27"
          stroke="#4f29f0"
          strokeWidth="6"
          fill="none"
          strokeDasharray="42.5 127.5"
          strokeLinecap="round"
          animatedProps={middleProps}
        />
      </Svg>

      {/* INNER */}
      <Svg
        style={styles.inner}
        width={34}
        height={34}
        viewBox="0 0 34 34"
      >
        <Circle
          cx="17"
          cy="17"
          r="14"
          stroke="#c3c8de"
          strokeWidth="6"
          fill="none"
          strokeDasharray="22 66"
          strokeLinecap="round"
        />

        <AnimatedCircle
          cx="17"
          cy="17"
          r="14"
          stroke="#4f29f0"
          strokeWidth="6"
          fill="none"
          strokeDasharray="22 66"
          strokeLinecap="round"
          animatedProps={innerProps}
        />
      </Svg>

      <Text style={styles.text}>
        Searching
      </Text>
    </View>
  );
};

export default WifiSignalLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  outer: {
    position: 'absolute',
  },

  middle: {
    position: 'absolute',
  },

  inner: {
    position: 'absolute',
  },

  text: {
    marginTop: 120,
    fontSize: 16,
    fontWeight: '600',
    color: '#414856',
    letterSpacing: 0.5,
  },
});