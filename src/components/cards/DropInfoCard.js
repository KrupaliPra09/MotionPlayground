import React, {useRef, useState} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const DropInfoCard = ({label}) => {
  const dropAnim = useRef(new Animated.Value(0)).current;
  const [open, setOpen] = useState(false);

  const toggle = () => {
    Animated.spring(dropAnim, {
      toValue: open ? 0 : 1,
      useNativeDriver: true,
      friction: 6,
    }).start();

    setOpen(!open);
  };

  const translateY = dropAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 220], // drop distance
  });

  const scale = dropAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1.2],
  });

  const borderRadius = dropAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [30, 10],
  });

  return (
    <Pressable onPress={toggle}>
      <View style={styles.box}>
        <Animated.View
          style={[
            styles.info,
            {
              transform: [{translateY}, {scale}],
              borderRadius,
            },
          ]}>
          <Text style={styles.text}>Drop Info Card</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  box: {
    height: 300,
    width: 200,
    backgroundColor: '#0F172A',
    margin: 10,
    borderRadius: 16,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },

  info: {
    position: 'absolute',
    top: 0,
    left: 20,
    width: 150,
    backgroundColor: '#00E5FF',
    padding: 10,
    alignItems: 'center',

    shadowColor: '#00E5FF',
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },

  text: {
    color: '#0B1220',
    fontWeight: '700',
  },
});

export default DropInfoCard;