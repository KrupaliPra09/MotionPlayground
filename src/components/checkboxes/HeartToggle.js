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

export default function HeartToggle() {
  const [liked, setLiked] = useState(false);

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(liked ? 1 : 0, {
      duration: 200,
    });
  }, [liked]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(progress.value, [0, 1], [1, 1.2]),
      },
    ],
  }));

  return (
    <Pressable
      onPress={() => setLiked(v => !v)}
      style={styles.container}
    >
      <AnimatedSvg
        width={50}
        height={50}
        viewBox="0 0 24 24"
        style={animatedStyle}
      >
        <Path
          d="M16.4,4C14.6,4,13,4.9,12,6.3C11,4.9,9.4,4,7.6,4C4.5,4,2,6.5,2,9.6C2,14,12,22,12,22s10-8,10-12.4C22,6.5,19.5,4,16.4,4z"
          fill={liked ? '#E3474F' : '#666'}
        />
      </AnimatedSvg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
});