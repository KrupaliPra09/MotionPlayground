import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const TiltShineCard = () => {
  const tilt = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const shine = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onPanResponderMove: (_, gesture) => {
        const rotateX = gesture.dy / 20;
        const rotateY = gesture.dx / 20;

        tilt.setValue({ x: rotateY, y: rotateX });

        shine.setValue(gesture.dx / width);
      },

      onPanResponderRelease: () => {
        Animated.spring(tilt, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true,
        }).start();

        Animated.spring(shine, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  const rotateX = tilt.y.interpolate({
    inputRange: [-30, 30],
    outputRange: ['30deg', '-30deg'],
  });

  const rotateY = tilt.x.interpolate({
    inputRange: [-30, 30],
    outputRange: ['-30deg', '30deg'],
  });

  const shineTranslate = shine.interpolate({
    inputRange: [-1, 1],
    outputRange: [-200, 200],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            transform: [
              { perspective: 1000 },
              { rotateX },
              { rotateY },
            ],
          },
        ]}
      >
        {/* Shine Layer */}
        <Animated.View
          style={[
            styles.shine,
            {
              transform: [{ translateX: shineTranslate }],
            },
          ]}
        />

        <Text style={styles.title}>Tilt Shine Card</Text>
        <Text style={styles.subtitle}>Move your finger ✨</Text>
      </Animated.View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: 300,
    height: 180,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    overflow: 'hidden',

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#334155',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },

    elevation: 8,
  },

  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  subtitle: {
    color: '#94A3B8',
    marginTop: 10,
    fontSize: 14,
  },

  shine: {
    position: 'absolute',
    width: 120,
    height: '200%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    transform: [{ rotate: '25deg' }],
    top: -50,
    left: -100,
  },
});
export default TiltShineCard;