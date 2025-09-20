import { GameResource } from '../types';

// Create a new resource type
export function createResource(id: string, name: string, basePerSecond: number, unlocked = false): GameResource {
  return {
    id,
    name,
    amount: 0,
    perSecond: basePerSecond,
    unlocked,
  };
}

export function addResource(resource: GameResource, amount: number) {
  resource.amount += amount;
}

export function spendResource(resource: GameResource, amount: number): boolean {
  if (resource.amount >= amount) {
    resource.amount -= amount;
    return true;
  }
  return false;
}

export function unlockResource(resource: GameResource) {
  resource.unlocked = true;
}