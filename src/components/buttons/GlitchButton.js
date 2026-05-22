// GlitchButton.js

import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const GlitchButton = () => {
  const glitchAnim = useRef(new Animated.Value(0)).current;

  const startGlitch = () => {
    Animated.sequence([
      Animated.timing(glitchAnim, {
        toValue: 8,
        duration: 40,
        useNativeDriver: true,
      }),
      Animated.timing(glitchAnim, {
        toValue: -8,
        duration: 40,
        useNativeDriver: true,
      }),
      Animated.timing(glitchAnim, {
        toValue: 6,
        duration: 40,
        useNativeDriver: true,
      }),
      Animated.timing(glitchAnim, {
        toValue: -6,
        duration: 40,
        useNativeDriver: true,
      }),
      Animated.timing(glitchAnim, {
        toValue: 0,
        duration: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={startGlitch}
        style={styles.button}
      >
        {/* Red Shadow Layer */}
        <Animated.Text
          style={[
            styles.glitchText,
            styles.redLayer,
            {
              transform: [{ translateX: glitchAnim }],
            },
          ]}
        >
          GLITCH
        </Animated.Text>

        {/* Blue Shadow Layer */}
        <Animated.Text
          style={[
            styles.glitchText,
            styles.blueLayer,
            {
              transform: [{ translateX: Animated.multiply(glitchAnim, -1) }],
            },
          ]}
        >
          GLITCH
        </Animated.Text>

        {/* Main Text */}
        <Text style={styles.mainText}>GLITCH</Text>
      </TouchableOpacity>
    </View>
  );
};

export default GlitchButton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    width: 220,
    height: 70,
    backgroundColor: '#111827',
    borderWidth: 2,
    borderColor: '#00FFFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 12,
  },

  mainText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
    zIndex: 3,
  },

  glitchText: {
    position: 'absolute',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },

  redLayer: {
    color: '#FF004D',
    left: 4,
    zIndex: 1,
  },

  blueLayer: {
    color: '#00E5FF',
    right: 4,
    zIndex: 2,
  },
});