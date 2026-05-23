import { state } from './state.js';

/* Returns the nearest interactable within its radius, or null. */
export function getNearestInteractive() {
  const player = state.player;
  let nearest = null;
  let bestDist = Infinity;

  for (const it of state.interactables) {
    const dx = it.pos.x - player.pos.x;
    const dz = it.pos.z - player.pos.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < it.radius * it.radius && d2 < bestDist) {
      bestDist = d2;
      nearest = it;
    }
  }
  return nearest;
}

const promptEl = () => document.getElementById('prompt');
const promptText = () => document.getElementById('prompt-text');

export function updateInteractionPrompt() {
  const it = getNearestInteractive();
  if (it) {
    promptEl().classList.add('show');
    promptText().textContent = it.label;
  } else {
    promptEl().classList.remove('show');
  }
  return it;
}
