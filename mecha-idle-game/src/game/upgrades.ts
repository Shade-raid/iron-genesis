import { Upgrade, Mecha, GameResource } from '../types';
import { spendResource } from './resources';

// Create a new upgrade
export function createUpgrade(id: string, name: string, description: string, cost: number, multiplier: number): Upgrade {
    return {
        id,
        name,
        description,
        cost,
        multiplier,
        purchased: false,
    };
}

// Purchase and apply upgrade to mecha
export function purchaseUpgrade(mecha: Mecha, upgrade: Upgrade, resource: GameResource): boolean {
    if (!upgrade.purchased && spendResource(resource, upgrade.cost)) {
        upgrade.purchased = true;
        mecha.upgrades.push(upgrade);
        return true;
    }
    return false;
}