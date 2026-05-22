import React, { useState, useEffect } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  runOnJS,   // ✅ IMPORTANT
} from 'react-native-reanimated';

export default function DownloadButton() {
  const [state, setState] = useState('idle');

  const progress = useSharedValue(0);

  useEffect(() => {
    if (state === 'downloading') {
      progress.value = withTiming(1, { duration: 3000 }, (finished) => {
        if (finished) {
          runOnJS(setState)('done');  // ✅ FIX HERE
        }
      });
    }
  }, [state]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: interpolate(progress.value, [0, 1], [120, 160]),
    backgroundColor: state === 'done' ? '#23ae23' : '#5b5bf0',
  }));

  return (
    <Pressable
      onPress={() => {
        if (state === 'idle') setState('downloading');
        else if (state === 'done') setState('idle');
      }}
    >
      <Animated.View style={[styles.btn, animatedStyle]}>
        <Text style={styles.text}>
          {state === 'idle' && 'Download'}
          {state === 'downloading' && 'Installing...'}
          {state === 'done' && 'Open'}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: '600',
  },
});