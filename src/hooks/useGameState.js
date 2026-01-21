import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GRID_SIZE, MAX_ENERGY, ENERGY_REGEN_RATE, EVOLUTION_TIERS, ITEM_CATEGORIES } from '../constants/Items';

const STORAGE_KEY = '@merge_tycoon_state';

const INITIAL_GRID = Array(GRID_SIZE * GRID_SIZE).fill(null);

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

INITIAL_GRID[0] = { id: generateId(), tier: 1, category: ITEM_CATEGORIES.RESTAURANT };

export const useGameState = () => {
    const [grid, setGrid] = useState(INITIAL_GRID);
    const [coins, setCoins] = useState(100);
    const [energy, setEnergy] = useState(MAX_ENERGY);
    const [xp, setXp] = useState(0);
    const [level, setLevel] = useState(1);
    const [lastRefill, setLastRefill] = useState(Date.now());

    // Load state
    useEffect(() => {
        const loadState = async () => {
            try {
                const savedState = await AsyncStorage.getItem(STORAGE_KEY);
                if (savedState) {
                    const parsed = JSON.parse(savedState);
                    setGrid(parsed.grid || Array(GRID_SIZE * GRID_SIZE).fill(null));
                    setCoins(parsed.coins ?? 100);
                    setEnergy(parsed.energy ?? MAX_ENERGY);
                    setXp(parsed.xp ?? 0);
                    setLevel(parsed.level ?? 1);
                    setLastRefill(parsed.lastRefill ?? Date.now());
                }
            } catch (e) {
                console.error('Failed to load state', e);
            }
        };
        loadState();
    }, []);

    // Save state
    useEffect(() => {
        const saveState = async () => {
            try {
                const state = { grid, coins, energy, xp, level, lastRefill };
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch (e) {
                console.error('Failed to save state', e);
            }
        };
        saveState();
    }, [grid, coins, energy, xp, level, lastRefill]);

    // Passive income & Energy regen
    useEffect(() => {
        const interval = setInterval(() => {
            // Passive coins
            let passiveIncome = 0;
            grid.forEach((item) => {
                if (item) {
                    const tierData = EVOLUTION_TIERS[item.category][item.tier - 1];
                    passiveIncome += tierData.coinsPerSec;
                }
            });
            if (passiveIncome > 0) {
                setCoins((c) => c + passiveIncome);
            }

            // Energy regen
            const now = Date.now();
            const diff = now - lastRefill;
            if (diff >= ENERGY_REGEN_RATE && energy < MAX_ENERGY) {
                const regenAmount = Math.floor(diff / ENERGY_REGEN_RATE);
                setEnergy((e) => Math.min(MAX_ENERGY, e + regenAmount));
                setLastRefill(now - (diff % ENERGY_REGEN_RATE));
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [grid, energy, lastRefill]);

    const placeItem = useCallback((tier, category) => {
        const emptyIndex = grid.findIndex((cell) => cell === null);
        if (emptyIndex !== -1) {
            const newGrid = [...grid];
            newGrid[emptyIndex] = { id: generateId(), tier, category };
            setGrid(newGrid);
            return true;
        }
        return false;
    }, [grid]);

    const mergeItems = useCallback((sourceIndex, targetIndex) => {
        const newGrid = [...grid];
        const source = newGrid[sourceIndex];
        const target = newGrid[targetIndex];

        if (
            source && target &&
            sourceIndex !== targetIndex &&
            source.tier === target.tier &&
            source.category === target.category &&
            source.tier < 10
        ) {
            newGrid[targetIndex] = { ...target, tier: target.tier + 1, id: generateId() };
            newGrid[sourceIndex] = null;
            setGrid(newGrid);

            // XP Gain
            const xpGain = source.tier * 5;
            const newXp = xp + xpGain;
            setXp(newXp);

            // Level Up Logic
            const xpToLevel = level * 100;
            if (newXp >= xpToLevel) {
                setXp(newXp - xpToLevel);
                setLevel(l => l + 1);
            }
            return true;
        }
        return false;
    }, [grid, xp, level]);

    const tapItem = useCallback((index) => {
        const item = grid[index];
        if (item) {
            const tierData = EVOLUTION_TIERS[item.category][item.tier - 1];
            setCoins((c) => c + tierData.tier); // Tap gives a small bonus
            return true;
        }
        return false;
    }, [grid]);

    const moveItem = useCallback((sourceIndex, targetIndex) => {
        const newGrid = [...grid];
        const source = newGrid[sourceIndex];
        const target = newGrid[targetIndex];

        if (target === null) {
            newGrid[targetIndex] = source;
            newGrid[sourceIndex] = null;
            setGrid(newGrid);
            return true;
        }
        return false;
    }, [grid]);

    return {
        grid,
        coins,
        energy,
        xp,
        level,
        setCoins,
        setEnergy,
        placeItem,
        mergeItems,
        moveItem,
        tapItem,
    };
};
