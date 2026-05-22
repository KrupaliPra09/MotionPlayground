import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  View,
} from 'react-native';

const StairBounceLoader = () => {
  const bounce = useRef(new Animated.Value(0)).current;
  const step = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, {
          toValue: -90,
          duration: 500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),

        Animated.timing(bounce, {
          toValue: 0,
          duration: 500,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.timing(step, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    ).start();
  }, []);

  const step1Opacity = step.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [0.3, 1, 1],
  });

  const step2Opacity = step.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.3, 1],
  });

  const step3Opacity = step.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [0.3, 0.3, 1],
  });

  return (
    <View style={styles.container}>
      <View style={styles.loader}>

        {/* Ball */}
        <Animated.View
          style={[
            styles.ball,
            {
              transform: [{translateY: bounce}],
            },
          ]}
        />

        {/* Steps */}
        <Animated.View
          style={[
            styles.step,
            styles.step1,
            {opacity: step1Opacity},
          ]}
        />

        <Animated.View
          style={[
            styles.step,
            styles.step2,
            {opacity: step2Opacity},
          ]}
        />

        <Animated.View
          style={[
            styles.step,
            styles.step3,
            {opacity: step3Opacity},
          ]}
        />
      </View>
    </View>
  );
};

export default StairBounceLoader;

const styles = StyleSheet.create({
  container: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loader: {
    width: 140,
    height: 180,
    position: 'relative',
  },

  ball: {
    position: 'absolute',
    bottom: 20,
    left: 50,

    width: 34,
    height: 34,
    borderRadius: 17,

    backgroundColor: '#2A9D8F',

    shadowColor: '#2A9D8F',
    shadowOpacity: 0.9,
    shadowRadius: 15,
    elevation: 12,
  },

  step: {
    position: 'absolute',
    height: 8,
    borderRadius: 6,
    backgroundColor: '#E2E8F0',
  },

  step1: {
    width: 45,
    top: 20,
    right: 0,
  },

  step2: {
    width: 45,
    top: 75,
    right: 35,
  },

  step3: {
    width: 45,
    top: 130,
    right: 70,
  },
});