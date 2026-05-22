// AudioWaveLoader.js

import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';

const BAR_COUNT = 5;

const colors = [
  '#4c86f9',
  '#49a84c',
  '#f6bb02',
  '#f97316',
  '#2196f3',
];

const AudioWaveLoader = () => {
  const animations = useRef(
    [...Array(BAR_COUNT)].map(() => new Animated.Value(0.2)),
  ).current;

  useEffect(() => {
    const createAnimation = (anim, delay) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),

          Animated.timing(anim, {
            toValue: 1,
            duration: 300,
            easing: Easing.ease,
            useNativeDriver: true,
          }),

          Animated.timing(anim, {
            toValue: 0.2,
            duration: 300,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
        ]),
      );
    };

    const loops = animations.map((anim, index) =>
      createAnimation(anim, index * 100),
    );

    Animated.parallel(loops).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.loading}>
        {animations.map((anim, index) => (
          <Animated.View
            key={index}
            style={[
              styles.bar,
              {
                backgroundColor: colors[index],
                transform: [{ scaleY: anim }],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default AudioWaveLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loading: {
    width: 100,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  bar: {
    width: 6,
    height: 50,
    borderRadius: 20,
  },
});