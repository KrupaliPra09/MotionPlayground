// RadialPulseLoader.js

import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';

const TOTAL_BARS = 10;

const RadialPulseLoader = () => {
  const animations = useRef(
    [...Array(TOTAL_BARS)].map(() => new Animated.Value(1)),
  ).current;

  useEffect(() => {
    const animationsLoop = animations.map((anim, index) =>
      Animated.sequence([
        Animated.delay(index * 100),

        Animated.timing(anim, {
          toValue: 1.5,
          duration: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),

        Animated.timing(anim, {
          toValue: 1,
          duration: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]),
    );

    Animated.loop(
      Animated.stagger(100, animationsLoop),
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.spinner}>
        {[...Array(TOTAL_BARS)].map((_, index) => {
          const rotate = `${(360 / TOTAL_BARS) * index}deg`;

          return (
            <Animated.View
              key={index}
              style={[
                styles.bar,
                {
                  transform: [
                    { rotate },
                    { translateY: -40 },
                    { scaleY: animations[index] },
                  ],
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

export default RadialPulseLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  spinner: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bar: {
    position: 'absolute',
    width: 8,
    height: 28,
    borderRadius: 20,
    backgroundColor: '#000',
  },
});