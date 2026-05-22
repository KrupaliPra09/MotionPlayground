import React, { useState, useEffect } from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export default function MinimalCheckbox() {
  const [checked, setChecked] = useState(false);

  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withTiming(checked ? 1 : 0, {
      duration: 120,
    });
  }, [checked]);

  const animatedFill = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={() => setChecked(!checked)}
      style={styles.container}
    >
      {/* BORDER BOX */}
      <View style={styles.box}>
        {/* FILL */}
        <Animated.View style={[styles.fill, animatedFill]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  box: {
    width: 28,
    height: 28,
    borderWidth: 3,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fill: {
    width: 14,
    height: 14,
    backgroundColor: '#fff',
  },
});