import React, {useRef} from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  View,
  Text,
  StyleSheet,
} from 'react-native';

const RippleButton = () => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0.5)).current;

  const startRipple = () => {
    scaleAnim.setValue(0);
    opacityAnim.setValue(0.5);

    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 4,
        duration: 600,
        useNativeDriver: true,
      }),

      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <TouchableWithoutFeedback onPress={startRipple}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.ripple,
            {
              transform: [{scale: scaleAnim}],
              opacity: opacityAnim,
            },
          ]}
        />

        <View style={styles.button}>
          <Text style={styles.text}>Ripple Button</Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },

  ripple: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6200EE',
  },

  button: {
    backgroundColor: '#6200EE',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 14,
    overflow: 'hidden',
  },

  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default RippleButton;