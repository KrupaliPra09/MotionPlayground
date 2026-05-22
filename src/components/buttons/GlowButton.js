import React, {useEffect, useRef} from 'react';
import {
  Animated,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

const GlowButton = () => {
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ]),
    ).start();
  }, []);

  const shadowRadius = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [5, 20],
  });

  const opacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  return (
    <Animated.View
      style={[
        styles.button,
        {
          shadowRadius,
          shadowOpacity: opacity,
        },
      ]}>
      <TouchableOpacity activeOpacity={0.8}>
        <Text style={styles.text}>Glow Button</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#00E5FF',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 14,
    alignItems: 'center',
    marginVertical: 15,

    shadowColor: '#00E5FF',
    shadowOffset: {
      width: 0,
      height: 0,
    },

    elevation: 15,
  },

  text: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default GlowButton;