import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';

const {width} = Dimensions.get('window');

const MarqueeButton = () => {
  const translateX = useRef(new Animated.Value(width)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateX, {
        toValue: -250,
        duration: 4000,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity activeOpacity={0.9} style={styles.button}>
        <Animated.Text
          style={[
            styles.marqueeText,
            {
              transform: [{translateX}],
            },
          ]}>
          🚀 Marquee Animation Button 🚀
        </Animated.Text>
      </TouchableOpacity>
    </View>
  );
};

export default MarqueeButton;

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    alignItems: 'center',
  },

  button: {
    width: 280,
    height: 60,
    backgroundColor: '#111',
    borderRadius: 18,
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#00E5FF',
  },

  marqueeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00E5FF',
    position: 'absolute',
    whiteSpace: 'nowrap',
  },
});