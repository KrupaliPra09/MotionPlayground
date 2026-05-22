import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';

const tabs = ['Home', 'Search', 'Like', 'Profile'];

const WaveTransitionTabBar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const waveX = useRef(new Animated.Value(0)).current;
  const waveScale = useRef(new Animated.Value(1)).current;
  const iconLift = useRef(new Animated.Value(0)).current;

  const TAB_WIDTH = 82;

  const animateWave = index => {
    setActiveIndex(index);

    Animated.parallel([
      // Wave movement
      Animated.spring(waveX, {
        toValue: index * TAB_WIDTH,
        friction: 7,
        tension: 90,
        useNativeDriver: true,
      }),

      // Wave stretch
      Animated.sequence([
        Animated.timing(waveScale, {
          toValue: 1.35,
          duration: 180,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.spring(waveScale, {
          toValue: 1,
          friction: 4,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),

      // Floating effect
      Animated.sequence([
        Animated.timing(iconLift, {
          toValue: -10,
          duration: 150,
          useNativeDriver: true,
        }),

        Animated.spring(iconLift, {
          toValue: 0,
          friction: 4,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {/* Animated Wave */}
        <Animated.View
          style={[
            styles.waveBubble,
            {
              transform: [
                {translateX: waveX},
                {scaleX: waveScale},
                {translateY: -18},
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
              onPress={() => animateWave(index)}>
              <Animated.Text
                style={[
                  styles.tabText,
                  {
                    color: active ? '#fff' : '#64748B',
                    transform: active
                      ? [{translateY: iconLift}]
                      : [{translateY: 0}],
                  },
                ]}>
                {tab}
              </Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default WaveTransitionTabBar;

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
    borderRadius: 35,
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

  waveBubble: {
    position: 'absolute',
    left: 7,
    width: 68,
    height: 68,
    borderRadius: 30,
    backgroundColor: '#3B82F6',

    shadowColor: '#3B82F6',
    shadowOpacity: 0.9,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 18,
  },

  tabButton: {
    width: 82,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  tabText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});