// NeonOrbitalLoader.js

import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';

const NeonOrbitalLoader = () => {
  const rotateAnim = useRef(
    new Animated.Value(0),
  ).current;

  const progressAnim = useRef(
    new Animated.Value(0),
  ).current;

  const [percentage, setPercentage] =
    useState(0);

  useEffect(() => {
    // ROTATION
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    // PERCENTAGE
    Animated.loop(
      Animated.timing(progressAnim, {
        toValue: 100,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    ).start();

    const listener =
      progressAnim.addListener(({ value }) => {
        setPercentage(Math.floor(value));
      });

    return () => {
      progressAnim.removeListener(listener);
    };
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.loader}>

        {/* ROTATING GLOW */}
        <Animated.View
          style={[
            styles.externalShadow,
            {
              transform: [{ rotate }],
            },
          ]}
        >
          <View style={styles.central} />
        </Animated.View>

        {/* PERCENTAGE */}
        <View style={styles.textWrapper}>
          <Text style={styles.text}>
            {percentage}%
          </Text>
        </View>

      </View>
    </View>
  );
};

export default NeonOrbitalLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#212121',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loader: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },

  externalShadow: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: 'cyan',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 20,

    elevation: 20,
  },

  central: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#212121',

    shadowColor: '#ffffff',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 10,

    elevation: 10,
  },

  textWrapper: {
    position: 'absolute',
  },

  text: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 1,
  },
});