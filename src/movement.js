import * as THREE from 'three';
import { state } from './state.js';
import { SETTINGS } from './settings.js';
import { updateCharacterAnimation } from './player.js';
import { isModalOpen } from './modal.js';
import { showToast, updateHud } from './hud.js';

const tmpForward = new THREE.Vector3();
const tmpRight = new THREE.Vector3();

/* ──────────────────────────────────────────────────────────────────────
   COLLISION
   AABB check against registered building colliders + world bounds.
   ────────────────────────────────────────────────────────────────────── */

export function checkCollision(x, z) {
  if (Math.abs(x) > SETTINGS.WORLD_BOUND || Math.abs(z) > SETTINGS.WORLD_BOUND) return true;
  for (const c of state.colliders) {
    if (x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ) return true;
  }
  return false;
}

/* ──────────────────────────────────────────────────────────────────────
   MOVEMENT
   Forward/right are relative to the camera yaw, so WASD steers in the
   direction the camera is pointing — classic third-person feel.
   ────────────────────────────────────────────────────────────────────── */

export function updateMovement(dt) {
  if (isModalOpen()) return;

  const player = state.player;
  const input = state.input;

  // Touch joystick → input
  if (state.isTouch && state.joyActive) {
    input.forward = -state.joyVec.y;
    input.right = state.joyVec.x;
  }

  const sprint = input.sprint || (state.isTouch && input.sprintTouch);
  let speed = sprint ? SETTINGS.SPRINT_SPEED : SETTINGS.WALK_SPEED;
  if (player.onBike) {
    speed = sprint
      ? SETTINGS.BIKE_SPEED * SETTINGS.BIKE_BOOST_MULT
      : SETTINGS.BIKE_SPEED;
  }

  // Camera-relative basis
  tmpForward.set(Math.sin(state.cameraYaw), 0, Math.cos(state.cameraYaw));
  tmpRight.set(Math.sin(state.cameraYaw + Math.PI / 2), 0, Math.cos(state.cameraYaw + Math.PI / 2));

  let moveX = (-tmpForward.x * input.forward) + (-tmpRight.x * input.right);
  let moveZ = (-tmpForward.z * input.forward) + (-tmpRight.z * input.right);

  const len = Math.hypot(moveX, moveZ);
  const moving = len > 0.01;

  if (moving) {
    moveX = (moveX / len) * speed;
    moveZ = (moveZ / len) * speed;

    // Per-axis movement so you can slide along walls
    const newX = player.pos.x + moveX * dt;
    if (!checkCollision(newX, player.pos.z)) player.pos.x = newX;
    const newZ = player.pos.z + moveZ * dt;
    if (!checkCollision(player.pos.x, newZ)) player.pos.z = newZ;

    // Rotate character to face movement direction
    const targetYaw = Math.atan2(-moveX, -moveZ);
    let diff = targetYaw - player.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    player.yaw += diff * SETTINGS.TURN_LERP;
  }

  // Sync transforms
  player.mesh.position.x = player.pos.x;
  player.mesh.position.z = player.pos.z;
  player.mesh.rotation.y = player.yaw + Math.PI;
  player.mesh.visible = !player.onBike;

  if (player.bike) {
    player.bike.position.x = player.pos.x;
    player.bike.position.z = player.pos.z;
    player.bike.position.y = player.onBike
      ? 0.5 + Math.sin(performance.now() * 0.005) * 0.05
      : 0.5;
    player.bike.rotation.y = player.yaw + Math.PI;
    player.bike.visible = player.onBike;
  }

  updateCharacterAnimation(dt, moving, speed);

  // HUD updates (velocity readout, compass, zone toast)
  updateHud(moving, speed);
  detectZone();
}

/* ──────────────────────────────────────────────────────────────────────
   CAMERA FOLLOW
   Third-person orbit. Camera position is derived from yaw/pitch/distance.
   ────────────────────────────────────────────────────────────────────── */

export function updateCamera() {
  const player = state.player;
  const dist = SETTINGS.CAMERA_DISTANCE;

  const camOffset = new THREE.Vector3(
    Math.sin(state.cameraYaw) * Math.cos(state.cameraPitch) * dist,
    -Math.sin(state.cameraPitch) * dist + SETTINGS.CAMERA_HEIGHT,
    Math.cos(state.cameraYaw) * Math.cos(state.cameraPitch) * dist
  );
  const target = new THREE.Vector3(player.pos.x, 1.5, player.pos.z);
  const desired = target.clone().add(camOffset);

  // Clamp to world bounds so we don't fly off into the void
  desired.x = Math.max(-SETTINGS.WORLD_BOUND - 5, Math.min(SETTINGS.WORLD_BOUND + 5, desired.x));
  desired.z = Math.max(-SETTINGS.WORLD_BOUND - 5, Math.min(SETTINGS.WORLD_BOUND + 5, desired.z));
  desired.y = Math.max(1.0, desired.y);

  state.camera.position.lerp(desired, SETTINGS.CAMERA_LERP);
  state.camera.lookAt(target.x, target.y + 0.5, target.z);
}

/* ──────────────────────────────────────────────────────────────────────
   ZONE DETECTION
   Shows a toast and updates the HUD label when you enter a new district.
   ────────────────────────────────────────────────────────────────────── */

let lastZone = '';
export function detectZone() {
  const x = state.player.pos.x, z = state.player.pos.z;
  let name = 'CENTRAL PLAZA', tag = '// SECTOR 00';
  if (x < -20 && z < -20)      { name = 'ABOUT DISTRICT';     tag = '// SECTOR 01'; }
  else if (x > 20 && z < -20)  { name = 'PROJECTS DISTRICT';  tag = '// SECTOR 02'; }
  else if (x < -20 && z > 20)  { name = 'EXPERIENCE ZONE';    tag = '// SECTOR 03'; }
  else if (x > 20 && z > 20)   { name = 'CONTACT GRID';       tag = '// SECTOR 04'; }

  if (name !== lastZone) {
    lastZone = name;
    document.getElementById('zone-name').textContent = name;
    document.getElementById('zone-tag').textContent = tag;
    showToast(`ENTERING ${name}`);
  }
}
