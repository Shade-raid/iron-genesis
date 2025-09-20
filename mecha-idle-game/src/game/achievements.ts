// src/game/achievements.ts
import { Mecha, GameResource } from '../types';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
}

export function getDefaultAchievements(): Achievement[] {
  return [
    { id: 'achv1', name: 'First Energy', description: 'Reach 10 Energy.', unlocked: false },
    { id: 'achv2', name: 'Mecha Collector', description: 'Unlock Beta Mecha.', unlocked: false },
    { id: 'achv3', name: 'Parts Unlocked', description: 'Unlock Parts resource.', unlocked: false },
    { id: 'achv4', name: 'Upgrade Buyer', description: 'Buy your first upgrade.', unlocked: false },
  ];
}

export function checkAchievements(achievements: Achievement[], mechas: Mecha[], resources: GameResource[]): void {
  const energy = resources.find(r => r.id === 'energy');
  if (energy && energy.amount >= 10) achievements.find(a => a.id === 'achv1')!.unlocked = true;
  if (mechas[1].unlocked) achievements.find(a => a.id === 'achv2')!.unlocked = true;
  if (resources.find(r => r.id === 'parts')?.unlocked) achievements.find(a => a.id === 'achv3')!.unlocked = true;
  if (mechas[0].upgrades.some(u => u.purchased)) achievements.find(a => a.id === 'achv4')!.unlocked = true;
}
