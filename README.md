# NEON.PORTFOLIO

An interactive 3D cyberpunk portfolio city built with Three.js. Walkable, drivable, no asset files — everything is procedural.

## Quick start

This project uses **ES modules** with an **import map** for Three.js, so you need to serve it over HTTP (you can't open `index.html` directly with `file://`).

### Option A — Python (already on most machines)

```bash
cd neon-portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

### Option B — Node

```bash
cd neon-portfolio
npx serve .
# open the URL it prints
```

### Option C — VS Code

Install the **Live Server** extension, right-click `index.html` → "Open with Live Server".

## How to make it yours

**Edit `content.js`** — it's the only file you need to touch. It holds:

- Your name and tagline (shown floating in the central plaza)
- About section (bio + journey timeline + skill bars)
- All 5 projects (title, color, description, tech stack, features)
- Experience blocks (internship, programs, learning, certifications)
- Social links (email, LinkedIn, GitHub, website)

The 3D world rebuilds automatically from this data — building accent colors, holographic panels, modal content, everything.

## Deploy

### GitHub Pages

1. Push this folder to a GitHub repo
2. Settings → Pages → Source: `main` branch, root folder
3. Visit `https://<you>.github.io/<repo>/`

### Netlify / Vercel / Cloudflare Pages

Drag the folder into their dashboard. No build command needed.

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move | WASD / Arrows | Left joystick |
| Look | Mouse | Right side drag |
| Sprint | Shift | SPRINT button (toggle) |
| Interact | E | E button |
| Mount/dismount bike | F | BIKE button |
| Close modal | Esc | Tap outside / × |

## Project structure

```
neon-portfolio/
├── index.html          Thin entry point with import map
├── style.css           All UI styling (cyberpunk theme)
├── content.js          ← EDIT THIS to make it yours
├── README.md           This file
└── src/
    ├── main.js         Boot + main loop
    ├── settings.js     Tunable constants (speeds, world size, fog)
    ├── state.js        Shared scene state (player, colliders, tickers)
    ├── builders.js     Reusable mesh factories + procedural textures
    ├── world.js        Ground, roads, districts, plaza, particles, sky
    ├── player.js       Character mesh, walk animation, hover bike
    ├── controls.js     Keyboard, mouse-look, touch input
    ├── movement.js     Movement, collision, camera follow, zone detection
    ├── interaction.js  Nearest pillar detection
    ├── modal.js        Holographic content panels
    ├── hud.js          HUD updates + toast notifications
    └── audio.js        Synthesized ambient pad + arpeggios
```

## Tweaking

- **Movement feel** — edit `src/settings.js` (`WALK_SPEED`, `SPRINT_SPEED`, `BIKE_SPEED`, `TURN_LERP`)
- **City layout** — district centers are in `src/world.js` (look for `cx`, `cz` at the top of each `buildXDistrict()`)
- **Lighting / fog** — `src/main.js` (`initScene`) and `src/settings.js` (`FOG_NEAR`, `FOG_FAR`)
- **Music** — `src/audio.js`. Mute by removing the `startAudio()` call in `src/main.js`'s ENTER handler.

## Tech

- **Three.js r158** (loaded from unpkg via import map — no npm install)
- No build step, no bundler, no framework
- ~1,800 lines of plain JS across the modules
- Procedural everything: textures drawn to canvas, geometry composed from primitives, audio synthesized with Web Audio API

## License

Personal use, modify freely. Credit appreciated but not required.
