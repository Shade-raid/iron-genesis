import { Mecha, GameResource, Upgrade } from '../types';
import { getMechaProduction } from '../game/mecha';

export function renderMecha(mecha: Mecha): string {
  return `
    <h2>${mecha.name}</h2>
    <p>Level: ${mecha.level}</p>
    <p>Production: ${getMechaProduction(mecha)} / sec</p>
    <ul>
      ${mecha.upgrades.map(upg => `<li>${upg.name} (${upg.purchased ? 'Owned' : 'Available'})
        ${!upg.purchased ? `<button class="buy-upgrade-btn" data-upgrade-id="${upg.id}">Buy (${upg.cost})</button>` : ''}
        <span style="font-size:0.9em; color:#aaa;"> - ${upg.description}</span>
      </li>`).join('')}
    </ul>
    <button id="level-up-btn">Level Up</button>
  `;
}

export function renderResource(resource: GameResource): string {
  return `
    <h3>${resource.name}</h3>
    <p>Amount: ${resource.amount.toFixed(2)}</p>
  `;
}