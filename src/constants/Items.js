export const ITEM_CATEGORIES = {
    RESTAURANT: 'Restaurant',
    FARM: 'Farm',
};

export const EVOLUTION_TIERS = {
    [ITEM_CATEGORIES.RESTAURANT]: [
        { tier: 1, name: 'Seedling', emoji: '🌱', coinsPerSec: 1, cost: 10 },
        { tier: 2, name: 'Sprout', emoji: '🌿', coinsPerSec: 3 },
        { tier: 3, name: 'Herb Pot', emoji: '🪴', coinsPerSec: 8 },
        { tier: 4, name: 'Fresh Veggies', emoji: '🥗', coinsPerSec: 20 },
        { tier: 5, name: 'Basic Stove', emoji: '🍳', coinsPerSec: 50 },
        { tier: 6, name: 'Chef Hat', emoji: '👨‍🍳', coinsPerSec: 120 },
        { tier: 7, name: 'Main Course', emoji: '🥘', coinsPerSec: 300 },
        { tier: 8, name: 'Food Truck', emoji: '🚚', coinsPerSec: 800 },
        { tier: 9, name: 'Restaurant', emoji: '🏠', coinsPerSec: 2000 },
        { tier: 10, name: 'Empire', emoji: '🏰', coinsPerSec: 5000 },
    ],
    [ITEM_CATEGORIES.FARM]: [
        { tier: 1, name: 'Egg', emoji: '🥚', coinsPerSec: 1, cost: 15 },
        { tier: 2, name: 'Chick', emoji: '🐥', coinsPerSec: 4 },
        { tier: 3, name: 'Chicken', emoji: '🐔', coinsPerSec: 10 },
        { tier: 4, name: 'Hay Bale', emoji: '🌾', coinsPerSec: 25 },
        { tier: 5, name: 'Tractor', emoji: '🚜', coinsPerSec: 60 },
        { tier: 6, name: 'Barn', emoji: '🛖', coinsPerSec: 150 },
        { tier: 7, name: 'Silo', emoji: '🏬', coinsPerSec: 400 },
        { tier: 8, name: 'Windmill', emoji: '🌬️', coinsPerSec: 1000 },
        { tier: 9, name: 'Planted Fields', emoji: '🚜', coinsPerSec: 2500 },
        { tier: 10, name: 'Mega Farm', emoji: '🚜', coinsPerSec: 6000 },
    ],
};

export const GRID_SIZE = 6;
export const MAX_ENERGY = 50;
export const ENERGY_REGEN_RATE = 60000; // 1 energy per minute
