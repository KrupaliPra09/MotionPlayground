// Rotate3DButton.js

import React, { useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';

const Rotate3DButton = () => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const startRotate = () => {
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 2000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      rotateAnim.setValue(0);
    });
  };

  const rotateX = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Pressable onPress={startRotate}>
        <Animated.View
          style={[
            styles.buttonWrapper,
            {
              transform: [
                { perspective: 1000 },
                { rotateX },
              ],
            },
          ]}
        >
          {/* Front */}
          <View style={[styles.face, styles.front]}>
            <Text style={styles.text}>BUTTON</Text>
          </View>

          {/* Top */}
          <View
            style={[
              styles.face,
              styles.top,
              {
                transform: [
                  { rotateX: '90deg' },
                  { translateY: -25 },
                ],
              },
            ]}
          >
            <Text style={styles.text}>BUTTON</Text>
          </View>

          {/* Back */}
          <View
            style={[
              styles.face,
              styles.back,
              {
                transform: [
                  { rotateX: '180deg' },
                ],
              },
            ]}
          >
            <Text style={styles.text}>BUTTON</Text>
          </View>

          {/* Bottom */}
          <View
            style={[
              styles.face,
              styles.bottom,
              {
                transform: [
                  { rotateX: '-90deg' },
                  { translateY: 25 },
                ],
              },
            ]}
          >
            <Text style={styles.text}>BUTTON</Text>
          </View>
        </Animated.View>
      </Pressable>
    </View>
  );
};

export default Rotate3DButton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonWrapper: {
    width: 160,
    height: 60,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },

  face: {
    position: 'absolute',
    width: 160,
    height: 60,

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 2,
    borderColor: '#000',

    backgroundColor: 'rgba(255,255,255,0.95)',

    backfaceVisibility: 'hidden',
  },

  front: {
    backgroundColor: '#FFFFFF',
  },

  top: {
    backgroundColor: 'rgba(3,169,244,0.85)',
  },

  back: {
    backgroundColor: '#0EA5E9',
  },

  bottom: {
    backgroundColor: '#38BDF8',
  },

  text: {
    color: '#000',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2,
  },
});