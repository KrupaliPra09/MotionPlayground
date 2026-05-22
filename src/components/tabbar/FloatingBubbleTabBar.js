import React, { useRef, useState } from 'react';
import {
    View,
    TouchableOpacity,
    Image,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const TABS = [
    {
        id: 0,
        icon: require('../../assets/icons/home.png'),
    },
    {
        id: 1,
        icon: require('../../assets/icons/search.png'),
    },
    {
        id: 2,
        icon: require('../../assets/icons/heart.png'),
    },
    {
        id: 3,
        icon: require('../../assets/icons/profile.png'),
    },
];

const TAB_WIDTH = width / TABS.length;

const FloatingBubbleTabBar = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const bubbleAnim = useRef(new Animated.Value(0)).current;

    const scaleAnims = useRef(
        TABS.map(() => new Animated.Value(1)),
    ).current;

    const handlePress = index => {
        setActiveIndex(index);

        Animated.parallel([
            Animated.spring(bubbleAnim, {
                toValue: index * TAB_WIDTH + TAB_WIDTH / 2 - 35,
                useNativeDriver: true,
            }),

            Animated.sequence([
                Animated.spring(scaleAnims[index], {
                    toValue: 1.25,
                    useNativeDriver: true,
                }),

                Animated.spring(scaleAnims[index], {
                    toValue: 1,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
    };

    return (
        <View style={styles.wrapper}>
            {/* Floating Bubble */}
            <Animated.View
                style={[
                    styles.bubble,
                    {
                        transform: [
                            {
                                translateX: bubbleAnim,
                            },
                        ],
                    },
                ]}
            />

            {/* Tabs */}
            {TABS.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                    <TouchableOpacity
                        key={item.id}
                        activeOpacity={0.8}
                        style={styles.tabButton}
                        onPress={() => handlePress(index)}>

                        <Animated.View
                            style={{
                                transform: [
                                    {
                                        scale: scaleAnims[index],
                                    },
                                ],
                            }}>

                            <Image
                                source={item.icon}
                                style={[
                                    styles.icon,
                                    {
                                        tintColor: isActive
                                            ? '#FFFFFF'
                                            : '#94A3B8',
                                    },
                                ]}
                            />
                        </Animated.View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default FloatingBubbleTabBar;

const styles = StyleSheet.create({
    wrapper: {
        marginTop: 20,
        alignSelf: 'center',

        width: width - 25,
        height: 75,

        backgroundColor: '#0F172A',

        borderRadius: 28,

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',

        shadowColor: '#00F5FF',
        shadowOpacity: 0.25,
        shadowRadius: 18,
        elevation: 10,

        overflow: 'hidden',
    },

    bubble: {
        position: 'absolute',
        top: 2,
        left: 0,

        width: 70,
        height: 75,

        backgroundColor: '#2563EB',

        borderRadius: 28,

        shadowColor: '#3B82F6',
        shadowOpacity: 0.6,
        shadowRadius: 15,
        elevation: 12,
    },

    tabButton: {
        width: TAB_WIDTH,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },

    icon: {
        width: 28,
        height: 28,
    },
});