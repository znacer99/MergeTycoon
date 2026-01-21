import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { COLORS, RADIUS } from '../constants/Theme';
import { GRID_SIZE } from '../constants/Items';
import DraggableItem from './DraggableItem';

const { width } = Dimensions.get('window');
const GRID_PADDING = 32;
// Total overhead = 8 (container padding 4*2) + 48 (6 slots * 8 margin each)
const CELL_SIZE = (width - GRID_PADDING - 56) / GRID_SIZE;

const Grid = ({ grid, onMerge, onMove, onTap }) => {
    return (
        <View style={styles.container}>
            {Array(GRID_SIZE * GRID_SIZE).fill(null).map((_, index) => (
                <View key={`slot-${index}`} style={styles.slot} />
            ))}
            <View style={styles.itemsOverlay}>
                {grid.map((item, index) => (
                    item ? (
                        <DraggableItem
                            key={item.id}
                            item={item}
                            index={index}
                            cellSize={CELL_SIZE}
                            onMerge={onMerge}
                            onMove={onMove}
                            onTap={onTap}
                        />
                    ) : null
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: width - GRID_PADDING,
        aspectRatio: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        backgroundColor: COLORS.card,
        borderRadius: RADIUS.lg,
        padding: 4,
        position: 'relative',
    },
    slot: {
        width: CELL_SIZE,
        height: CELL_SIZE,
        backgroundColor: COLORS.background,
        borderRadius: RADIUS.md,
        margin: 4,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    itemsOverlay: {
        ...StyleSheet.absoluteFillObject,
        padding: 4,
    },
});

export default Grid;
export { CELL_SIZE };
