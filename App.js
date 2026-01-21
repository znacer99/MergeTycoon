import React from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useGameState } from './src/hooks/useGameState';
import { COLORS } from './src/constants/Theme';
import Header from './src/components/Header';
import Grid from './src/components/Grid';
import Shop from './src/components/Shop';
import { ExpoStatusBar } from 'expo-status-bar';

export default function App() {
    const gameState = useGameState();

    return (
        <GestureHandlerRootView style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="light-content" />
                <View style={styles.content}>
                    <Header
                        coins={gameState.coins}
                        energy={gameState.energy}
                        level={gameState.level}
                        xp={gameState.xp}
                    />
                    <View style={styles.gridContainer}>
                        <Grid
                            grid={gameState.grid}
                            onMerge={gameState.mergeItems}
                            onMove={gameState.moveItem}
                            onTap={gameState.tapItem}
                        />
                    </View>
                    <Shop
                        coins={gameState.coins}
                        onPurchase={(tier, cat, cost) => {
                            if (gameState.coins >= cost) {
                                if (gameState.placeItem(tier, cat)) {
                                    gameState.setCoins(c => c - cost);
                                    return true;
                                }
                            }
                            return false;
                        }}
                    />
                </View>
            </SafeAreaView>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 16,
        justifyContent: 'space-between',
    },
    gridContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
