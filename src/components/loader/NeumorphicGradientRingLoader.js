
import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const NeumorphicGradientRingLoader = () => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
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
      <View style={styles.loader}>
        <View style={styles.circle}>
          <Animated.View
            style={[
              styles.gradientWrapper,
              {
                transform: [{ rotate }],
              },
            ]}
          >
            <LinearGradient
              colors={['#2196f3', '#e91e63']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradient}
            />
          </Animated.View>

          <View style={styles.innerCircle} />
        </View>
      </View>
    </View>
  );
};

export default NeumorphicGradientRingLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e6edf5',
  },

  loader: {
    width: 200,
    height: 200,
    borderRadius: 50,
    backgroundColor: '#c9d5e0',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 10,
      height: 10,
    },
    shadowOpacity: 0.15,
    shadowRadius: 15,

    elevation: 12,
  },

  circle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#acbaca',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#152b4a',
    shadowOffset: {
      width: 5,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,

    elevation: 8,
  },

  gradientWrapper: {
    position: 'absolute',
    width: 122,
    height: 122,
    borderRadius: 61,
    justifyContent: 'center',
    alignItems: 'center',
  },

  gradient: {
    width: '100%',
    height: '100%',
    borderRadius: 61,
  },

  innerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#acbaca',
    zIndex: 10,
  },
});