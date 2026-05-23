import * as THREE from 'three';
import { state } from './state.js';
import { SETTINGS } from './settings.js';

/* ──────────────────────────────────────────────────────────────────────
   CHARACTER MESH
   Simple low-poly humanoid with a cyan visor. Procedural — no model files.
   ────────────────────────────────────────────────────────────────────── */

export function buildCharacter() {
  const grp = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xb8ccea,
    emissive: 0x1188ff,
    emissiveIntensity: 0.12,
    metalness: 0.6,
    roughness: 0.35,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x7ef2ff,
    emissive: 0x7ef2ff,
    emissiveIntensity: 0.75,
    metalness: 0.35,
    roughness: 0.3,
  });
  const detailMat = new THREE.MeshStandardMaterial({
    color: 0x243854,
    emissive: 0x2d92ff,
    emissiveIntensity: 0.2,
    metalness: 0.55,
    roughness: 0.35,
  });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.05, 0.4), bodyMat);
  torso.position.y = 1.35;
  grp.add(torso);

  const chestPanel = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, 0.12), detailMat);
  chestPanel.position.set(0, 1.5, 0.18);
  grp.add(chestPanel);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.08), accentMat);
  stripe.position.set(0, 1.56, 0.25);
  grp.add(stripe);

  const shoulderL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.45), detailMat);
  shoulderL.position.set(-0.45, 1.5, 0);
  grp.add(shoulderL);
  const shoulderR = shoulderL.clone();
  shoulderR.position.x = 0.45;
  grp.add(shoulderR);

  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.18), detailMat);
  pack.position.set(0, 1.35, -0.25);
  grp.add(pack);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 10), detailMat);
  neck.position.y = 1.95;
  grp.add(neck);

  // Head
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xdfe8f4,
    emissive: 0x6eeaff,
    emissiveIntensity: 0.4,
    metalness: 0.35,
    roughness: 0.25,
  });
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.46, 0.5), headMat);
  head.position.y = 2.35;
  grp.add(head);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.08), accentMat);
  visor.position.set(0, 2.35, 0.28);
  grp.add(visor);

  const faceStrip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.05), detailMat);
  faceStrip.position.set(0, 2.28, 0.26);
  grp.add(faceStrip);

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 8), accentMat);
  antenna.position.set(0, 2.62, 0);
  grp.add(antenna);

  // Hips
  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.28, 0.36), bodyMat);
  hips.position.y = 0.86;
  grp.add(hips);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.22), detailMat);
  belt.position.y = 1.06;
  grp.add(belt);

  // Legs
  const legL = new THREE.Group();
  const upperLegL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.52, 0.2), bodyMat);
  upperLegL.position.y = -0.26;
  legL.add(upperLegL);
  const kneeL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), detailMat);
  kneeL.position.y = -0.56;
  legL.add(kneeL);
  const lowerLegL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, 0.18), bodyMat);
  lowerLegL.position.y = -0.96;
  legL.add(lowerLegL);
  const footL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.3), detailMat);
  footL.position.set(0, -1.19, 0.08);
  legL.add(footL);
  legL.position.set(-0.16, 0.95, 0);
  grp.add(legL);

  const legR = legL.clone();
  legR.position.x = 0.16;
  grp.add(legR);

  // Arms
  const armL = new THREE.Group();
  const upperArmL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.4, 0.16), bodyMat);
  upperArmL.position.y = -0.2;
  armL.add(upperArmL);
  const elbowL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), detailMat);
  elbowL.position.y = -0.42;
  armL.add(elbowL);
  const lowerArmL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.14), bodyMat);
  lowerArmL.position.y = -0.76;
  armL.add(lowerArmL);
  const handL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), detailMat);
  handL.position.set(0, -0.96, 0.02);
  armL.add(handL);
  armL.position.set(-0.45, 1.8, 0);
  grp.add(armL);

  const armR = armL.clone();
  armR.position.x = 0.45;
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
