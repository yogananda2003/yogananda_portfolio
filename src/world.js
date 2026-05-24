import * as THREE from 'three';
import { state } from './state.js';
import { CONTENT } from '../content.js';
import {
  makeBuilding, placeBuilding, makeFloatingPanel, placeRoadCoin,
  makeRoadTexture, makeTree, makeGrassPatch, makeBush,
  makeVendingKiosk, makePuddle, makeGreenMat,
} from './builders.js';

/* ──────────────────────────────────────────────────────────────────────
   GROUND, ROADS, STREETLIGHTS
   ────────────────────────────────────────────────────────────────────── */

export function buildGround() {
  const ground = makeGreenMat(400, 400);
  ground.position.y = 0;
  state.scene.add(ground);

  // Cross-pattern roads
  const roadTex = makeRoadTexture();
  roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping;
  const roadW = 12;

  // North-South road
  const nsTex = roadTex.clone();
  nsTex.image = roadTex.image;
  nsTex.repeat.set(1, 30);
  nsTex.needsUpdate = true;
  const nsMat = new THREE.MeshStandardMaterial({
    map: nsTex, emissive: 0x002244, emissiveIntensity: 0.3,
    metalness: 0.3, roughness: 0.8,
  });
  const nsRoad = new THREE.Mesh(new THREE.PlaneGeometry(roadW, 220), nsMat);
  nsRoad.rotation.x = -Math.PI / 2;
  nsRoad.position.y = 0.01;
  state.scene.add(nsRoad);

  // East-West road
  const ewTex = roadTex.clone();
  ewTex.image = roadTex.image;
  ewTex.repeat.set(1, 30);
  ewTex.rotation = Math.PI / 2;
  ewTex.center.set(0.5, 0.5);
  ewTex.needsUpdate = true;
  const ewMat = new THREE.MeshStandardMaterial({
    map: ewTex, emissive: 0x002244, emissiveIntensity: 0.3,
    metalness: 0.3, roughness: 0.8,
  });
  const ewRoad = new THREE.Mesh(new THREE.PlaneGeometry(220, roadW), ewMat);
  ewRoad.rotation.x = -Math.PI / 2;
  ewRoad.position.y = 0.01;
  state.scene.add(ewRoad);

  // Glowing road edges
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const edges = [
    [roadW / 2 + 0.1, 0, 0, 0.15, 0.05, 220],
    [-roadW / 2 - 0.1, 0, 0, 0.15, 0.05, 220],
    [0, 0, roadW / 2 + 0.1, 220, 0.05, 0.15],
    [0, 0, -roadW / 2 - 0.1, 220, 0.05, 0.15],
  ];
  edges.forEach(([x, y, z, w, h, d]) => {
    const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), edgeMat);
    e.position.set(x, 0.05, z);
    state.scene.add(e);
  });

  // Center crosswalks with subtle neon glow.
  const crosswalkMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.18 });
  for (let i = -4.5; i <= 4.5; i += 1.8) {
    const stripeH = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 8), crosswalkMat);
    stripeH.position.set(i, 0.02, 0);
    state.scene.add(stripeH);
    const stripeV = new THREE.Mesh(new THREE.BoxGeometry(8, 0.02, 1.2), crosswalkMat);
    stripeV.position.set(0, 0.02, i);
    state.scene.add(stripeV);
  }
}

export function buildStreetlights() {
  const positions = [];
  const sideLines = { x8: [], xM8: [], z8: [], zM8: [] };
  for (let i = -100; i <= 100; i += 20) {
    if (Math.abs(i) > 8) {
      positions.push([8, i]); positions.push([-8, i]);
      positions.push([i, 8]); positions.push([i, -8]);
      sideLines.x8.push(i);
      sideLines.xM8.push(i);
      sideLines.z8.push(i);
      sideLines.zM8.push(i);
    }
  }

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x222a44, metalness: 0.8, roughness: 0.3 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  positions.forEach(([x, z]) => {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6, 0.3), poleMat);
    pole.position.set(x, 3, z);
    state.scene.add(pole);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.25, 0.6), lampMat);
    lamp.position.set(x, 6, z);
    state.scene.add(lamp);
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.8, 32), haloMat);
    halo.position.set(x, 6.1, z);
    halo.rotation.x = -Math.PI / 2;
    state.scene.add(halo);

    const shaft = new THREE.Mesh(
      new THREE.ConeGeometry(1.3, 12, 32, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.02,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    shaft.position.set(x, 2.5, z);
    shaft.rotation.x = Math.PI;
    state.scene.add(shaft);
    state.tickers.push((dt, t) => {
      shaft.material.opacity = 0.02 + Math.sin(t * 1.7 + x + z) * 0.008;
    });
  });

  const treeScale = 1.75;
  const treeLines = [
    { fixed: 8, values: sideLines.x8, isXFixed: true },
    { fixed: -8, values: sideLines.xM8, isXFixed: true },
    { fixed: 8, values: sideLines.z8, isXFixed: false },
    { fixed: -8, values: sideLines.zM8, isXFixed: false },
  ];

  treeLines.forEach((line) => {
    for (let i = 0; i < line.values.length - 1; i++) {
      const mid = (line.values[i] + line.values[i + 1]) / 2;
      if (mid === 0) continue;
      const tree = makeTree();
      tree.scale.setScalar(treeScale);
      if (line.isXFixed) {
        tree.position.set(line.fixed, 0, mid);
      } else {
        tree.position.set(mid, 0, line.fixed);
      }
      state.scene.add(tree);
    }
  });
}

export function buildRainPuddles() {
  const puddlePositions = [
    [-12, -4], [12, -6], [8, 14], [-10, 18], [0, -18], [20, 4], [-20, 6], [0, 26], [14, 0], [-14, 8]
  ];
  puddlePositions.forEach((pos, index) => {
    const puddle = makePuddle(5, 3);
    puddle.position.set(pos[0], 0.03, pos[1]);
    state.scene.add(puddle);
    state.tickers.push((dt, t) => {
      puddle.material.opacity = 0.18 + Math.sin(t * 2.5 + index * 0.9) * 0.05;
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────
   DISTRICTS
   ────────────────────────────────────────────────────────────────────── */

export function buildStreetFurniture() {
  const crateMat = new THREE.MeshStandardMaterial({ color: 0x14203d, metalness: 0.75, roughness: 0.35 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x00f0ff, emissiveIntensity: 0.7, metalness: 0.5, roughness: 0.2 });
  const kioskColor = 0xff2a8a;
  const positions = [
    [-18, -8], [18, -8], [-18, 8], [18, 8],
    [-8, -18], [8, -18], [-8, 18], [8, 18],
  ];
  positions.forEach(([x, z], index) => {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 1.0), crateMat);
    crate.position.set(x, 0.35, z);
    state.scene.add(crate);
    if (index % 2 === 0) {
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), accentMat);
      sign.position.set(x, 1.05, z - 0.8);
      sign.rotation.y = Math.PI;
      state.scene.add(sign);
    }
  });

  const kioskA = makeVendingKiosk(kioskColor);
  kioskA.position.set(-16, 0, 14);
  state.scene.add(kioskA);
  const kioskB = makeVendingKiosk(0x00f0ff);
  kioskB.position.set(16, 0, -12);
  kioskB.rotation.y = Math.PI * 0.35;
  state.scene.add(kioskB);

  const bench = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.14, 0.6), crateMat);
  bench.position.set(12, 0.07, 14);
  state.scene.add(bench);
  const benchBack = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.3, 0.12), crateMat);
  benchBack.position.set(12, 0.25, 13.7);
  state.scene.add(benchBack);
}

export function buildAirDrones() {
  const droneBodyMat = new THREE.MeshStandardMaterial({
    color: 0xff66cc,
    emissive: 0xff66cc,
    emissiveIntensity: 0.7,
    metalness: 0.6,
    roughness: 0.25,
  });
  const propMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.7, roughness: 0.25 });
  for (let i = 0; i < 4; i++) {
    const drone = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), droneBodyMat);
    drone.add(body);
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.12), propMat);
    blade1.position.set(0, 0, 0.45);
    drone.add(blade1);
    const blade2 = blade1.clone();
    blade2.position.set(0, 0, -0.45);
    drone.add(blade2);
    const indicator = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), droneBodyMat);
    indicator.position.set(0, 0.15, 0);
    drone.add(indicator);
    state.scene.add(drone);
    state.tickers.push((dt, t) => {
      const speed = 0.45;
      const radius = 24;
      const angle = t * speed + i * 1.6;
      drone.position.set(Math.cos(angle) * radius, 10 + Math.sin(t * 1.7 + i) * 1.4, Math.sin(angle) * radius);
      drone.rotation.y = angle + Math.sin(t * 2.1 + i) * 0.2;
    });
  }
}

/* ──────────────────────────────────────────────────────────────────────
   DISTRICTS
   ────────────────────────────────────────────────────────────────────── */

export function buildAboutDistrict() {
  // Northwest: cyan / blue glass towers
  const cx = -50, cz = -50;
  const accent = 0x00f0ff;

  placeBuilding(cx - 18, cz - 18, 8, 38, 8, accent, { windowColor: '#00f0ff', windowDensity: 0.7 });
  placeBuilding(cx + 18, cz - 18, 8, 32, 8, 0x4a8af0, { windowColor: '#4a8af0', windowDensity: 0.6 });
  placeBuilding(cx - 18, cz + 18, 8, 28, 8, 0x00f0ff, { windowColor: '#00ffff', windowDensity: 0.65 });
  placeBuilding(cx + 18, cz + 18, 8, 42, 8, accent, { windowColor: '#00f0ff', windowDensity: 0.6 });
  placeBuilding(cx, cz, 14, 18, 14, accent, { windowColor: '#00f0ff', windowDensity: 0.4 });

  const treeA = makeTree();
  treeA.position.set(cx - 30, 0, cz - 14);
  state.scene.add(treeA);
  const treeB = makeTree();
  treeB.position.set(cx + 30, 0, cz + 8);
  state.scene.add(treeB);
  const treeC = makeTree();
  treeC.position.set(cx - 12, 0, cz + 32);
  state.scene.add(treeC);

  const matA = makeGreenMat(32, 32);
  matA.position.set(cx, 0.01, cz);
  state.scene.add(matA);

  const grassA = makeGrassPatch(14, 3.5);
  grassA.position.set(cx - 28, 0, cz - 6);
  state.scene.add(grassA);
  const grassB = makeGrassPatch(12, 2.8);
  grassB.position.set(cx + 22, 0, cz + 12);
  state.scene.add(grassB);

  // Rotating arches around the central tower
  const archMat = new THREE.MeshBasicMaterial({ color: accent });
  for (let i = 0; i < 5; i++) {
    const y = 3 + i * 5;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(8, 0.06, 6, 32), archMat);
    ring.position.set(cx, y, cz);
    ring.rotation.x = Math.PI / 2;
    state.scene.add(ring);
    state.tickers.push((dt, t) => { ring.rotation.z = t * 0.1 * (i % 2 ? 1 : -1); });
  }
}

export function buildProjectsDistrict() {
  // Northeast: 5 distinct project buildings
  const cx = 50, cz = -50;

  const treeD = makeTree();
  treeD.position.set(cx + 12, 0, cz - 32);
  state.scene.add(treeD);
  const treeE = makeTree();
  treeE.position.set(cx + 32, 0, cz - 8);
  state.scene.add(treeE);
  const treeF = makeTree();
  treeF.position.set(cx - 14, 0, cz + 20);
  state.scene.add(treeF);

  const matB = makeGreenMat(30, 34);
  matB.position.set(cx, 0.01, cz);
  state.scene.add(matB);

  const grassC = makeGrassPatch(14, 3.2);
  grassC.position.set(cx + 24, 0, cz - 20);
  state.scene.add(grassC);
  const grassD = makeGrassPatch(12, 2.4);
  grassD.position.set(cx - 18, 0, cz + 28);
  state.scene.add(grassD);

  const projDef = [
    { id: 'chatbot', ox: -22, oz: -20, w: 9, h: 26, d: 9, c: 0x00f0ff },
    { id: 'ppt',     ox:  22, oz: -20, w: 12, h: 20, d: 8, c: 0xb537f2 },
    { id: 'gitai',   ox: -22, oz:  16, w: 11, h: 22, d: 11, c: 0x39ff8e },
    { id: 'ctrm',    ox:  22, oz:  16, w: 14, h: 16, d: 10, c: 0xffae00 },
    { id: 'agentic', ox:   0, oz:   0, w: 12, h: 30, d: 12, c: 0xff2a8a },
  ];

  projDef.forEach((p) => {
    const x = cx + p.ox, z = cz + p.oz;
    const colHex = '#' + p.c.toString(16).padStart(6, '0');
    placeBuilding(x, z, p.w, p.h, p.d, p.c, { windowColor: colHex, windowDensity: 0.55 });

    // Pulsing roof beacon
    const beaconMat = new THREE.MeshBasicMaterial({ color: p.c });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 8), beaconMat);
    beacon.position.set(x, p.h + 1, z);
    state.scene.add(beacon);
    state.tickers.push((dt, t) => { beacon.scale.setScalar(1 + Math.sin(t * 3 + p.ox) * 0.3); });

  });
}

export function buildExperienceDistrict() {
  // Southwest: gold/orange achievement zone
  const cx = -50, cz = 50;
  const accent = 0xffae00;

  const treeG = makeTree();
  treeG.position.set(cx - 30, 0, cz - 18);
  state.scene.add(treeG);
  const treeH = makeTree();
  treeH.position.set(cx - 10, 0, cz + 8);
  state.scene.add(treeH);
  const treeI = makeTree();
  treeI.position.set(cx + 26, 0, cz + 26);
  state.scene.add(treeI);

  const matC = makeGreenMat(32, 28);
  matC.position.set(cx, 0.01, cz + 6);
  state.scene.add(matC);

  const grassE = makeGrassPatch(12, 3.2);
  grassE.position.set(cx - 24, 0, cz + 2);
  state.scene.add(grassE);

  placeBuilding(cx - 14, cz - 5, 22, 14, 5, accent, { windowColor: '#ffae00', windowDensity: 0.5 });
  placeBuilding(cx + 14, cz - 5, 22, 14, 5, accent, { windowColor: '#ffce5a', windowDensity: 0.6 });
  placeBuilding(cx, cz + 15, 36, 12, 8, accent, { windowColor: '#ffae00', windowDensity: 0.55 });
  placeBuilding(cx - 22, cz + 15, 7, 28, 7, accent, { windowColor: '#ff9000', windowDensity: 0.7 });
  placeBuilding(cx + 22, cz + 15, 7, 24, 7, accent, { windowColor: '#ffae00', windowDensity: 0.65 });

  // Floating geometric "badges"
  const badgeColors = [0xffae00, 0xff2a8a, 0x39ff8e, 0x00f0ff];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.8),
      new THREE.MeshBasicMaterial({ color: badgeColors[i] })
    );
    const bx = cx - 12 + i * 8;
    const by = 6;
    m.position.set(bx, by, cz - 12);
    state.scene.add(m);
    state.tickers.push((dt, t) => {
      m.rotation.y = t * 0.8;
      m.rotation.x = t * 0.4;
      m.position.y = by + Math.sin(t * 2 + i) * 0.5;
    });
  }

}

export function buildSocialDistrict() {
  // Southeast: hot pink cyberpunk neon
  const cx = 50, cz = 50;
  const accent = 0xff2a8a;

  const treeJ = makeTree();
  treeJ.position.set(cx + 24, 0, cz - 18);
  state.scene.add(treeJ);
  const treeK = makeTree();
  treeK.position.set(cx + 10, 0, cz + 28);
  state.scene.add(treeK);
  const treeL = makeTree();
  treeL.position.set(cx - 28, 0, cz + 16);
  state.scene.add(treeL);

  const matD = makeGreenMat(28, 30);
  matD.position.set(cx, 0.01, cz + 10);
  state.scene.add(matD);

  const grassF = makeGrassPatch(14, 3.0);
  grassF.position.set(cx + 16, 0, cz + 6);
  state.scene.add(grassF);

  placeBuilding(cx - 15, cz - 10, 9, 30, 9, accent, { windowColor: '#ff2a8a', windowDensity: 0.8 });
  placeBuilding(cx + 15, cz - 10, 11, 24, 9, 0xff66cc, { windowColor: '#ff66cc', windowDensity: 0.75 });
  placeBuilding(cx - 18, cz + 14, 10, 22, 10, 0xb537f2, { windowColor: '#b537f2', windowDensity: 0.7 });
  placeBuilding(cx + 12, cz + 14, 14, 28, 8, accent, { windowColor: '#ff2a8a', windowDensity: 0.8 });
  placeBuilding(cx, cz, 8, 36, 8, 0x00f0ff, { windowColor: '#00f0ff', windowDensity: 0.6 });

}

/* ──────────────────────────────────────────────────────────────────────
   CENTRAL PLAZA
   ────────────────────────────────────────────────────────────────────── */

export function buildCentralPlaza() {
  // Central plaza focal feature — clean, minimal, glowing spawn pad.
  const plazaCoreMat = new THREE.MeshStandardMaterial({
    color: 0x0a1220,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.25,
    metalness: 0.6,
    roughness: 0.4,
  });
  const plazaCore = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.4, 32), plazaCoreMat);
  plazaCore.position.y = 0.2;
  state.scene.add(plazaCore);

  const glowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.24 });
  const glowRing = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.08, 8, 64), glowMat);
  glowRing.position.y = 0.3;
  glowRing.rotation.x = Math.PI / 2;
  state.scene.add(glowRing);

  state.tickers.push((dt, t) => {
    glowRing.material.opacity = 0.18 + Math.sin(t * 1.2) * 0.05;
  });

  // Floor pad
  const padMat = new THREE.MeshStandardMaterial({
    color: 0x101a3a, emissive: 0x002244, emissiveIntensity: 0.6,
    metalness: 0.5, roughness: 0.6,
  });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 0.2, 32), padMat);
  pad.position.y = 0.1;
  state.scene.add(pad);

  // Pulsing inner pad
  const innerPadMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.4 });
  const innerPad = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.05, 24), innerPadMat);
  innerPad.position.y = 0.15;
  state.scene.add(innerPad);
  state.tickers.push((dt, t) => {
    innerPad.scale.setScalar(1 + Math.sin(t * 1.5) * 0.15);
    innerPadMat.opacity = 0.3 + Math.sin(t * 1.5) * 0.2;
  });

  const centralBushA = makeBush();
  centralBushA.position.set(4, 0, -3);
  state.scene.add(centralBushA);
  const centralBushB = makeBush();
  centralBushB.position.set(-4, 0, 2);
  state.scene.add(centralBushB);

  // Floating name + tagline
  makeFloatingPanel(0, 12, 0, 12, 3, '#00f0ff', CONTENT.name);
  makeFloatingPanel(0, 8.5, 0, 10, 1.8, '#ff2a8a', CONTENT.tagline);
}

/* ──────────────────────────────────────────────────────────────────────
   ATMOSPHERE — particles + stars
   ────────────────────────────────────────────────────────────────────── */

export function buildParticles() {
  const count = 600;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const colorOpts = [
    [0, 0.94, 1], [1, 0.16, 0.54], [0.71, 0.22, 0.95], [1, 0.68, 0],
  ];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 200;
    positions[i * 3 + 1] = Math.random() * 40 + 1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    const c = colorOpts[Math.floor(Math.random() * colorOpts.length)];
    colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2];
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.22, vertexColors: true, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const particles = new THREE.Points(geo, mat);
  state.scene.add(particles);

  state.tickers.push((dt, t) => {
    const pos = particles.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += Math.sin(t * 0.5 + i) * 0.005 + 0.005;
      if (pos[i * 3 + 1] > 50) pos[i * 3 + 1] = 0.5;
    }
    particles.geometry.attributes.position.needsUpdate = true;
  });
}

export function buildSkyStars() {
  const count = 200;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI / 2.2;
    const r = 220;
    positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    positions[i * 3 + 1] = Math.cos(phi) * r + 40;
    positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    size: 1.0, color: 0xffffff, transparent: true, opacity: 0.18,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: false,
  });
  state.scene.add(new THREE.Points(geo, mat));
}

export function buildSun() {
  const sunMat = new THREE.MeshBasicMaterial({
    color: 0xfff1d3,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(8, 32, 16), sunMat);
  sun.position.set(70, 160, -130);
  state.scene.add(sun);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xfff1d3,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(10, 18, 64), ringMat);
  ring.position.copy(sun.position);
  ring.rotation.x = -Math.PI / 3.2;
  state.scene.add(ring);
}

/* ──────────────────────────────────────────────────────────────────────
   ROAD COINS
   One category per road arm, evenly spaced between the plaza and district.
     North (−Z, x=0) → ABOUT     (cyan)   — one coin per timeline entry
     East  (+X, z=0) → PROJECTS  (accent) — one coin per project
     South (+Z, x=0) → EXPERIENCE(gold)   — one coin per experience block
     West  (−X, z=0) → SOCIAL    (pink)   — one coin per social link
   ────────────────────────────────────────────────────────────────────── */

/* ──────────────────────────────────────────────────────────────────────
   DIRECTION SIGNBOARDS
   Green glowing road signs at each road entry, one per district arm.
   ────────────────────────────────────────────────────────────────────── */

export function buildDirectionSigns() {
  function makeSign(x, z, label, rotY) {
    const grp = new THREE.Group();

    // Streetlight pole = 6 units tall → sign total height = 6 * 0.75 = 4.5 units
    // Board height 0.72, board top at y=4.5, board center at y=4.14
    // Pole goes from y=0 to y=3.78 (= 4.14 - 0.36), height=3.78, center=1.89
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a3a2a, metalness: 0.75, roughness: 0.4 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 3.78, 8), poleMat);
    pole.position.y = 1.89;
    grp.add(pole);

    // Green backing board
    const boardMat = new THREE.MeshStandardMaterial({
      color: 0x005a00, emissive: 0x00cc44, emissiveIntensity: 0.5,
      metalness: 0.1, roughness: 0.75,
    });
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.72, 0.12), boardMat);
    board.position.y = 4.14;
    grp.add(board);

    // Canvas: white text + border on green background
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 140;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#005a00';
    ctx.fillRect(0, 0, 512, 140);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 500, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 60px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 256, 70);
    const tex = new THREE.CanvasTexture(canvas);

    // Front face with canvas
    const faceMat = new THREE.MeshBasicMaterial({ map: tex });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.72), faceMat);
    face.position.set(0, 4.14, 0.07);
    grp.add(face);

    // Back face (solid dark green, no text)
    const backMat = new THREE.MeshBasicMaterial({ color: 0x003300 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.72), backMat);
    back.position.set(0, 4.14, -0.07);
    back.rotation.y = Math.PI;
    grp.add(back);

    // Glow light under sign
    const pl = new THREE.PointLight(0x00ee44, 0.6, 10);
    pl.position.set(0, 3.9, 0);
    grp.add(pl);

    // Pulse animation
    state.tickers.push((dt, t) => {
      boardMat.emissiveIntensity = 0.4 + Math.sin(t * 2.0 + x * 0.07) * 0.15;
      pl.intensity = 0.5 + Math.sin(t * 2.0 + x * 0.07) * 0.2;
    });

    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    state.scene.add(grp);
  }

  // Signs placed on the right-hand side of each road arm as seen from the plaza.
  // rotY makes the canvas face toward the center (approaching player).
  makeSign( 7.5, -12, 'ABOUT',      0);             // North road  (−Z), face +Z
  makeSign( 12, -7.5, 'PROJECTS',   -Math.PI / 2);  // East road   (+X), face −X
  makeSign(-7.5,  12, 'EXPERIENCE',  Math.PI);       // South road  (+Z), face −Z
  makeSign(-12,  7.5, 'CONTACT',     Math.PI / 2);  // West road   (−X), face +X
}

export function buildRoadCoins() {
  // Returns n evenly-spaced distances from center, with equal margins at both ends.
  function armSpots(n, start = 14, end = 90) {
    const step = (end - start) / (n + 1);
    return Array.from({ length: n }, (_, i) => start + step * (i + 1));
  }

  // North arm (−Z) — ABOUT (one coin per section: Profile, Skills, Certs)
  const spotsN = armSpots(CONTENT.about.sections.length);
  CONTENT.about.sections.forEach((sec, i) => {
    placeRoadCoin(0, -spotsN[i], 0x00f0ff, sec.label, 'about', { section: sec.id });
  });

  // East arm (+X) — PROJECTS
  const spotsE = armSpots(CONTENT.projects.length);
  CONTENT.projects.forEach((proj, i) => {
    const col = parseInt(proj.color.replace('#', ''), 16);
    placeRoadCoin(spotsE[i], 0, col, proj.title, 'project', proj);
  });

  // South arm (+Z) — EXPERIENCE
  const spotsS = armSpots(CONTENT.experience.blocks.length);
  CONTENT.experience.blocks.forEach((block, i) => {
    placeRoadCoin(0, spotsS[i], 0xffae00, block.heading, 'experience', null);
  });

  // West arm (−X) — CONTACT (each coin navigates directly to the link)
  const spotsW = armSpots(CONTENT.social.links.length);
  CONTENT.social.links.forEach((link, i) => {
    const col = parseInt(link.coinColor.replace('#', ''), 16);
    placeRoadCoin(-spotsW[i], 0, col, link.name, 'link', { url: link.url, name: link.name });
  });
}
