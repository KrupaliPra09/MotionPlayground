import React from 'react';
import {Text, Pressable, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ScaleButton = () => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{scale: scale.value}],
    };
  });

  return (
    <AnimatedPressable
      style={[styles.button, animatedStyle]}
      onPressIn={() => {
        scale.value = withTiming(1.2, {duration: 150});
      }}
      onPressOut={() => {
        scale.value = withTiming(1, {duration: 150});
      }}>
      <Text style={styles.text}>Scale Button</Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#EC4899',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
  },
  text: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default ScaleButton;