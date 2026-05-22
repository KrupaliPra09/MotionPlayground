import React, { useEffect, useRef } from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';

const DOTS = 4;

const QuantumLoader = () => {
  const animations = useRef(
    [...Array(DOTS)].map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const loops = animations.map((anim, index) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(index * 150),

          Animated.timing(anim, {
            toValue: 1,
            duration: 500,
            easing: Easing.linear,
            useNativeDriver: true,
          }),

          Animated.timing(anim, {
            toValue: 0,
            duration: 500,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
        ])
      );
    });

    Animated.parallel(loops).start();

    return () => {
      animations.forEach(anim => anim.stopAnimation());
    };
  }, []);

  return (
    <View style={styles.container}>
      {animations.map((anim, index) => {
        const translateY = anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -20],
        });

        const scale = anim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.4],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                transform: [
                  { translateY },
                  { scale },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

export default QuantumLoader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 80,
  },

  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#6366F1',
    marginHorizontal: 10,
  },
});