import * as THREE from 'three';
import { state } from './state.js';
import { SETTINGS } from './settings.js';

/* ──────────────────────────────────────────────────────────────────────
   CHARACTER MESH — Premium AI Android
   Slim titanium-steel humanoid. Elegant, intelligent, precise.
   Steel palette: titanium silver / gunmetal / ice-blue glow.
   ────────────────────────────────────────────────────────────────────── */

export function buildCharacter() {
  const grp = new THREE.Group();

  // ── Steel Palette ──
  const titaniumMat  = new THREE.MeshStandardMaterial({ color: 0xbfc5cc, metalness: 0.70, roughness: 0.22 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x7a8188, metalness: 0.75, roughness: 0.28 });
  const gunmetalMat  = new THREE.MeshStandardMaterial({ color: 0x4f5964, metalness: 0.80, roughness: 0.30 });
  const chromeMat    = new THREE.MeshStandardMaterial({ color: 0xe6e9ed, metalness: 0.92, roughness: 0.08 });
  const glowBlueMat  = new THREE.MeshStandardMaterial({ color: 0x79c7ff, emissive: 0x79c7ff, emissiveIntensity: 1.2, metalness: 0, roughness: 0.1 });
  const coreWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, emissive: 0xd4eeff, emissiveIntensity: 1.5, metalness: 0, roughness: 0.1 });
  const eyeMat       = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x79c7ff, emissiveIntensity: 1.8, metalness: 0, roughness: 0.1 });
  const sensorMat    = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, emissive: 0xaadeff, emissiveIntensity: 2.2, metalness: 0, roughness: 0.05 });
  const glassMat     = new THREE.MeshStandardMaterial({ color: 0x79c7ff, emissive: 0x79c7ff, emissiveIntensity: 0.4, transparent: true, opacity: 0.55, metalness: 0, roughness: 0 });
  // Lighter silver for back panels — brighter than titaniumMat, subtle glow
  const backPlateMat = new THREE.MeshStandardMaterial({ color: 0xcfd6de, emissive: 0x79c7ff, emissiveIntensity: 0.35, metalness: 0.65, roughness: 0.18 });

  // ── HEAD (wider + deeper) ──
  const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), titaniumMat);
  helmet.position.y = 2.32;
  grp.add(helmet);

  // Jaw / chin plate
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.13, 0.44), darkSteelMat);
  jaw.position.set(0, 2.10, 0.02);
  grp.add(jaw);

  // Forehead strip panel (face front at z=0.23 → strip at z=0.25)
  const foreStrip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.04), gunmetalMat);
  foreStrip.position.set(0, 2.53, 0.25);
  grp.add(foreStrip);

  // Forehead scanning sensor
  const sensor = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), sensorMat);
  sensor.position.set(0, 2.53, 0.276);
  grp.add(sensor);
  const sensorLight = new THREE.PointLight(0xaadeff, 0.7, 1.5);
  sensorLight.position.set(0, 2.53, 0.5);
  grp.add(sensorLight);

  // Eyes — thin angled LED strips  /====\  /====/
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.020, 0.040), eyeMat);
  eyeL.rotation.z = 0.20;
  eyeL.position.set(-0.10, 2.33, 0.25);
  grp.add(eyeL);

  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.020, 0.040), eyeMat);
  eyeR.rotation.z = -0.20;
  eyeR.position.set(0.10, 2.33, 0.25);
  grp.add(eyeR);

  const eyeLight = new THREE.PointLight(0x9dd8ff, 0.9, 2.0);
  eyeLight.position.set(0, 2.33, 0.5);
  grp.add(eyeLight);

  // Nose ridge
  const noseRidge = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.06, 0.04), darkSteelMat);
  noseRidge.position.set(0, 2.22, 0.25);
  grp.add(noseRidge);

  // Voice synthesizer slit + waveform bars
  const mouthSlit = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.018, 0.035), gunmetalMat);
  mouthSlit.position.set(0, 2.10, 0.24);
  grp.add(mouthSlit);
  const waveBars = [];
  for (let i = -2; i <= 2; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.008), glowBlueMat);
    bar.position.set(i * 0.030, 2.10, 0.250);
    grp.add(bar);
    waveBars.push(bar);
  }

  // Temple side panels + vertical accent lines
  for (const sx of [-1, 1]) {
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.040, 0.28, 0.38), darkSteelMat);
    temple.position.set(sx * 0.25, 2.30, 0.04);
    grp.add(temple);
    const templeAccent = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.20, 0.040), glowBlueMat);
    templeAccent.position.set(sx * 0.269, 2.30, 0.17);
    grp.add(templeAccent);
  }

  // Helmet crown ridge — chrome highlight
  const crownRidge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.40), chromeMat);
  crownRidge.position.set(0, 2.57, 0);
  grp.add(crownRidge);

  // ── NECK — stacked mechanical rings ──
  [[1.94, 0.070, 0.072], [1.87, 0.074, 0.076], [1.80, 0.078, 0.080]].forEach(([y, rTop, rBot]) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, 0.052, 12), darkSteelMat);
    ring.position.y = y;
    grp.add(ring);
  });
  const neckGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.22, 8), glowBlueMat);
  neckGlow.position.y = 1.87;
  grp.add(neckGlow);

  // ── TORSO — tapered for slim waist ──
  // upper chest: 0.58w × 0.36d → front face z=+0.18, back face z=-0.18
  const upperChest = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.34, 0.36), titaniumMat);
  upperChest.position.y = 1.55;
  grp.add(upperChest);

  const lowerTorso = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.26, 0.33), darkSteelMat);
  lowerTorso.position.y = 1.25;
  grp.add(lowerTorso);

  const waist = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.28), gunmetalMat);
  waist.position.y = 1.06;
  grp.add(waist);

  // Chest center glass strip
  const glassStrip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.30, 0.032), glassMat);
  glassStrip.position.set(0, 1.55, 0.188);
  grp.add(glassStrip);

  // Chest side panel plates + edge glow
  for (const sx of [-1, 1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.24, 0.028), gunmetalMat);
    panel.position.set(sx * 0.195, 1.60, 0.180);
    grp.add(panel);
    const panelEdge = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.20, 0.012), glowBlueMat);
    panelEdge.position.set(sx * (0.195 + 0.088), 1.60, 0.180);
    grp.add(panelEdge);
  }

  // ── AI POWER CORE ──
  const reactorHousing = new THREE.Mesh(new THREE.TorusGeometry(0.110, 0.022, 8, 24), darkSteelMat);
  reactorHousing.position.set(0, 1.58, 0.190);
  grp.add(reactorHousing);

  const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.013, 6, 20), glowBlueMat);
  reactorRing.position.set(0, 1.58, 0.193);
  grp.add(reactorRing);

  const reactorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.022, 16), coreWhiteMat);
  reactorCore.rotation.x = Math.PI / 2;
  reactorCore.position.set(0, 1.58, 0.197);
  grp.add(reactorCore);

  const reactorLight = new THREE.PointLight(0xaadeff, 1.5, 4.5);
  reactorLight.position.set(0, 1.58, 0.46);
  grp.add(reactorLight);

  // ── BACK PANELS — lighter silver + ice-blue glow ──
  // Upper back wing panels (L/R)
  for (const sx of [-1, 1]) {
    const backWing = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.26, 0.028), backPlateMat);
    backWing.position.set(sx * 0.15, 1.56, -0.196);
    grp.add(backWing);
  }
  // Spine column covering upper + lower torso
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.52, 0.028), backPlateMat);
  spine.position.set(0, 1.38, -0.193);
  grp.add(spine);
  // Spine glow strip (narrow, brighter)
  const spineGlowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.44, 0.014), glowBlueMat);
  spineGlowStrip.position.set(0, 1.38, -0.202);
  grp.add(spineGlowStrip);
  // Back ambient PointLight — soft ice-blue halo
  const backLight = new THREE.PointLight(0x9dd8ff, 0.7, 3.8);
  backLight.position.set(0, 1.50, -0.65);
  grp.add(backLight);

  // ── SHOULDERS — layered titanium plates ──
  for (const sx of [-1, 1]) {
    const shoulderMain = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.15, 0.36), titaniumMat);
    shoulderMain.position.set(sx * 0.39, 1.72, 0);
    grp.add(shoulderMain);
    const shoulderTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.038, 0.32), chromeMat);
    shoulderTop.position.set(sx * 0.39, 1.804, 0);
    grp.add(shoulderTop);
    const shoulderGlow = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.015, 0.26), glowBlueMat);
    shoulderGlow.position.set(sx * 0.39, 1.63, 0.01);
    grp.add(shoulderGlow);
  }

  // ── HIPS ──
  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.14, 0.30), darkSteelMat);
  hips.position.y = 0.95;
  grp.add(hips);
  const hipGlow = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.020, 0.32), glowBlueMat);
  hipGlow.position.y = 1.02;
  grp.add(hipGlow);

  // ── LEGS ──
  const legL = new THREE.Group();

  const upperLegL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.18), titaniumMat);
  upperLegL.position.y = -0.16;
  legL.add(upperLegL);

  const kneeRingL = new THREE.Mesh(new THREE.CylinderGeometry(0.090, 0.090, 0.068, 12), darkSteelMat);
  kneeRingL.position.y = -0.36;
  legL.add(kneeRingL);
  const kneeFacetL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.022, 10), glowBlueMat);
  kneeFacetL.rotation.x = Math.PI / 2;
  kneeFacetL.position.set(0, -0.36, 0.105);
  legL.add(kneeFacetL);

  const lowerLegL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.16), darkSteelMat);
  lowerLegL.position.y = -0.56;
  legL.add(lowerLegL);
  const legStripL = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.16, 0.162), glowBlueMat);
  legStripL.position.set(0, -0.56, 0.081);
  legL.add(legStripL);

  const footL = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.07, 0.33), gunmetalMat);
  footL.position.set(0, -0.77, 0.04);
  legL.add(footL);
  const footAccentL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.045), glowBlueMat);
  footAccentL.position.set(0, -0.74, 0.21);
  legL.add(footAccentL);

  legL.position.set(-0.175, 1.04, 0);
  grp.add(legL);

  const legR = legL.clone();
  legR.position.x = 0.175;
  grp.add(legR);

  // ── ARMS ──
  const armL = new THREE.Group();

  const shoulderBallL = new THREE.Mesh(new THREE.SphereGeometry(0.092, 10, 8), darkSteelMat);
  shoulderBallL.position.y = -0.04;
  armL.add(shoulderBallL);

  const upperArmL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.24, 0.15), titaniumMat);
  upperArmL.position.y = -0.22;
  armL.add(upperArmL);

  // Elbow joint — outer ring + inner glow ring
  const elbowL = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 6, 14), darkSteelMat);
  elbowL.position.y = -0.40;
  armL.add(elbowL);
  const elbowGlowL = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.010, 6, 12), glowBlueMat);
  elbowGlowL.position.y = -0.40;
  armL.add(elbowGlowL);

  // Forearm with LED strip
  const forearmL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.14), darkSteelMat);
  forearmL.position.y = -0.59;
  armL.add(forearmL);
  const forearmLedL = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.14, 0.144), glowBlueMat);
  forearmLedL.position.set(0, -0.59, 0.072);
  armL.add(forearmLedL);

  // Wrist precision ring
  const wristL = new THREE.Mesh(new THREE.CylinderGeometry(0.063, 0.070, 0.052, 10), gunmetalMat);
  wristL.position.y = -0.75;
  armL.add(wristL);

  // Hand + palm glow core
  const handL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.11), titaniumMat);
  handL.position.set(0, -0.84, 0);
  armL.add(handL);
  const palmGlowL = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), coreWhiteMat);
  palmGlowL.position.set(0, -0.900, 0);
  armL.add(palmGlowL);

  armL.position.set(-0.42, 1.74, 0);
  grp.add(armL);

  const armR = armL.clone();
  armR.position.x = 0.42;
  grp.add(armR);

  // Ambient fill — cool steel-blue
  const fillLight = new THREE.PointLight(0x6ab8e8, 0.35, 7);
  fillLight.position.set(0, 1.5, 0.6);
  grp.add(fillLight);

  // ── PULSING ANIMATIONS ──
  state.tickers.push((dt, t) => {
    const pulse     = Math.sin(t * 2.2);
    const fastPulse = Math.sin(t * 3.4);
    const slowPulse = Math.sin(t * 1.6);

    // Reactor: breathe + ring rotation
    reactorLight.intensity         = 1.4 + pulse * 0.5;
    coreWhiteMat.emissiveIntensity = 1.4 + pulse * 0.4;
    reactorRing.rotation.z        += dt * 0.8;

    // Ice-blue glow breathing
    glowBlueMat.emissiveIntensity = 0.9 + slowPulse * 0.3;

    // Eye breathing
    eyeMat.emissiveIntensity = 1.6 + slowPulse * 0.55;
    eyeLight.intensity       = 0.8 + slowPulse * 0.3;

    // Forehead sensor fast pulse
    sensorMat.emissiveIntensity = 1.8 + fastPulse * 0.9;
    sensorLight.intensity       = 0.6 + fastPulse * 0.35;

    // Back panel glow pulse — slightly offset phase from front
    backPlateMat.emissiveIntensity = 0.28 + Math.sin(t * 2.0 + 1.2) * 0.18;
    backLight.intensity            = 0.65 + Math.sin(t * 2.0 + 1.2) * 0.28;

    // Voice waveform idle animation
    waveBars.forEach((bar, i) => {
      bar.scale.y = 0.7 + Math.sin(t * 5.0 + i * 1.3) * 0.5;
    });
  });

  grp.userData = { legL, legR, armL, armR, head: helmet };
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
