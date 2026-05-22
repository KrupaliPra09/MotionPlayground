import { ScrollView, StyleSheet } from "react-native";
import FloatingCard from "../../components/cards/FloatingCard";
import DemoCard from "../../components/common/DemoCard";
import SwipeCard from "../../components/cards/SwipeCard";
import TiltShineCard from "../../components/cards/TiltShineCard";
import DragCard from "../../components/cards/DragCard";
import ScaleCard from "../../components/cards/ScaleCard";
import ZoomCard from "../../components/cards/ZoomCard";
import ExpandCard from "../../components/cards/ExpandCard";
import SpreadCard from "../../components/cards/SpreadCards";
import FlipCard from "../../components/cards/FlipCard";
import StackCard from "../../components/cards/StackCards";
import DropInfoCard from "../../components/cards/DropInfoCard";
import WalletGlowCard from "../../components/cards/WalletGlowCard";

const CardScreen = () => {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 16 }}>
            <DemoCard title="Floating Card">
                <FloatingCard />
            </DemoCard>
            <DemoCard title="Swipeable Card">
                <SwipeCard />
            </DemoCard>
            <DemoCard title="Tilt Shine Card">
                <TiltShineCard />
            </DemoCard>
            <DemoCard title="Drag Card">
                <DragCard />
            </DemoCard>
            <DemoCard title="Scale Card">
                <ScaleCard />
            </DemoCard>
            <DemoCard title="Zoom Card">
                <ZoomCard />
            </DemoCard>
            <DemoCard title="Expand Card">
                <ExpandCard />
            </DemoCard>
            <DemoCard title="Spread Card">
                <SpreadCard />
            </DemoCard>
            <DemoCard title="Flip Card">
                <FlipCard />
            </DemoCard>
            <DemoCard title="Stack Card">
                <StackCard />
            </DemoCard>
            <DemoCard title="Drop Info Card">
                <DropInfoCard />
            </DemoCard>
            <DemoCard title="Wallet Glow Card">
                <WalletGlowCard />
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

export default CardScreen;