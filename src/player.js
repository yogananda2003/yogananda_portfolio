import * as THREE from 'three';
import { state } from './state.js';
import { SETTINGS } from './settings.js';

/* ──────────────────────────────────────────────────────────────────────
   CHARACTER MESH
   Simple low-poly humanoid with a cyan visor. Procedural — no model files.
   ────────────────────────────────────────────────────────────────────── */

export function buildCharacter() {
  const grp = new THREE.Group();

  // Materials — bright enough to read clearly under scene lighting
  const plateMat  = new THREE.MeshStandardMaterial({ color: 0x3a7bd5, metalness: 0.45, roughness: 0.45 }); // vivid blue armor
  const frameMat  = new THREE.MeshStandardMaterial({ color: 0x2e3248, metalness: 0.5,  roughness: 0.5  }); // dark navy frame
  const jointMat  = new THREE.MeshStandardMaterial({ color: 0xa8bfd0, metalness: 0.65, roughness: 0.3  }); // bright silver joints
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x00aaaa, metalness: 0.4,  roughness: 0.5  }); // vivid teal accents
  const visorMat  = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const glowMat   = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.75 });

  // ── HEAD — flat box (frame color) ──
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.40), frameMat);
  head.position.y = 2.3;
  grp.add(head);

  // Visor — wide cyan sensor strip
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.05), visorMat);
  visor.position.set(0, 2.33, 0.22);
  grp.add(visor);

  // Ear studs (teal accent)
  for (const sx of [-1, 1]) {
    const stud = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.06), accentMat);
    stud.position.set(sx * 0.25, 2.3, 0.0);
    grp.add(stud);
  }

  // Antenna (joint pole + cyan tip)
  const antPole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.22, 6), jointMat);
  antPole.position.set(0.1, 2.54, 0);
  grp.add(antPole);
  const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 4), visorMat);
  antTip.position.set(0.1, 2.67, 0);
  grp.add(antTip);

  // ── NECK (silver joint) ──
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.2, 8), jointMat);
  neck.position.y = 2.0;
  grp.add(neck);

  // ── TORSO (blue armor plate) ──
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.68, 0.34), plateMat);
  torso.position.y = 1.46;
  grp.add(torso);

  // Chest glow reactor panel
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.05), glowMat);
  chest.position.set(0, 1.54, 0.2);
  grp.add(chest);

  // Shoulder pads (teal accent)
  for (const sx of [-1, 1]) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.15, 0.30), accentMat);
    pad.position.set(sx * 0.36, 1.72, 0);
    grp.add(pad);
  }

  // ── HIPS (dark frame) ──
  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.30), frameMat);
  hips.position.y = 1.0;
  grp.add(hips);

  // ── LEGS — box segments, pivot at hip socket ──
  const legL = new THREE.Group();

  const upperLegL = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.3, 0.17), plateMat);
  upperLegL.position.y = -0.17;
  legL.add(upperLegL);

  const kneeL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.16), jointMat);
  kneeL.position.y = -0.37;
  legL.add(kneeL);

  const lowerLegL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.14), frameMat);
  lowerLegL.position.y = -0.58;
  legL.add(lowerLegL);

  const footL = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.09, 0.32), frameMat);
  footL.position.set(0, -0.80, 0.05);
  legL.add(footL);

  legL.position.set(-0.17, 1.06, 0);
  grp.add(legL);

  const legR = legL.clone();
  legR.position.x = 0.17;
  grp.add(legR);

  // ── ARMS — box segments, pivot at shoulder socket ──
  const armL = new THREE.Group();

  const shoulderL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.18), jointMat);
  shoulderL.position.y = -0.05;
  armL.add(shoulderL);

  const upperArmL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.14), plateMat);
  upperArmL.position.y = -0.24;
  armL.add(upperArmL);

  const elbowL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 0.13), jointMat);
  elbowL.position.y = -0.42;
  armL.add(elbowL);

  const lowerArmL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.12), accentMat);
  lowerArmL.position.y = -0.62;
  armL.add(lowerArmL);

  const handL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.10), frameMat);
  handL.position.set(0, -0.81, 0);
  armL.add(handL);

  armL.position.set(-0.40, 1.74, 0);
  grp.add(armL);

  const armR = armL.clone();
  armR.position.x = 0.40;
  grp.add(armR);

  grp.userData = { legL, legR, armL, armR, head };
  state.scene.add(grp);
  state.player.mesh = grp;
}

/* ──────────────────────────────────────────────────────────────────────
   WALK / IDLE ANIMATION
   ────────────────────────────────────────────────────────────────────── */

export function updateCharacterAnimation(dt, moving, speed) {
  const player = state.player;
  if (!player.mesh) return;
  const { legL, legR, armL, armR, head } = player.mesh.userData;

  if (player.onBike) {
    legL.rotation.x = -0.6;
    legR.rotation.x = -0.6;
    armL.rotation.x = -0.4;
    armR.rotation.x = -0.4;
    head.rotation.y = 0;
    return;
  }

  if (moving) {
    player.walkTime += dt * (speed / SETTINGS.WALK_SPEED) * 5.5;
    const a = Math.sin(player.walkTime) * 0.8;
    legL.rotation.x = a;
    legR.rotation.x = -a;
    armL.rotation.x = -a * 0.75;
    armR.rotation.x = a * 0.75;
    head.rotation.y = Math.sin(player.walkTime) * 0.08;
    player.mesh.position.y = 0.03 + Math.abs(Math.sin(player.walkTime * 2)) * 0.03;
  } else {
    player.walkTime *= 0.88;
    legL.rotation.x *= 0.86;
    legR.rotation.x *= 0.86;
    armL.rotation.x *= 0.82;
    armR.rotation.x *= 0.82;
    head.rotation.y *= 0.85;
    player.mesh.position.y *= 0.92;
  }
}

/* ──────────────────────────────────────────────────────────────────────
   HOVER BIKE
   Built lazily on first mount.
   ────────────────────────────────────────────────────────────────────── */

export function buildBike() {
  const grp = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x4d5fe2,
    emissive: 0x7ee8ff,
    emissiveIntensity: 0.35,
    metalness: 0.7,
    roughness: 0.25,
  });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x7ef2ff });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x7ef2ff, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.2 });

  // Hull
  const hull = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.4, 2.4), bodyMat);
  hull.position.y = 0.6;
  grp.add(hull);

  // Nose cone
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.0, 8), bodyMat);
  nose.position.set(0, 0.55, 1.6);
  nose.rotation.x = Math.PI / 2;
  grp.add(nose);

  // Glowing underside
  const under = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 2.0), glowMat);
  under.position.set(0, 0.4, 0);
  grp.add(under);

  // Side fins
  for (const s of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.8), glowMat);
    fin.position.set(s * 0.5, 0.55, -0.5);
    grp.add(fin);
  }

  // Cockpit accent
  const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.8), accentMat);
  cockpit.position.set(0, 0.9, 0.3);
  grp.add(cockpit);

  // Handlebars
  const bars = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.06), bodyMat);
  bars.position.set(0, 0.9, 0.6);
  grp.add(bars);

  state.scene.add(grp);
  return grp;
}

export function toggleBike(showToastFn) {
  const player = state.player;
  if (player.onBike) {
    player.onBike = false;
    showToastFn?.('DISMOUNTED');
  } else {
    if (!player.bike) player.bike = buildBike();
    player.onBike = true;
    showToastFn?.('BIKE MOUNTED · HOLD SHIFT TO BOOST');
  }
}
