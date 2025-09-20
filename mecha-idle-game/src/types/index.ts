// Types for Mecha Idle Game

export interface Resource {
    name: string;
    amount: number;
    perSecond: number;
}

export interface GameResource extends Resource {
    id: string;
    unlocked: boolean;
}

export interface Mecha {
    id: string;
    name: string;
    level: number;
    baseProduction: number;
    upgrades: Upgrade[];
    unlocked: boolean;
    unlockCondition?: string;
}

export interface Upgrade {
    id: string;
    name: string;
    description: string;
    cost: number;
    multiplier: number;
    purchased: boolean;
}