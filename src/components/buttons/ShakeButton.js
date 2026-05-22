import React, {useRef} from 'react';
import {Animated, TouchableOpacity, Text, StyleSheet} from 'react-native';

const ShakeButton = () => {
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const startShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={{transform: [{translateX: shakeAnim}]}}>
      <TouchableOpacity style={styles.button} onPress={startShake}>
        <Text style={styles.text}>Shake Button</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ShakeButton;