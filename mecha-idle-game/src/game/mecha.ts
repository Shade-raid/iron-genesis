import { Mecha, Upgrade } from '../types';

// Mecha logic for idle/incremental game
export function createMecha(id: string, name: string, baseProduction: number, unlockCondition?: string): Mecha {
    return {
        id,
        name,
        level: 1,
        baseProduction,
        upgrades: [],
        unlocked: id === 'mecha1', // First mecha unlocked by default
        unlockCondition,
    };
}

export function unlockMecha(mecha: Mecha) {
    mecha.unlocked = true;
}

export function getMechaProduction(mecha: Mecha): number {
    let multiplier = 1;
    for (const upg of mecha.upgrades) {
        if (upg.purchased) multiplier *= upg.multiplier;
    }
    return mecha.baseProduction * mecha.level * multiplier;
}

export function levelUpMecha(mecha: Mecha) {
    mecha.level += 1;
}

export function addUpgradeToMecha(mecha: Mecha, upgrade: Upgrade) {
    mecha.upgrades.push(upgrade);
}