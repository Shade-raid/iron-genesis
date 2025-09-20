// main.js - Compiled entry point for Mecha Idle Game
// This file is generated from TypeScript. If you use a bundler, ensure this is the output.

import { createMecha, levelUpMecha, unlockMecha, getMechaProduction } from './src/game/mecha';
import { createResource, addResource, spendResource, unlockResource } from './src/game/resources';
import { renderUI } from './src/ui/index';

// --- Game Setup ---
const mechas = [
  createMecha('mecha1', 'Alpha Mecha', 1),
  createMecha('mecha2', 'Beta Mecha', 2, 'Unlocks at 100 Energy'),
  createMecha('mecha3', 'Gamma Mecha', 5, 'Unlocks at 500 Parts'),
];

const resources = [
  createResource('energy', 'Energy', 0, true),
  createResource('parts', 'Parts', 0),
  createResource('credits', 'Credits', 0),
];

function getResourceById(id) {
  return resources.find(r => r.id === id);
}

// --- Game Loop ---
function gameTick() {
  // Each unlocked mecha produces its resource
  mechas.forEach(mecha => {
    if (mecha.unlocked) {
      // For demo, all mechas produce Energy
      addResource(getResourceById('energy'), getMechaProduction(mecha));
    }
  });

  // Unlock Beta Mecha at 100 Energy
  if (!mechas[1].unlocked && getResourceById('energy').amount >= 100) {
    unlockMecha(mechas[1]);
  }
  // Unlock Gamma Mecha at 500 Parts
  if (!mechas[2].unlocked && getResourceById('parts').amount >= 500) {
    unlockMecha(mechas[2]);
  }

  // Unlock Parts resource at 200 Energy
  if (!getResourceById('parts').unlocked && getResourceById('energy').amount >= 200) {
    unlockResource(getResourceById('parts'));
  }
  // Unlock Credits resource at 1000 Energy
  if (!getResourceById('credits').unlocked && getResourceById('energy').amount >= 1000) {
    unlockResource(getResourceById('credits'));
  }

  renderUI(mechas, resources);
}

// --- UI Event Handlers ---
window.addEventListener('levelUp', e => {
  // Level up the first unlocked mecha
  const mecha = mechas.find(m => m.unlocked);
  if (mecha) levelUpMecha(mecha);
  renderUI(mechas, resources);
});

// --- Start Game ---
renderUI(mechas, resources);
setInterval(gameTick, 1000);
