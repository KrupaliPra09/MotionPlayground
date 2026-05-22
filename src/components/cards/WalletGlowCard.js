import React, {useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Pressable,
} from 'react-native';

const WalletGlowCard = () => {
  const scale = useRef(new Animated.Value(1)).current;
  const overlayScale = useRef(new Animated.Value(1)).current;
  const circleScale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1.03,
        useNativeDriver: true,
      }),

      Animated.timing(overlayScale, {
        toValue: 5,
        duration: 400,
        useNativeDriver: true,
      }),

      Animated.spring(circleScale, {
        toValue: 1.1,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const onPressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),

      Animated.timing(overlayScale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),

      Animated.spring(circleScale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{scale}],
          },
        ]}>
        
        {/* Overlay Glow */}
        <Animated.View
          style={[
            styles.overlay,
            {
              transform: [{scale: overlayScale}],
            },
          ]}
        />

        {/* Circle */}
        <Animated.View
          style={[
            styles.circle,
            {
              transform: [{scale: circleScale}],
            },
          ]}>
          <Text style={styles.icon}>💳</Text>
        </Animated.View>

        <Text style={styles.title}>Wallet</Text>
      </Animated.View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  card: {
    width: 220,
    height: 320,
    backgroundColor: '#111827',
    borderRadius: 24,

    justifyContent: 'center',
    alignItems: 'center',

    overflow: 'hidden',

    shadowColor: '#C084FC',
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },

  overlay: {
    width: 120,
    height: 120,
    borderRadius: 60,

    backgroundColor: '#A855F7',

    position: 'absolute',
    top: 70,
    left: 50,

    opacity: 0.25,
  },

  circle: {
    width: 130,
    height: 130,
    borderRadius: 65,

    backgroundColor: '#C084FC',

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 4,
    borderColor: '#E9D5FF',

    zIndex: 2,
  },

  icon: {
    fontSize: 50,
  },

  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 30,

    zIndex: 2,
  },
});

export default WalletGlowCard;