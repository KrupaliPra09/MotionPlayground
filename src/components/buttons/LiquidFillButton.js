// LiquidFillButton.js

import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';

const LiquidFillButton = () => {
  const fillAnim = useRef(new Animated.Value(0)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.parallel([
      Animated.timing(fillAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }),

      Animated.loop(
        Animated.sequence([
          Animated.timing(waveAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          Animated.timing(waveAnim, {
            toValue: 0,
            duration: 1000,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  };

  const resetAnimation = () => {
    fillAnim.setValue(0);
    waveAnim.setValue(0);
  };

  const liquidHeight = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 70],
  });

  const waveTranslate = waveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 10],
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={startAnimation}
        onPressOut={resetAnimation}
        style={styles.button}
      >
        {/* Liquid Fill */}
        <Animated.View
          style={[
            styles.liquid,
            {
              height: liquidHeight,
            },
          ]}
        >
          {/* Moving Wave */}
          <Animated.View
            style={[
              styles.wave,
              {
                transform: [{ translateX: waveTranslate }],
              },
            ]}
          />
        </Animated.View>

        <Text style={styles.text}>LIQUID</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LiquidFillButton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    width: 240,
    height: 70,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#38BDF8',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111827',
  },

  liquid: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#0EA5E9',
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },

  wave: {
    position: 'absolute',
    top: -10,
    width: 300,
    height: 25,
    backgroundColor: '#7DD3FC',
    borderRadius: 50,
    opacity: 0.7,
  },

  text: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
    zIndex: 10,
  },
});