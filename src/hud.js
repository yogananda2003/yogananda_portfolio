import { state } from './state.js';

const $ = (id) => document.getElementById(id);

/* Per-frame HUD updates: velocity readout, compass strip orientation. */
export function updateHud(moving, speed) {
  $('speed-num').textContent = moving ? Math.round(speed) : '0';

  const strip = $('compass-strip');
  if (strip) {
    // Shift the gradient so the cyan/pink/gold ticks slide as you turn
    const pct = ((state.cameraYaw / (Math.PI * 2)) * 200 % 200);
    strip.style.backgroundPositionX = pct + '%';
  }
}

/* Toast notifications — slide in from the top */
export function showToast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.remove('hide');
  t.classList.add('show');
  clearTimeout(t._hideTimeout);
  t._hideTimeout = setTimeout(() => {
    t.classList.remove('show');
    t.classList.add('hide');
  }, 2400);
}
