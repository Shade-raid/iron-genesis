import { Mecha, GameResource } from '../types';
import { renderMecha, renderResource } from './components';
import { Achievement } from '../game/achievements';

// Render the UI with all mechas, resources, and achievements
export function renderUI(mechas: Mecha[], resources: GameResource[], achievements?: Achievement[]) {
    const appContainer = document.getElementById('app');
    if (appContainer) {
        appContainer.innerHTML = `
            <h1>Iron Genesis</h1>
            <div id="mecha-status">
                ${mechas.filter(m => m.unlocked).map(renderMecha).join('')}
            </div>
            <div id="resources">
                ${resources.filter(r => r.unlocked).map(renderResource).join('')}
            </div>
            <div id="achievements">
                <h2>Achievements</h2>
                <ul>
                    ${achievements ? achievements.map(a => `<li style="color:${a.unlocked ? '#ffb300' : '#888'}">${a.name} - ${a.description} ${a.unlocked ? '✔️' : ''}</li>`).join('') : ''}
                </ul>
            </div>
        `;
        const levelUpBtn = document.getElementById('level-up-btn');
        if (levelUpBtn) {
            levelUpBtn.onclick = () => {
                const event = new CustomEvent('levelUp');
                window.dispatchEvent(event);
            };
        }
    }
}