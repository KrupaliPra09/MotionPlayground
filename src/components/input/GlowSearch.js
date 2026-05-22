import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

const AnimatedView = Animated.createAnimatedComponent(View);

export default function GlowSearch() {
  const [text, setText] = useState('');
  const focus = useSharedValue(0);

  const onFocus = () => {
    focus.value = withTiming(1, { duration: 250 });
  };

  const onBlur = () => {
    focus.value = withTiming(0, { duration: 250 });
  };

  const glowStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: focus.value ? 1.02 : 1 }],
      shadowOpacity: focus.value ? 0.4 : 0.1,
    };
  });

  return (
    <AnimatedView style={[styles.wrapper, glowStyle]}>
      {/* OUTER GLOW */}
      <LinearGradient
        colors={['#402fb5', '#cf30aa']}
        style={styles.glow}
      />

      {/* MAIN INPUT CONTAINER */}
      <View style={styles.container}>
        {/* ICON */}
        <Svg width={18} height={18} viewBox="0 0 24 24" style={styles.icon}>
          <Path
            d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
            stroke="white"
            strokeWidth={2}
            fill="none"
          />
        </Svg>

        {/* INPUT */}
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Search..."
          placeholderTextColor="#aaa"
          onFocus={onFocus}
          onBlur={onBlur}
          style={styles.input}
        />
      </View>
    </AnimatedView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 260,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 280,
    height: 70,
    borderRadius: 18,
    opacity: 0.4,
  },
  container: {
    width: 250,
    height: 50,
    backgroundColor: '#0f0f10',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 10,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 14,
  },
  icon: {
    opacity: 0.8,
  },
});