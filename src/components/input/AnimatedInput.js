import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

const AnimatedView = Animated.createAnimatedComponent(View);

export default function AnimatedInput() {
  const [text, setText] = useState('');
  const focus = useSharedValue(0);

  const onFocus = () => {
    focus.value = withTiming(1, { duration: 200 });
  };

  const onBlur = () => {
    focus.value = withTiming(0, { duration: 200 });
  };

  const containerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withTiming(focus.value ? 1.02 : 1),
        },
      ],
      borderColor: focus.value ? '#4f29f0' : '#000',
    };
  });

  const iconStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withTiming(focus.value ? 1.2 : 1),
        },
      ],
    };
  });

  return (
    <AnimatedView style={[styles.container, containerStyle]}>
      <Animated.View style={iconStyle}>
        <Svg width={18} height={18} viewBox="0 0 24 24">
          <Path
            d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
            stroke="black"
            strokeWidth={2}
            fill="none"
          />
        </Svg>
      </Animated.View>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Search..."
        onFocus={onFocus}
        onBlur={onBlur}
        style={styles.input}
        placeholderTextColor="#666"
      />
    </AnimatedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 45,
    gap: 10,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    fontSize: 14,
  },
});