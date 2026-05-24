import * as THREE from 'three';
import { state } from './state.js';

/* ──────────────────────────────────────────────────────────────────────
   PROCEDURAL TEXTURES
   Drawn to a 2D canvas, wrapped as a THREE.CanvasTexture.
   ────────────────────────────────────────────────────────────────────── */

export function makeWindowTexture(litColor = '#00f0ff', density = 0.55) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#06081a';
  g.fillRect(0, 0, 128, 256);
  for (let y = 6; y < 256; y += 12) {
    for (let x = 6; x < 128; x += 12) {
      if (Math.random() < density) {
        const dim = Math.random() < 0.3;
        g.fillStyle = dim ? '#1a3050' : litColor;
        g.fillRect(x, y, 6, 8);
        if (!dim && Math.random() < 0.3) {
          g.fillStyle = '#ffffff';
          g.fillRect(x + 1, y + 1, 2, 2);
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function makeRoadTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#0a0c1a';
  g.fillRect(0, 0, 256, 256);
  // center dashed stripe
  g.fillStyle = '#00f0ff';
  for (let y = 0; y < 256; y += 24) g.fillRect(125, y, 6, 14);
  // shoulder accents
  g.fillStyle = '#1a2a4a';
  g.fillRect(8, 0, 2, 256);
  g.fillRect(246, 0, 2, 256);
  // grit
  for (let i = 0; i < 200; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.random() * 0.04})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 1, 1);
  }
  return new THREE.CanvasTexture(c);
}

export function makeGroundTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#3c5a88';
  g.fillRect(0, 0, 512, 512);
  // tile grid
  g.strokeStyle = 'rgba(186, 219, 255, 0.18)';
  g.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
  }
  // subtle sun glare
  const gradient = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gradient.addColorStop(0, 'rgba(255,255,255,0.03)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gradient;
  g.fillRect(0, 0, 512, 512);
  // grime
  for (let i = 0; i < 300; i++) {
    g.fillStyle = `rgba(${120 + Math.random() * 50}, ${145 + Math.random() * 40}, ${210 + Math.random() * 20}, ${Math.random() * 0.15})`;
    g.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 8 + 2, Math.random() * 8 + 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(40, 40);
  return tex;
}

export function makeSkyGradientTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  const gradient = g.createLinearGradient(0, 0, 0, 512);
  gradient.addColorStop(0, '#9ad3ff');
  gradient.addColorStop(0.45, '#7ab8ff');
  gradient.addColorStop(0.9, '#c9e2ff');
  gradient.addColorStop(1, '#dbe9f8');
  g.fillStyle = gradient;
  g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function makeTree() {
  const group = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8d6b4f, metalness: 0.15, roughness: 0.8 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4bb54b, emissive: 0x3abf3a, emissiveIntensity: 0.08, metalness: 0.1, roughness: 0.7 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.8, 8), trunkMat);
  trunk.position.y = 0.4;
  group.add(trunk);

  const leaves1 = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.8, 10), leafMat);
  leaves1.position.y = 1.05;
  group.add(leaves1);

  const leaves2 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.65, 10), leafMat);
  leaves2.position.y = 1.55;
  group.add(leaves2);

  const leaves3 = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.5, 10), leafMat);
  leaves3.position.y = 1.85;
  group.add(leaves3);

  return group;
}

export function makeGrassPatch(count = 10, radius = 2.4) {
  const group = new THREE.Group();
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0x6ccf5d,
    emissive: 0x3be066,
    emissiveIntensity: 0.08,
    metalness: 0.05,
    roughness: 0.9,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < count; i++) {
    const blade = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.9), bladeMat);
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * radius;
    blade.position.set(Math.cos(angle) * dist, 0.5, Math.sin(angle) * dist);
    blade.rotation.y = Math.random() * Math.PI;
    blade.rotation.x = -0.25 - Math.random() * 0.15;
    group.add(blade);
  }
  return group;
}

export function makeBush() {
  const group = new THREE.Group();
  const bushMat = new THREE.MeshStandardMaterial({
    color: 0x5dc86d,
    emissive: 0x31c76f,
    emissiveIntensity: 0.1,
    metalness: 0.05,
    roughness: 0.8,
  });
  const base = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), bushMat);
  base.position.y = 0.28;
  group.add(base);
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), bushMat);
  top.position.set(0.18, 0.48, 0);
  group.add(top);
  const side = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), bushMat);
  side.position.set(-0.18, 0.42, 0.08);
  group.add(side);
  return group;
}

export function makeGreenMat(w = 16, d = 10) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#2b6a33');
  grad.addColorStop(1, '#1d4522');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 120; i++) {
    g.fillStyle = `rgba(110,190,110,${Math.random() * 0.11})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, Math.random() * 10 + 2, Math.random() * 10 + 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(Math.max(1, w / 4), Math.max(1, d / 4));

  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    color: 0x2b6a33,
    metalness: 0.05,
    roughness: 0.85,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.01;
  return mesh;
}

/* ──────────────────────────────────────────────────────────────────────
   BUILDING
   ────────────────────────────────────────────────────────────────────── */

export function makeBuilding(w, h, d, color, opts = {}) {
  const repeatY = Math.max(1, Math.floor(h / 8));
  const tex = makeWindowTexture(opts.windowColor || color, opts.windowDensity || 0.5);
  tex.repeat.set(Math.max(1, w / 4), repeatY);

  const emi = tex.clone();
  emi.image = tex.image;
  emi.repeat.copy(tex.repeat);
  emi.needsUpdate = true;

  const mat = new THREE.MeshStandardMaterial({
    color: 0x101426,
    map: tex,
    emissive: new THREE.Color(color),
    emissiveMap: emi,
    emissiveIntensity: 1.2,
    metalness: 0.4,
    roughness: 0.7,
  });
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);

  // Glowing roof accent
  if (opts.roofAccent !== false) {
    const roofMat = new THREE.MeshBasicMaterial({ color });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 1.02, 0.3, d * 1.02), roofMat);
    roof.position.y = h / 2 + 0.15;
    mesh.add(roof);
  }
  return mesh;
}

/** Place a building in the scene at world (x, z) with bottom at y=0
 *  and register a collider for it. */
export function placeBuilding(x, z, w, h, d, color, opts = {}) {
  const b = makeBuilding(w, h, d, color, opts);
  b.position.set(x, h / 2, z);
  state.scene.add(b);
  state.colliders.push({
    minX: x - w / 2 - 0.4, maxX: x + w / 2 + 0.4,
    minZ: z - d / 2 - 0.4, maxZ: z + d / 2 + 0.4,
  });
  return b;
}

/* ──────────────────────────────────────────────────────────────────────
   FLOATING TEXT PANEL (district signs, billboards)
   ────────────────────────────────────────────────────────────────────── */

export function makeFloatingPanel(x, y, z, w, h, color, text) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(8, 10, 28, 0.6)';
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = color;
  g.lineWidth = 4;
  g.strokeRect(8, 8, 496, 240);
  // bracket corners
  g.fillStyle = color;
  [[0, 0], [504, 0], [0, 248], [504, 248]].forEach(([cx, cy]) => g.fillRect(cx, cy, 8, 8));
  // text
  g.fillStyle = '#ffffff';
  g.font = 'bold 52px Audiowide, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = color;
  g.shadowBlur = 20;
  g.fillText(text, 256, 128);

  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  state.scene.add(mesh);

  const baseY = y;
  state.tickers.push((dt, t) => {
    mesh.position.y = baseY + Math.sin(t * 1.4 + x * 0.05 + z * 0.05) * 0.16;
  });

  return mesh;
}

export function makePuddle(w = 4, d = 2.5) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 64, 0, 128, 64, 128);
  grad.addColorStop(0, 'rgba(255,255,255,0.35)');
  grad.addColorStop(0.18, 'rgba(150,220,255,0.22)');
  grad.addColorStop(0.5, 'rgba(90,170,255,0.12)');
  grad.addColorStop(1, 'rgba(90,170,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);
  g.strokeStyle = 'rgba(255,255,255,0.12)';
  g.lineWidth = 3;
  g.beginPath();
  g.ellipse(128, 64, 110, 46, 0, 0, Math.PI * 2);
  g.stroke();
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const puddle = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  puddle.rotation.x = -Math.PI / 2;
  return puddle;
}

export function makeVendingKiosk(color = 0xff66cc) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x121832, metalness: 0.75, roughness: 0.3 });
  const screenMat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.8, metalness: 0.1, roughness: 0.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.8, 0.7), bodyMat);
  body.position.y = 0.9;
  group.add(body);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.06), screenMat);
  screen.position.set(0, 1.0, 0.38);
  group.add(screen);
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.7), bodyMat);
  top.position.set(0, 1.8, 0);
  group.add(top);
  const accent = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color }));
  accent.position.set(0, 1.64, 0.36);
  group.add(accent);
  return group;
}

/* ──────────────────────────────────────────────────────────────────────
   INTERACTIVE HOLOGRAPHIC PILLAR
   The thing you press E next to. Registers an interactable.
   ────────────────────────────────────────────────────────────────────── */

function makeNeonRing(radius, color, segments = 6) {
  const geo = new THREE.TorusGeometry(radius, 0.1, 8, segments * 4);
  const mat = new THREE.MeshBasicMaterial({ color });
  return new THREE.Mesh(geo, mat);
}

export function makeInteractivePillar(x, z, color, label, kind, data) {
  const grp = new THREE.Group();

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a1e,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.5,
    metalness: 0.7, roughness: 0.3,
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 0.5, 12), baseMat);
  base.position.y = 0.25;
  grp.add(base);

  const pillarMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6 });
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 3.5, 12), pillarMat);
  pillar.position.y = 2.25;
  grp.add(pillar);

  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.5, 6), coreMat);
  core.position.y = 2.25;
  grp.add(core);

  const sphereMat = new THREE.MeshBasicMaterial({ color });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 12), sphereMat);
  sphere.position.y = 4.2;
  grp.add(sphere);

  const r1 = makeNeonRing(0.9, color);
  r1.rotation.x = Math.PI / 2;
  r1.position.y = 4.2;
  grp.add(r1);
  const r2 = makeNeonRing(1.3, color);
  r2.rotation.x = Math.PI / 2;
  r2.position.y = 4.2;
  grp.add(r2);

  grp.position.set(x, 0, z);
  state.scene.add(grp);

  state.tickers.push((dt, t) => {
    r1.rotation.z = t * 0.5;
    r2.rotation.z = -t * 0.3;
    grp.position.y = Math.sin(t * 1.5) * 0.08;
    sphere.scale.setScalar(1 + Math.sin(t * 2) * 0.07);
  });

  state.interactables.push({
    pos: new THREE.Vector3(x, 0, z),
    radius: 3.2,
    label, kind, data,
  });

  const pl = new THREE.PointLight(color, 0.7, 12);
  pl.position.set(x, 3, z);
  state.scene.add(pl);
}

/* ──────────────────────────────────────────────────────────────────────
   ROAD COIN
   Spinning collectible disc that registers as an interactable.
   ────────────────────────────────────────────────────────────────────── */

export function makeCoin(color) {
  const grp = new THREE.Group();

  const discMat = new THREE.MeshBasicMaterial({ color });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.1, 24), discMat);
  grp.add(disc);

  const rimMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.04, 8, 24), rimMat);
  grp.add(rim);

  const faceMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), faceMat);
  face.rotation.x = -Math.PI / 2;
  face.position.y = 0.06;
  grp.add(face);

  return grp;
}

export function placeRoadCoin(x, z, color, label, kind, data) {
  const coin = makeCoin(color);
  const baseY = 1.0;
  coin.position.set(x, baseY, z);
  state.scene.add(coin);

  const phase = (Math.abs(x) + Math.abs(z)) * 0.3;
  state.tickers.push((dt, t) => {
    coin.rotation.y = t * 1.8 + phase;
    coin.position.y = baseY + Math.sin(t * 2.5 + phase) * 0.2;
  });

  const pl = new THREE.PointLight(color, 0.9, 8);
  pl.position.set(x, 0.4, z);
  state.scene.add(pl);

  state.interactables.push({
    pos: new THREE.Vector3(x, 0, z),
    radius: 2.5,
    label, kind, data,
  });
}
