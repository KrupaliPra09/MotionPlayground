import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import DemoCard from '../../components/common/DemoCard';

import PulseButton from '../../components/buttons/PulseButton';
import ScaleButton from '../../components/buttons/ScaleButton';
import RotateButton from '../../components/buttons/RotateButton';
import ShakeButton from '../../components/buttons/ShakeButton';
import BounceButton from '../../components/buttons/BounceButton';
import FlipButton from '../../components/buttons/FlipButton';
import GlowButton from '../../components/buttons/GlowButton';
import RippleButton from '../../components/buttons/RippleButton';
import HoverButton from '../../components/buttons/HoverButton';
import WetPaintButton from '../../components/buttons/WetPaintButton';
import MarqueeButton from '../../components/buttons/MarqueeButton';
import BubbleButton from '../../components/buttons/BubbleButton';
import GlitchButton from '../../components/buttons/GlitchButton';
import LiquidFillButton from '../../components/buttons/LiquidFillButton';
import Rotate3DButton from '../../components/buttons/Rotate3DButton';

const ButtonsScreen = () => {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 16 }}>
            <DemoCard title="Pulse Animation">
                <PulseButton />
            </DemoCard>

            <DemoCard title="Scale Animation">
                <ScaleButton />
            </DemoCard>

            <DemoCard title="Rotate Animation">
                <RotateButton />
            </DemoCard>

            <DemoCard title="Shake Animation">
                <ShakeButton />
            </DemoCard>

            <DemoCard title="Bounce Animation">
                <BounceButton />
            </DemoCard>

            <DemoCard title="Flip Animation">
                <FlipButton />
            </DemoCard>

            <DemoCard title="Glow Animation">
                <GlowButton />
            </DemoCard>

            <DemoCard title="Ripple Animation">
                <RippleButton />
            </DemoCard>

            <DemoCard title="Hover Animation">
                <HoverButton />
            </DemoCard>

            <DemoCard title="Wet Paint Animation">
                <WetPaintButton />
            </DemoCard>

            <DemoCard title="Marquee Animation">
                <MarqueeButton />
            </DemoCard>

            <DemoCard title="Bubble Animation">
                <BubbleButton />
            </DemoCard>

            <DemoCard title="Glitch Button">
                <GlitchButton />
            </DemoCard>

            <DemoCard title="Liquid Fill Button">
                <LiquidFillButton />
            </DemoCard>

            <DemoCard title="Rotate 3D Button">
                <Rotate3DButton />
            </DemoCard>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
});

export default ButtonsScreen;