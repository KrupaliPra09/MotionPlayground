import React, {useRef} from 'react';
import {
  Animated,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

const FlipButton = () => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const flip = () => {
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start(() => rotateAnim.setValue(0));
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <Animated.View
      style={{transform: [{rotateY: rotate}]}}>
      <TouchableOpacity style={styles.button} onPress={flip}>
        <Text style={styles.text}>Flip Button</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#ff5722',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default FlipButton;