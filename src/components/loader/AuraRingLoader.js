// AuraRingLoader.js

import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const AuraRingLoader = () => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.loaderWrapper,
          {
            transform: [{ rotate }],
          },
        ]}
      >
        {/* Glow Layers */}
        <LinearGradient
          colors={['#9b59b6', '#84cdfa', '#5ad1cd']}
          style={[styles.glowCircle, styles.blur5]}
        />

        <LinearGradient
          colors={['#9b59b6', '#84cdfa', '#5ad1cd']}
          style={[styles.glowCircle, styles.blur10]}
        />

        <LinearGradient
          colors={['#9b59b6', '#84cdfa', '#5ad1cd']}
          style={[styles.glowCircle, styles.blur20]}
        />

        <LinearGradient
          colors={['#9b59b6', '#84cdfa', '#5ad1cd']}
          style={[styles.glowCircle, styles.blur40]}
        />

        {/* Main Ring */}
        <LinearGradient
          colors={['#9b59b6', '#84cdfa', '#5ad1cd']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.mainCircle}
        />

        {/* Inner White Circle */}
        <View style={styles.innerCircle} />
      </Animated.View>
    </View>
  );
};

export default AuraRingLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loaderWrapper: {
    width: 96,
    height: 96,
    justifyContent: 'center',
    alignItems: 'center',
  },

  glowCircle: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    opacity: 0.9,
  },

  mainCircle: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
  },

  blur5: {
    opacity: 0.7,
  },

  blur10: {
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.5,
  },

  blur20: {
    width: 110,
    height: 110,
    borderRadius: 55,
    opacity: 0.3,
  },

  blur40: {
    width: 125,
    height: 125,
    borderRadius: 62.5,
    opacity: 0.15,
  },

  innerCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#ffffff',
    borderWidth: 5,
    borderColor: '#ffffff',
    zIndex: 10,
  },
});