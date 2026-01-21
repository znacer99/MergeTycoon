import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/Theme';
import { EVOLUTION_TIERS, ITEM_CATEGORIES } from '../constants/Items';
import { ShoppingCart } from 'lucide-react-native';

const Shop = ({ coins, onPurchase }) => {
    const purchaseableItems = [
        { ...EVOLUTION_TIERS[ITEM_CATEGORIES.RESTAURANT][0], category: ITEM_CATEGORIES.RESTAURANT },
        // Later add more as they unlock
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <ShoppingCart color={COLORS.text} size={20} />
                <Text style={styles.title}>Shop</Text>
            </View>
            <View style={styles.list}>
                {purchaseableItems.map((item, idx) => (
                    <TouchableOpacity
                        key={idx}
                        style={[styles.item, coins < item.cost && styles.itemDisabled]}
                        onPress={() => onPurchase(item.tier, item.category, item.cost)}
                        disabled={coins < item.cost}
                    >
                        <Text style={styles.emoji}>{item.emoji}</Text>
                        <View>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.cost}>{item.cost} Coins</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: SPACING.md,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    title: {
        color: COLORS.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: SPACING.sm,
    },
    list: {
        flexDirection: 'row',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.primary,
        marginRight: SPACING.md,
    },
    itemDisabled: {
        opacity: 0.5,
        borderColor: COLORS.border,
    },
    emoji: {
        fontSize: 24,
        marginRight: SPACING.md,
    },
    name: {
        color: COLORS.text,
        fontWeight: '600',
    },
    cost: {
        color: COLORS.gold,
        fontSize: 12,
    },
});

export default Shop;
