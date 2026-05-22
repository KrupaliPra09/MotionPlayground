import React, { useState, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

const AnimatedView = Animated.createAnimatedComponent(View);

export default function SparkleToggle() {
  const [on, setOn] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(on ? 1 : 0, { duration: 400 });
  }, [on]);

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: on ? '#3a9bfc' : '#121212',
    transform: [
      {
        scale: interpolate(progress.value, [0, 1], [1, 1.05]),
      },
    ],
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: `${interpolate(progress.value, [0, 1], [0, 25])}deg`,
      },
    ],
  }));

  return (
    <Pressable onPress={() => setOn(v => !v)}>
      <AnimatedView style={[styles.toggle, containerStyle]}>
        <Animated.View style={iconStyle}>
          <Svg width={24} height={24} viewBox="0 0 30 30">
            <Path
              fill={on ? '#ffffff' : '#666'}
              d="M15 0L18 10H30L20 16L24 30L15 22L6 30L10 16L0 10H12L15 0Z"
            />
          </Svg>
        </Animated.View>
      </AnimatedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  toggle: {
    width: 70,
    height: 40,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});