import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View, Animated, PanResponder } from 'react-native';
import { COLORS, RADIUS } from '../constants/Theme';
import { EVOLUTION_TIERS, GRID_SIZE } from '../constants/Items';

const DraggableItem = ({ item, index, cellSize, onMerge, onMove, onTap }) => {
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;
    const initialX = col * (cellSize + 8);
    const initialY = row * (cellSize + 8);

    // Using built-in Animated API (Zero-Bridge)
    // We use useNativeDriver: false for position/zIndex to avoid native crashes
    const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
    const scale = useRef(new Animated.Value(1)).current;
    const [isDragging, setIsDragging] = useState(false);

    const tierData = useMemo(() =>
        EVOLUTION_TIERS[item.category][item.tier - 1]
        , [item.tier, item.category]);

    // Built-in PanResponder logic
    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                setIsDragging(true);
                pan.setOffset({
                    x: pan.x._value,
                    y: pan.y._value
                });
                pan.setValue({ x: 0, y: 0 });

                Animated.spring(scale, {
                    toValue: 1.15,
                    useNativeDriver: false,
                    friction: 7,
                }).start();
            },
            onPanResponderMove: Animated.event(
                [null, { dx: pan.x, dy: pan.y }],
                { useNativeDriver: false } // Position requires false for legacy bridge stability
            ),
            onPanResponderRelease: (e, gestureState) => {
                pan.flattenOffset();

                // Determine if it was a tap or a drag based on distance moved
                const distance = Math.sqrt(gestureState.dx ** 2 + gestureState.dy ** 2);

                if (distance < 10) {
                    // It's a tap - wrap in timeout to decouple from responder lifecycle
                    setTimeout(() => onTap(index), 0);
                } else {
                    // It's a drag
                    const finalX = initialX + pan.x._value + cellSize / 2;
                    const finalY = initialY + pan.y._value + cellSize / 2;

                    const targetCol = Math.floor(finalX / (cellSize + 8));
                    const targetRow = Math.floor(finalY / (cellSize + 8));
                    const targetIndex = targetRow * GRID_SIZE + targetCol;

                    if (
                        targetCol >= 0 && targetCol < GRID_SIZE &&
                        targetRow >= 0 && targetRow < GRID_SIZE
                    ) {
                        // Decouple state updates from the responder release to prevent crashes during unmount
                        setTimeout(() => {
                            onMerge(index, targetIndex);
                            onMove(index, targetIndex);
                        }, 0);
                    }
                }

                Animated.parallel([
                    Animated.spring(pan, {
                        toValue: { x: 0, y: 0 },
                        useNativeDriver: false, // Match the move driver
                    }),
                    Animated.spring(scale, {
                        toValue: 1,
                        useNativeDriver: false,
                    })
                ]).start(() => {
                    setIsDragging(false);
                });
            },
            onPanResponderTerminate: () => {
                pan.flattenOffset();
                Animated.parallel([
                    Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }),
                    Animated.spring(scale, { toValue: 1, useNativeDriver: false })
                ]).start(() => setIsDragging(false));
            }
        })
    ).current;

    if (!tierData) return null;

    return (
        <Animated.View
            {...panResponder.panHandlers}
            style={[
                styles.item,
                {
                    width: cellSize,
                    height: cellSize,
                    transform: [
                        { translateX: initialX },
                        { translateY: initialY },
                        { translateX: pan.x },
                        { translateY: pan.y },
                        { scale: scale }
                    ],
                    // Use standard state for zIndex to avoid native driver issues
                    zIndex: isDragging ? 100 : 1
                }
            ]}
        >
            <Text style={styles.emoji}>{tierData.emoji}</Text>
            <Text style={styles.tierLabel}>{item.tier}</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    item: {
        position: 'absolute',
        backgroundColor: COLORS.card,
        borderRadius: RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    emoji: {
        fontSize: 24,
    },
    tierLabel: {
        position: 'absolute',
        bottom: 2,
        right: 4,
        color: COLORS.textMuted,
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default DraggableItem;
