import { Mecha, GameResource } from '../types';
import { getMechaProduction } from './mecha';
import { addResource } from './resources';

// Simple game state
export interface GameState {
    mecha: Mecha;
    resource: GameResource;
}

// Tick function: called every second
export function tick(state: GameState) {
    const production = getMechaProduction(state.mecha);
    addResource(state.resource, production);
}

