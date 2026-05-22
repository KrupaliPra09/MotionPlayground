import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const tabs = ['Home', 'Search', 'Chat', 'Profile'];

const LiquidTabBar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const TAB_WIDTH = 85;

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
        Animated.timing(scale, {
          toValue: 1.25,
          duration: 140,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 4,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  return (
    <View style={styles.wrapper}>
      {/* Liquid Bubble */}
      <Animated.View
        style={[
          styles.liquidBubble,
          {
            transform: [{translateX}, {scale}],
          },
        ]}
      />

      {/* Tabs */}
      {tabs.map((tab, index) => {
        const active = activeIndex === index;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            style={styles.tab}
            onPress={() => animateTab(index)}>
            <View style={styles.iconWrap}>
              <Text
                style={[
                  styles.icon,
                  {
                    color: active ? '#fff' : '#94A3B8',
                  },
                ]}>
                {tab[0]}
              </Text>
            </View>

            <Text
              style={[
                styles.label,
                {
                  color: active ? '#fff' : '#64748B',
                },
              ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default LiquidTabBar;

const styles = StyleSheet.create({
  wrapper: {
    width: 340,
    height: 90,
    backgroundColor: '#0F172A',
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    alignSelf: 'center',

    shadowColor: '#38BDF8',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 10,
  },

  liquidBubble: {
    position: 'absolute',
    width: 72,
    height: 72,
    backgroundColor: '#06B6D4',
    borderRadius: 36,
    left: 7,
    top: 9,

    shadowColor: '#22D3EE',
    shadowOpacity: 0.9,
    shadowRadius: 25,
    elevation: 12,
  },

  tab: {
    width: 85,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },

  iconWrap: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },

  icon: {
    fontSize: 20,
    fontWeight: '800',
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});