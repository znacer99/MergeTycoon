import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/Theme';
import { Coins, Zap, Trophy } from 'lucide-react-native';

const Header = ({ coins, energy, level, xp }) => {
    const xpToNext = level * 100;
    const xpProgress = (xp / xpToNext) * 100;

    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <View style={styles.stat}>
                    <Coins color={COLORS.gold} size={20} />
                    <Text style={styles.statText}>{Math.floor(coins).toLocaleString()}</Text>
                </View>
                <View style={styles.stat}>
                    <Zap color={COLORS.energy} size={20} />
                    <Text style={styles.statText}>{energy}</Text>
                </View>
            </View>

            <View style={styles.levelRow}>
                <View style={styles.levelBadge}>
                    <Trophy color={COLORS.primary} size={16} />
                    <Text style={styles.levelText}>Lvl {level}</Text>
                </View>
                <View style={styles.xpBarContainer}>
                    <View style={[styles.xpBarFill, { width: `${xpProgress}%` }]} />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: SPACING.md,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.full,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    statText: {
        color: COLORS.text,
        fontWeight: 'bold',
        marginLeft: SPACING.sm,
        fontSize: 18,
    },
    levelRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    levelBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.md,
        marginRight: SPACING.sm,
    },
    levelText: {
        color: COLORS.primary,
        fontWeight: 'bold',
        fontSize: 12,
        marginLeft: 4,
    },
    xpBarContainer: {
        flex: 1,
        height: 8,
        backgroundColor: COLORS.card,
        borderRadius: RADIUS.full,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    xpBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
    },
});

export default Header;
