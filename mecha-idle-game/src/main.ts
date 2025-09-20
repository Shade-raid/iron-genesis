import { getDefaultAchievements, checkAchievements, Achievement } from './game/achievements';
function saveAchievements(achievements: Achievement[]) {
    localStorage.setItem('mechaIdleAchievements', JSON.stringify(achievements));
}

function loadAchievements(): Achievement[] {
    const ach = JSON.parse(localStorage.getItem('mechaIdleAchievements') || 'null');
    return ach || getDefaultAchievements();
}
let achievements = loadAchievements();
// This is the entry point of the game. It initializes the game engine and sets up the main game loop.

import { createMecha, levelUpMecha, unlockMecha, getMechaProduction } from './game/mecha';
import { createResource, addResource, unlockResource } from './game/resources';
import { createUpgrade, purchaseUpgrade } from './game/upgrades';
import { renderUI } from './ui/index';
import { Mecha, GameResource, Upgrade } from './types';

function getDefaultMechas() {
    const mechas = [
        createMecha('mecha1', 'Alpha Mecha', 1),
        createMecha('mecha2', 'Beta Mecha', 2, 'Unlocks at 100 Energy'),
        createMecha('mecha3', 'Gamma Mecha', 5, 'Unlocks at 500 Parts'),
    ];
    const upgrades = [
        createUpgrade('upg1', 'Overclock', 'Doubles production', 50, 2),
        createUpgrade('upg2', 'Reactor Boost', 'Triples production', 200, 3),
    ];
    mechas[0].upgrades = upgrades.map(u => ({ ...u }));
    return mechas;
}

function getDefaultResources() {
    return [
        createResource('energy', 'Energy', 0, true),
        createResource('parts', 'Parts', 0),
        createResource('credits', 'Credits', 0),
    ];
}



function saveGame(mechas: Mecha[], resources: GameResource[]) {
    localStorage.setItem('mechaIdleMechas', JSON.stringify(mechas));
    localStorage.setItem('mechaIdleResources', JSON.stringify(resources));
}

function loadGame(): { mechas: Mecha[]; resources: GameResource[] } {
    const mechas = JSON.parse(localStorage.getItem('mechaIdleMechas') || 'null');
    const resources = JSON.parse(localStorage.getItem('mechaIdleResources') || 'null');
    return {
        mechas: mechas || getDefaultMechas(),
        resources: resources || getDefaultResources(),
    };
}

function resetGame() {
    localStorage.removeItem('mechaIdleMechas');
    localStorage.removeItem('mechaIdleResources');
    window.location.reload();
}

let { mechas, resources } = loadGame();

// (Removed duplicate resources declaration; resources are loaded from save or default)

function getResourceById(id: string): GameResource {
    return resources.find((r: GameResource) => r.id === id)!;
}

function gameTick() {
    // Each unlocked mecha produces its resource (for demo, all produce Energy)
    mechas.forEach((mecha: Mecha) => {
        if (mecha.unlocked) {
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

    // Check and save achievements
    checkAchievements(achievements, mechas, resources);
    saveAchievements(achievements);

    renderUI(mechas, resources, achievements);
}

window.addEventListener('levelUp', () => {
    // Level up the first unlocked mecha
    const mecha = mechas.find((m: Mecha) => m.unlocked);
    if (mecha) levelUpMecha(mecha);
    renderUI(mechas, resources);
});

// Start game
function setupUpgradeButtons() {
    document.querySelectorAll('.buy-upgrade-btn').forEach(btn => {
            btn.addEventListener('click', (e: Event) => {
                const upgradeId = (e.target as HTMLElement).getAttribute('data-upgrade-id');
                const mecha = mechas.find((m: Mecha) => m.unlocked);
                if (!mecha) return;
                const upgrade = mecha.upgrades.find((u: Upgrade) => u.id === upgradeId);
                if (!upgrade) return;
                // For demo, always use energy as currency
                const resource = resources.find((r: GameResource) => r.id === 'energy');
                if (resource && purchaseUpgrade(mecha, upgrade, resource)) {
                    renderUI(mechas, resources);
                    setupUpgradeButtons();
                }
            });
    });
}

function renderAndSetupUI() {
    renderUI(mechas, resources, achievements);
    setupUpgradeButtons();
    // Add Reset Game button
    let resetBtn = document.getElementById('reset-game-btn');
    if (!resetBtn) {
        resetBtn = document.createElement('button');
        resetBtn.id = 'reset-game-btn';
        resetBtn.textContent = 'Reset Game';
        resetBtn.style.marginTop = '16px';
        resetBtn.onclick = resetGame;
        document.getElementById('app')?.appendChild(resetBtn);
    }
}

renderAndSetupUI();
setInterval(() => {
    gameTick();
    setupUpgradeButtons();
    saveGame(mechas, resources);
}, 1000);