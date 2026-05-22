import React, { useState } from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
} from 'react-native-reanimated';

const AnimatedView = Animated.createAnimatedComponent(View);

export default function GlitchInput() {
  const [text, setText] = useState('');

  const shake = useSharedValue(0);

  const onFocus = () => {
    shake.value = withSequence(
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(6, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: shake.value }],
    };
  });

  return (
    <AnimatedView style={[styles.container, animatedStyle]}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Search the internet..."
        placeholderTextColor="#888"
        onFocus={onFocus}
        style={styles.input}
      />
    </AnimatedView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 270,
    height: 60,
    borderWidth: 3,
    borderColor: '#000',
    backgroundColor: '#fff',
    justifyContent: 'center',
    paddingHorizontal: 12,

    // shadow like your CSS box-shadow
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  input: {
    fontSize: 16,
    color: '#000',
    fontFamily: 'Courier',
  },
});