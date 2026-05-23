import * as THREE from 'three';

/* Shared scene state. Imported by any module that needs to read or
   contribute to the world (colliders for collision, tickers for
   per-frame updates, interactables for E-prompts). */

export const state = {
  // Three.js refs (set by main.js)
  scene: null,
  camera: null,
  renderer: null,
  clock: null,

  // Player
  player: {
    pos: new THREE.Vector3(0, 0, 0),
    vel: new THREE.Vector3(),
    yaw: 0,
    mesh: null,
    walkTime: 0,
    onBike: false,
    bike: null,
  },

  // Camera control
  cameraYaw: 0,
  cameraPitch: -0.18,

  // World content
  colliders: [],       // {minX, maxX, minZ, maxZ} — building bounding boxes
  interactables: [],   // {pos, radius, label, kind, data}
  tickers: [],         // (dt, t) => void  — called every frame

  // Input
  input: {
    forward: 0, right: 0,
    sprint: false,
    sprintTouch: false,
  },
  keys: {},

  // Touch
  joyVec: { x: 0, y: 0 },
  joyActive: false,
  isTouch: ('ontouchstart' in window) || navigator.maxTouchPoints > 0,
};
