// BubbleButton.js

import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';

const BubbleButton = () => {
  const scale = useRef(new Animated.Value(1)).current;

  const bubble1 = useRef(new Animated.Value(0)).current;
  const bubble2 = useRef(new Animated.Value(0)).current;
  const bubble3 = useRef(new Animated.Value(0)).current;

  const animateBubble = (bubble, delay = 0) => {
    return Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(bubble, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(bubble, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }),
    ]);
  };

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();

    Animated.parallel([
      animateBubble(bubble1, 0),
      animateBubble(bubble2, 150),
      animateBubble(bubble3, 300),
    ]).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      tension: 80,
      useNativeDriver: true,
    }).start();
  };

  const bubbleStyle = (bubble, x, y, size) => ({
    opacity: bubble.interpolate({
      inputRange: [0, 1],
      outputRange: [0.7, 0],
    }),
    transform: [
      {
        translateY: bubble.interpolate({
          inputRange: [0, 1],
          outputRange: [0, y],
        }),
      },
      {
        translateX: bubble.interpolate({
          inputRange: [0, 1],
          outputRange: [0, x],
        }),
      },
      {
        scale: bubble.interpolate({
          inputRange: [0, 1],
          outputRange: [0.5, 1.8],
        }),
      },
    ],
    width: size,
    height: size,
  });

  return (
    <View style={styles.container}>
      <View style={styles.bubbleContainer}>
        <Animated.View
          style={[styles.bubble, bubbleStyle(bubble1, -40, -80, 18)]}
        />
        <Animated.View
          style={[styles.bubble, bubbleStyle(bubble2, 0, -100, 25)]}
        />
        <Animated.View
          style={[styles.bubble, bubbleStyle(bubble3, 40, -80, 15)]}
        />

        <Animated.View
          style={{
            transform: [{ scale }],
          }}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            style={styles.button}
          >
            <Text style={styles.text}>Bubble Button</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

export default BubbleButton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  bubbleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 35,
    borderRadius: 40,
    elevation: 6,
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  bubble: {
    position: 'absolute',
    backgroundColor: '#93C5FD',
    borderRadius: 100,
  },
});