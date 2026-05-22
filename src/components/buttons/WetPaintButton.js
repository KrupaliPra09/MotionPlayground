import React, {useRef} from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  Text,
  View,
  StyleSheet,
} from 'react-native';

const WetPaintButton = () => {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const startEffect = () => {
    scaleAnim.setValue(0);

    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 50,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scaleAnim, {
        toValue: 0,
        friction: 5,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <TouchableWithoutFeedback onPress={startEffect}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.paint,
            {
              transform: [{scale: scaleAnim}],
              opacity: scaleAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.5],
              }),
            },
          ]}
        />

        <View style={styles.button}>
          <Text style={styles.text}>Wet Paint Button</Text>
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

  paint: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#FF1744',
  },

  button: {
    backgroundColor: '#D50000',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 18,
    overflow: 'hidden',
  },

  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WetPaintButton;