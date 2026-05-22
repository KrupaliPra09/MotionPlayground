import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
} from 'react-native';

const DATA = [
  { id: 1, title: 'Expense 1', subtitle: 'You owe ₹500' },
  { id: 2, title: 'Expense 2', subtitle: 'You owe ₹1200' },
  { id: 3, title: 'Expense 3', subtitle: 'You get ₹300' },
];

const SwipeCards = () => {
  const [index, setIndex] = useState(0);

  const position = useRef(new Animated.ValueXY()).current;

  const rotate = position.x.interpolate({
    inputRange: [-200, 0, 200],
    outputRange: ['-20deg', '0deg', '20deg'],
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 120) {
          swipeRight();
        } else if (gesture.dx < -120) {
          swipeLeft();
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const swipeLeft = () => {
    Animated.timing(position, {
      toValue: { x: -500, y: 0 },
      duration: 200,
      useNativeDriver: false,
    }).start(() => nextCard());
  };

  const swipeRight = () => {
    Animated.timing(position, {
      toValue: { x: 500, y: 0 },
      duration: 200,
      useNativeDriver: false,
    }).start(() => nextCard());
  };

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const nextCard = () => {
    position.setValue({ x: 0, y: 0 });
    setIndex((prev) => prev + 1);
  };

  const renderCard = () => {
    if (index >= DATA.length) {
      return (
        <View style={styles.center}>
          <Text style={styles.done}>No More Cards</Text>
        </View>
      );
    }

    const item = DATA[index];

    return (
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            transform: [
              { translateX: position.x },
              { translateY: position.y },
              { rotate },
            ],
          },
        ]}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </Animated.View>
    );
  };

  return <View style={styles.container}>{renderCard()}</View>;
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
    backgroundColor: '#57dfd2ff',
    borderRadius: 20,
    padding: 20,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },

    elevation: 8,
  },

  title: {
    color: '#1d1c1cff',
    fontSize: 22,
    fontWeight: '800',
  },

  subtitle: {
    color: '#263243ff',
    marginTop: 10,
    fontSize: 14,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  done: {
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: '700',
  },
});
export default SwipeCards;