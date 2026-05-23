import { state } from './state.js';
import { SETTINGS } from './settings.js';
import { toggleBike } from './player.js';
import { getNearestInteractive } from './interaction.js';
import { openModal, isModalOpen, closeModal } from './modal.js';
import { showToast } from './hud.js';

/* ──────────────────────────────────────────────────────────────────────
   KEYBOARD
   ────────────────────────────────────────────────────────────────────── */

export function setupKeyboard() {
  document.addEventListener('keydown', (e) => {
    state.keys[e.code] = true;

    if (e.code === 'Escape') {
      if (isModalOpen()) closeModal();
    }

    if (e.code === 'KeyE' && !isModalOpen()) {
      const it = getNearestInteractive();
      if (it) openModal(it.kind, it.data);
    }

    if (e.code === 'KeyF' && !isModalOpen()) {
      toggleBike(showToast);
    }
  });

  document.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
  });
}

export function readKeyboardInput() {
  const k = state.keys;
  let f = 0, r = 0;
  if (k['KeyW'] || k['ArrowUp']) f += 1;
  if (k['KeyS'] || k['ArrowDown']) f -= 1;
  if (k['KeyD'] || k['ArrowRight']) r += 1;
  if (k['KeyA'] || k['ArrowLeft']) r -= 1;
  state.input.forward = f;
  state.input.right = r;
  state.input.sprint = !!(k['ShiftLeft'] || k['ShiftRight']);
}

/* ──────────────────────────────────────────────────────────────────────
   MOUSE / POINTER LOCK
   ────────────────────────────────────────────────────────────────────── */

export function setupMouse() {
  document.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement === state.renderer.domElement) {
      state.cameraYaw -= e.movementX * SETTINGS.MOUSE_SENSITIVITY_X;
      state.cameraPitch -= e.movementY * SETTINGS.MOUSE_SENSITIVITY_Y;
      state.cameraPitch = Math.max(SETTINGS.PITCH_MIN, Math.min(SETTINGS.PITCH_MAX, state.cameraPitch));
    }
  });

  document.addEventListener('mousedown', (e) => {
    if (isModalOpen()) return;
    if (e.target === state.renderer.domElement) lockPointer();
  });
}

export function lockPointer() {
  if (isModalOpen()) return;
  if (document.pointerLockElement !== state.renderer.domElement) {
    state.renderer.domElement.requestPointerLock();
  }
}

/* ──────────────────────────────────────────────────────────────────────
   TOUCH (mobile)
   ────────────────────────────────────────────────────────────────────── */

export function setupTouch() {
  const joyZone = document.getElementById('joystick-zone');
  const joyKnob = document.getElementById('joystick-knob');
  const lookZone = document.getElementById('look-zone');

  let joyId = null, joyStart = null;

  joyZone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const t = e.changedTouches[0];
    joyId = t.identifier;
    const r = joyZone.getBoundingClientRect();
    joyStart = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    state.joyActive = true;
  });

  joyZone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier !== joyId) continue;
      let dx = t.clientX - joyStart.x;
      let dy = t.clientY - joyStart.y;
      const max = 50;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx = dx / len * max; dy = dy / len * max; }
      joyKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      state.joyVec.x = dx / max;
      state.joyVec.y = dy / max;
    }
  });

  function endJoy(e) {
    for (const t of e.changedTouches) {
      if (t.identifier === joyId) {
        joyId = null;
        state.joyActive = false;
        state.joyVec.x = 0; state.joyVec.y = 0;
        joyKnob.style.transform = 'translate(-50%, -50%)';
      }
    }
  }
  joyZone.addEventListener('touchend', endJoy);
  joyZone.addEventListener('touchcancel', endJoy);

  // Look zone (drag to rotate camera)
  let lookId = null, lookLast = null;
  lookZone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const t = e.changedTouches[0];
    lookId = t.identifier;
    lookLast = { x: t.clientX, y: t.clientY };
  });
  lookZone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier !== lookId) continue;
      const dx = t.clientX - lookLast.x;
      const dy = t.clientY - lookLast.y;
      state.cameraYaw -= dx * SETTINGS.TOUCH_SENSITIVITY;
      state.cameraPitch -= dy * SETTINGS.TOUCH_SENSITIVITY;
      state.cameraPitch = Math.max(SETTINGS.PITCH_MIN, Math.min(SETTINGS.PITCH_MAX, state.cameraPitch));
      lookLast = { x: t.clientX, y: t.clientY };
    }
  });
  function endLook(e) {
    for (const t of e.changedTouches) {
      if (t.identifier === lookId) lookId = null;
    }
  }
  lookZone.addEventListener('touchend', endLook);
  lookZone.addEventListener('touchcancel', endLook);

  // Touch buttons
  document.getElementById('btn-interact').addEventListener('touchstart', (e) => {
    e.preventDefault();
    const it = getNearestInteractive();
    if (it && !isModalOpen()) openModal(it.kind, it.data);
  });

  let sprintHeld = false;
  const sprintBtn = document.getElementById('btn-sprint');
  sprintBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    sprintHeld = !sprintHeld;
    sprintBtn.style.background = sprintHeld ? '#ff2a8a' : '';
    state.input.sprintTouch = sprintHeld;
  });

  document.getElementById('btn-mount').addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!isModalOpen()) toggleBike(showToast);
  });
}
