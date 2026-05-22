import React, {useRef} from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
} from 'react-native';

const tabs = [
  {
    id: 1,
    icon: require('../../assets/icons/home.png'),
  },
  {
    id: 2,
    icon: require('../../assets/icons/search.png'),
  },
  {
    id: 3,
    icon: require('../../assets/icons/heart.png'),
  },
  {
    id: 4,
    icon: require('../../assets/icons/profile.png'),
  },
];

const AnimatedTabBar = () => {
  const scales = useRef(
    tabs.map(() => new Animated.Value(1)),
  ).current;

  const onPressIn = index => {
    Animated.spring(scales[index], {
      toValue: 1.3,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = index => {
    Animated.spring(scales[index], {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {tabs.map((item, index) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.8}
          onPressIn={() => onPressIn(index)}
          onPressOut={() => onPressOut(index)}>
          
          <Animated.View
            style={[
              styles.iconWrapper,
              {
                transform: [{scale: scales[index]}],
              },
            ]}>
            
            <Image
              source={item.icon}
              style={styles.icon}
              resizeMode="contain"
            />
          </Animated.View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default AnimatedTabBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 25,
    justifyContent: 'space-around',
    alignItems: 'center',

    shadowColor: '#00F5FF',
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },

  iconWrapper: {
    width: 55,
    height: 55,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    marginHorizontal:15
  },

  icon: {
    width: 28,
    height: 28,
    tintColor: '#fff',
  },
});