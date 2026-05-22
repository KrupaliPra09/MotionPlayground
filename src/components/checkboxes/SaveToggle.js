import React, { useState, useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

export default function SaveToggle() {
  const [saved, setSaved] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(saved ? 1 : 0, {
      duration: 200,
    });
  }, [saved]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(progress.value, [0, 1], [1, 1.15]),
      },
    ],
  }));

  return (
    <Pressable
      onPress={() => setSaved(v => !v)}
      style={styles.container}
    >
      <AnimatedSvg
        width={28}
        height={28}
        viewBox="0 0 24 24"
        style={animatedStyle}
      >
        <Path
          d="M6 2h12v20l-6-4-6 4V2z"
          fill={saved ? '#FFD700' : 'none'}   // ⭐ yellow or empty
          stroke={saved ? '#FFD700' : '#ffffff'} // outline white
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </AnimatedSvg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});