import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const tabs = ['Play', 'Live', 'Clan', 'User'];

const NeonGlowGamingTab = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const translateX = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0.7)).current;

  const TAB_WIDTH = 85;

  const startGlowAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.7,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  React.useEffect(() => {
    startGlowAnimation();
  }, []);

  const onPressTab = index => {
    setActiveIndex(index);

    Animated.spring(translateX, {
      toValue: index * TAB_WIDTH,
      friction: 7,
      tension: 80,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* Neon Active Pill */}
      <Animated.View
        style={[
          styles.activePill,
          {
            opacity: glowAnim,
            transform: [{translateX}],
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
            onPress={() => onPressTab(index)}>
            <Text
              style={[
                styles.icon,
                {
                  color: active ? '#00F5FF' : '#64748B',
                },
              ]}>
              {tab[0]}
            </Text>

            <Text
              style={[
                styles.label,
                {
                  color: active ? '#FFFFFF' : '#94A3B8',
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

export default NeonGlowGamingTab;

const styles = StyleSheet.create({
  container: {
    width: 340,
    height: 90,
    backgroundColor: '#050816',
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
    alignSelf: 'center',

    borderWidth: 1,
    borderColor: 'rgba(0,245,255,0.15)',

    shadowColor: '#00F5FF',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 12,
  },

  activePill: {
    position: 'absolute',
    width: 80,
    height: 60,
    backgroundColor: 'rgba(0,245,255,0.15)',
    borderRadius: 22,
    top: 15,
    left: 3,

    borderWidth: 1.5,
    borderColor: '#00F5FF',

    shadowColor: '#00F5FF',
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 15,
  },

  tab: {
    width: 85,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },

  icon: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 6,

    textShadowColor: '#00F5FF',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 10,
  },

  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});