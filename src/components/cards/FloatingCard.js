import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Pressable,
  Easing,
} from 'react-native';

const FloatingCard = () => {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pressAnim = useRef(new Animated.Value(0)).current;

  // Floating loop animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const onPressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  // Floating translateY
  const floatY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -12],
  });

  // Press lift scale
  const scale = pressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.96],
  });

  // Shadow depth
  const shadowOpacity = pressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.25, 0.1],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.shadow,
          {
            opacity: shadowOpacity,
          },
        ]}
      />

      <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
        <Animated.View
          style={[
            styles.card,
            {
              transform: [
                { translateY: floatY },
                { scale },
              ],
            },
          ]}
        >
          <Text style={styles.title}>Expense Card</Text>
          <Text style={styles.subtitle}>You owe ₹1200</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
};

export default FloatingCard;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#0F172A',
  },

  card: {
    width: 280,
    height: 140,
    backgroundColor: '#F5B027',
    borderRadius: 20,
    padding: 20,

    justifyContent: 'center',

    borderWidth: 3,
    borderColor: '#f2ece7ff',

    elevation: 8,
  },

  shadow: {
    position: 'absolute',
    width: 280,
    height: 140,
    backgroundColor: '#000',
    borderRadius: 20,
    top: '50%',
    marginTop: 10,
  },

  title: {
    color: '#171515ff',
    fontSize: 20,
    fontWeight: '800',
  },

  subtitle: {
    color: '#2b3037ff',
    marginTop: 8,
    fontSize: 14,
  },
});