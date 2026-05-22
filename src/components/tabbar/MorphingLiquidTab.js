import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

const tabs = ['Home', 'Search', 'Like', 'Profile'];

const MorphingLiquidTab = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // ONLY native-driver animations
  const translateX = useRef(new Animated.Value(0)).current;
  const scaleX = useRef(new Animated.Value(1)).current;
  const scaleY = useRef(new Animated.Value(1)).current;

  const TAB_WIDTH = 82;

  const animateTab = index => {
    setActiveIndex(index);

    Animated.parallel([
      Animated.spring(translateX, {
        toValue: index * TAB_WIDTH,
        useNativeDriver: true,
        friction: 7,
        tension: 80,
      }),

      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleX, {
            toValue: 1.4,
            duration: 180,
            useNativeDriver: true,
          }),

          Animated.timing(scaleY, {
            toValue: 0.8,
            duration: 180,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.spring(scaleX, {
            toValue: 1,
            friction: 5,
            useNativeDriver: true,
          }),

          Animated.spring(scaleY, {
            toValue: 1,
            friction: 5,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {/* Liquid Bubble */}
        <Animated.View
          style={[
            styles.liquidBubble,
            {
              transform: [
                {translateX},
                {scaleX},
                {scaleY},
                {translateY: -12},
              ],
            },
          ]}
        />

        {tabs.map((tab, index) => {
          const active = activeIndex === index;

          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.9}
              style={styles.tabButton}
              onPress={() => animateTab(index)}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color: active ? '#fff' : '#64748B',
                    fontSize: active ? 16 : 14,
                  },
                ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default MorphingLiquidTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabBar: {
    width: 330,
    height: 90,
    backgroundColor: '#0F172A',
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 15,
  },

  liquidBubble: {
    position: 'absolute',
    left: 7,
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: '#2563EB',

    shadowColor: '#3B82F6',
    shadowOpacity: 0.9,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 20,
  },

  tabButton: {
    width: 82,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  tabText: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});