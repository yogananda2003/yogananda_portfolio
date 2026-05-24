import * as THREE from 'three';
import { state } from './state.js';
import { SETTINGS } from './settings.js';
import { makeSkyGradientTexture } from './builders.js';
import {
  buildGround, buildStreetlights, buildStreetFurniture, buildRainPuddles, buildAirDrones,
  buildAboutDistrict, buildProjectsDistrict, buildExperienceDistrict, buildSocialDistrict,
  buildCentralPlaza, buildParticles, buildSkyStars, buildSun, buildRoadCoins, buildDirectionSigns,
} from './world.js';
import { buildCharacter } from './player.js';
import { setupKeyboard, readKeyboardInput, setupMouse, setupTouch, lockPointer } from './controls.js';
import { updateMovement, updateCamera } from './movement.js';
import { updateInteractionPrompt } from './interaction.js';
import { setupModalListeners } from './modal.js';
import { showToast } from './hud.js';
import { startAudio } from './audio.js';

/* ──────────────────────────────────────────────────────────────────────
   SCENE SETUP
   ────────────────────────────────────────────────────────────────────── */

function initScene() {
  state.scene = new THREE.Scene();
  state.scene.background = new THREE.Color(0x7ab8ff);
  state.scene.fog = new THREE.Fog(0x09131f, SETTINGS.FOG_NEAR, SETTINGS.FOG_FAR);

  state.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 500);

  state.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  state.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  state.renderer.setSize(window.innerWidth, window.innerHeight);
  state.renderer.outputColorSpace = THREE.SRGBColorSpace;
  state.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  state.renderer.toneMappingExposure = 1.05;
  state.renderer.physicallyCorrectLights = true;
  document.body.appendChild(state.renderer.domElement);

  const skyTexture = makeSkyGradientTexture();
  state.scene.background = skyTexture;

  // Daylight lighting
  state.scene.add(new THREE.HemisphereLight(0xc8dcff, 0x8ca3c1, 0.85));
  const sun = new THREE.DirectionalLight(0xfff1d3, 0.9);
  sun.position.set(45, 80, -35);
  sun.castShadow = false;
  state.scene.add(sun);

  // Mood lights per district
  const districtLights = [
    [-50, -50, 0x00f0ff],
    [ 50, -50, 0xb537f2],
    [-50,  50, 0xffae00],
    [ 50,  50, 0xff2a8a],
  ];
  districtLights.forEach(([x, z, c]) => {
    const l = new THREE.PointLight(c, 0.9, 90, 1.6);
    l.position.set(x, 18, z);
    state.scene.add(l);
  });

  const centerLight = new THREE.PointLight(0xddeeff, 0.6, 50);
  centerLight.position.set(0, 10, 0);
  state.scene.add(centerLight);

  state.clock = new THREE.Clock();
}

/* ──────────────────────────────────────────────────────────────────────
   MAIN LOOP
   ────────────────────────────────────────────────────────────────────── */

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(state.clock.getDelta(), 0.1);
  const t = state.clock.elapsedTime;

  readKeyboardInput();
  updateMovement(dt);
  updateCamera();
  updateInteractionPrompt();

  // Per-frame animations registered by world objects (rotating rings,
  // pulsing beacons, drifting particles, etc.)
  for (const fn of state.tickers) fn(dt, t);

  state.renderer.render(state.scene, state.camera);
}

/* ──────────────────────────────────────────────────────────────────────
   BOOT
   ────────────────────────────────────────────────────────────────────── */

function boot() {
  initScene();

  buildGround();
  buildStreetlights();
  buildStreetFurniture();
  buildRainPuddles();
  buildAboutDistrict();
  buildProjectsDistrict();
  buildExperienceDistrict();
  buildSocialDistrict();
  buildCentralPlaza();
  buildSkyStars();
  buildSun();
  buildParticles();
  buildAirDrones();
  buildDirectionSigns();
  buildRoadCoins();
  buildCharacter();

  // Spawn at central plaza, facing north
  state.player.pos.set(0, 0, 10);
  state.player.yaw = 0;
  state.cameraYaw = 0;

  // Wire up input
  setupKeyboard();
  setupMouse();
  setupModalListeners();

  if (state.isTouch) {
    document.getElementById('touch-controls').classList.add('active');
    document.getElementById('crosshair').style.display = 'none';
    document.querySelector('.hud-corner.bl').style.display = 'none';
    setupTouch();
  }

  window.addEventListener('resize', () => {
    state.camera.aspect = window.innerWidth / window.innerHeight;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.getElementById('loading').style.display = 'none';
  animate();
}

/* Title screen → game */
document.getElementById('enter-btn').addEventListener('click', () => {
  document.getElementById('title-screen').style.display = 'none';
  document.getElementById('hud').classList.add('active');
  startAudio();
  if (!state.isTouch) {
    setTimeout(() => lockPointer(), 50);
  }
  showToast('WALK TO ANY DISTRICT · PRESS E NEAR PILLARS');
});

boot();
