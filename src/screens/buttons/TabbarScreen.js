import { ScrollView, StyleSheet } from "react-native"
import AnimatedTabBar from "../../components/tabbar/AnimatedTabBar"
import DemoCard from "../../components/common/DemoCard"
import FloatingBubbleTabBar from "../../components/tabbar/FloatingBubbleTabBar"
import SlidingPillTabBar from "../../components/tabbar/SlidingPillTabBar"
import CurvedAnimatedTabBar from "../../components/tabbar/CurvedAnimatedTabBar"
import LiquidTabBar from "../../components/tabbar/LiquidTabBar"
import NeonGlowGamingTab from "../../components/tabbar/NeonGlowGamingTab"
import DockStyleTabBar from "../../components/tabbar/DockStyleTabBar"
import ExpandableTabBar from "../../components/tabbar/ExpandableTabBar"
import MorphingLiquidTab from "../../components/tabbar/MorphingLiquidTab"
import ElasticJellyTab from "../../components/tabbar/ElasticJellyTab"
import WaveTransitionTabBar from "../../components/tabbar/WaveTransitionTabBar"

const TabbarScreen = () => {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 16 }}>
            <DemoCard title="Animated Tab Bar">
                <AnimatedTabBar />
            </DemoCard>
            <DemoCard title="Floating Bubble Tab Bar">
                <FloatingBubbleTabBar />
            </DemoCard>
            <DemoCard title="Sliding Pill Tab Bar">
                <SlidingPillTabBar />
            </DemoCard>
            <DemoCard title="Curved Animated Tab Bar">
                <CurvedAnimatedTabBar />
            </DemoCard>
            <DemoCard title="Liquid Tab Bar">
                <LiquidTabBar />
            </DemoCard>
            <DemoCard title="Neon Glow Gaming Tab">
                <NeonGlowGamingTab />
            </DemoCard>
            <DemoCard title="Dock Style Tab Bar">
                <DockStyleTabBar />
            </DemoCard>
            <DemoCard title="Expandable Tab Bar">
                <ExpandableTabBar />
            </DemoCard>
            <DemoCard title="Morphing Liquid Tab">
                <MorphingLiquidTab />
            </DemoCard>
            <DemoCard title="Elastic Jelly Tab">
                <ElasticJellyTab />
            </DemoCard>
            <DemoCard title="Wave Transition Tab Bar">
                <WaveTransitionTabBar />
            </DemoCard>
            
        </ScrollView>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
});

export default TabbarScreen;