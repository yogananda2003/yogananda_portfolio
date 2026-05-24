import { CONTENT } from '../content.js';

const $ = (id) => document.getElementById(id);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

/* ──────────────────────────────────────────────────────────────────────
   MODAL CONTENT RENDERERS
   One renderer per district kind. Returns { title, tag, accent, html }.
   ────────────────────────────────────────────────────────────────────── */

function renderAbout(data) {
  const a = CONTENT.about;
  const section = data?.section ?? 'profile';

  if (section === 'profile') {
    let html = `<div class="m-section"><h3>WHO_AM_I</h3>`;
    a.intro.forEach(p => html += `<p>${escapeHtml(p)}</p>`);
    html += `</div>`;
    html += `<div class="m-section"><h3>TECHNICAL_INTERESTS</h3><div class="interest-grid">`;
    a.interests.forEach(i => html += `<span class="interest-tag">${escapeHtml(i)}</span>`);
    html += `</div></div>`;
    return { title: 'PROFILE', tag: a.tag, accent: a.accent, html };
  }

  if (section === 'skills') {
    let html = `<div class="m-section"><h3>SKILL_MATRIX</h3>`;
    a.skills.forEach(s => {
      html += `<div class="skill">
        <div class="skill-label"><span>${escapeHtml(s.name)}</span><span>${s.v}%</span></div>
        <div class="skill-bar"><div class="skill-fill" style="--w: ${s.v}%"></div></div>
      </div>`;
    });
    html += `</div>`;
    return { title: 'SKILLS', tag: a.tag, accent: a.accent, html };
  }

  if (section === 'certs') {
    let html = `<div class="m-section"><h3>CERTIFICATIONS</h3>`;
    a.certifications.forEach(c => {
      html += `<div class="cert-card">
        <div class="cert-issuer">${escapeHtml(c.issuer)}</div>
        <div class="cert-title">${escapeHtml(c.title)}</div>
        <div class="cert-focus">${escapeHtml(c.focus)}</div>
        <div class="cert-desc">${escapeHtml(c.desc)}</div>
      </div>`;
    });
    html += `</div>`;
    return { title: 'CERTIFICATIONS', tag: a.tag, accent: a.accent, html };
  }

  return { title: a.title, tag: a.tag, accent: a.accent, html: '' };
}

function renderProject(data) {
  // Meta bar — rank, category, status
  let html = `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;align-items:center">
    <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--accent);border:1px solid var(--accent);padding:3px 9px;letter-spacing:1px">${escapeHtml(data.rank)}</span>
    <span style="font-family:'Rajdhani',sans-serif;font-size:12px;color:#8a9eb8;letter-spacing:1px">${escapeHtml(data.category)}</span>
    <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#39ff8e;margin-left:auto">◉ ${escapeHtml(data.status)}</span>
  </div>`;

  // Tagline callout
  html += `<div style="border-left:3px solid var(--accent);padding:10px 16px;margin-bottom:24px;background:rgba(0,0,0,0.25)">
    <p style="font-family:'Rajdhani',sans-serif;font-size:15px;color:#c8d8ff;font-style:italic;margin:0;line-height:1.5">${escapeHtml(data.tagline)}</p>
  </div>`;

  // Overview
  html += `<div class="m-section"><h3>OVERVIEW</h3><p>${escapeHtml(data.overview)}</p></div>`;

  // Key Features
  html += `<div class="m-section"><h3>KEY_FEATURES</h3><ul class="timeline">`;
  data.features.forEach(f => html += `<li><div class="title-row" style="font-size:13px">${escapeHtml(f)}</div></li>`);
  html += `</ul></div>`;

  // Tech Stack
  html += `<div class="m-section"><h3>TECH_STACK</h3><div class="chips">`;
  data.stack.forEach(s => html += `<span class="chip accent">${escapeHtml(s)}</span>`);
  html += `</div></div>`;

  // Highlights
  html += `<div class="m-section"><h3>HIGHLIGHTS</h3>`;
  data.highlights.forEach(h => {
    html += `<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:8px">
      <span style="color:var(--accent);font-size:12px;margin-top:3px;flex-shrink:0">✦</span>
      <span style="font-family:'Rajdhani',sans-serif;font-size:14px;color:#c0cedf;line-height:1.5">${escapeHtml(h)}</span>
    </div>`;
  });
  html += `</div>`;

  // Links — only show cards that have real URLs
  const hasLinks = data.github || data.demo;
  if (hasLinks) {
    html += `<div class="m-section"><h3>ACCESS</h3><div class="social-grid">`;
    if (data.github) {
      html += `<a class="social-card" href="${escapeHtml(data.github)}" target="_blank" rel="noopener">
        <div class="icon">GITHUB</div>
        <div class="handle">${escapeHtml(data.github.replace('https://', ''))}</div>
      </a>`;
    }
    if (data.demo) {
      html += `<a class="social-card" href="${escapeHtml(data.demo)}" target="_blank" rel="noopener">
        <div class="icon">LIVE</div>
        <div class="handle">${escapeHtml(data.demo.replace('https://', ''))}</div>
      </a>`;
    }
    html += `</div></div>`;
  }

  // Recruiter pitch at the bottom as a styled callout
  html += `<div style="background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.08);padding:14px 18px;margin-top:4px">
    <div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--accent);letter-spacing:2px;margin-bottom:8px">// ONE_LINE_PITCH</div>
    <p style="font-family:'Rajdhani',sans-serif;font-size:14px;color:#d0e0f0;line-height:1.6;margin:0;font-style:italic">${escapeHtml(data.pitch)}</p>
  </div>`;

  return { title: data.title, tag: data.tag, accent: data.color, html };
}

function renderExperience() {
  const e = CONTENT.experience;
  let html = '';

  e.blocks.forEach((block, bi) => {
    html += `<div class="m-section"><h3>${escapeHtml(block.heading)}</h3>`;

    if (bi === 0) {
      // INTERNSHIP block — styled company card
      const [company, rest] = [block.items[0], block.items.slice(1)];
      html += `<div style="background:rgba(255,174,0,0.06);border:1px solid rgba(255,174,0,0.25);border-left:3px solid var(--accent);padding:14px 18px;margin-bottom:14px">
        <div style="font-family:'Audiowide',sans-serif;font-size:16px;color:#fff;letter-spacing:2px;margin-bottom:4px">${escapeHtml(company.name)}</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--accent);letter-spacing:1px">${escapeHtml(company.desc)}</div>
      </div>`;
      rest.forEach(it => {
        html += `<p style="font-family:'Rajdhani',sans-serif;font-size:14px;color:#b8cce0;line-height:1.65">${escapeHtml(it.desc)}</p>`;
      });
    } else if (block.heading === 'TECHNOLOGIES') {
      // TECHNOLOGIES block — chip-style rows
      block.items.forEach(it => {
        html += `<div style="margin-bottom:12px">
          <div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--accent);letter-spacing:2px;margin-bottom:6px">${escapeHtml(it.name)}</div>
          <div style="font-family:'Rajdhani',sans-serif;font-size:14px;color:#c0d4ee;line-height:1.5">${escapeHtml(it.desc)}</div>
        </div>`;
      });
    } else {
      // All other blocks — standard timeline list
      html += `<ul class="timeline">`;
      block.items.forEach(it => {
        html += `<li>
          <div class="title-row">${escapeHtml(it.name)}</div>
          <div class="desc">${escapeHtml(it.desc)}</div>
        </li>`;
      });
      html += `</ul>`;
    }

    html += `</div>`;
  });

  return { title: e.title, tag: e.tag, accent: e.accent, html };
}

function renderSocial() {
  const s = CONTENT.social;
  let html = `<div class="m-section"><h3>SIGNAL</h3><p>${escapeHtml(s.blurb)}</p></div>`;
  html += `<div class="m-section"><h3>CHANNELS</h3><div class="social-grid">`;
  s.links.forEach(l => {
    html += `<a class="social-card" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">
      <div class="icon">${escapeHtml(l.name)}</div>
      <div class="handle">${escapeHtml(l.handle)}</div>
    </a>`;
  });
  html += `</div></div>`;
  return { title: s.title, tag: s.tag, accent: s.accent, html };
}

/* ──────────────────────────────────────────────────────────────────────
   PUBLIC API
   ────────────────────────────────────────────────────────────────────── */

export function openModal(kind, data) {
  // Link coins navigate directly — no modal
  if (kind === 'link') {
    if (document.pointerLockElement) document.exitPointerLock();
    if (data?.url) window.open(data.url, '_blank', 'noopener,noreferrer');
    return;
  }

  let result;
  switch (kind) {
    case 'about':      result = renderAbout(data); break;
    case 'project':    result = renderProject(data); break;
    case 'experience': result = renderExperience(); break;
    default: return;
  }

  $('modal-title').textContent = result.title;
  $('modal-tag').textContent = result.tag;
  $('modal-body').innerHTML = result.html;
  $('modal-window').style.setProperty('--accent', result.accent);
  $('modal').classList.add('show');

  // Release pointer lock so the user can read and click
  if (document.pointerLockElement) document.exitPointerLock();
}

export function closeModal() {
  $('modal').classList.remove('show');
}

export function isModalOpen() {
  return $('modal').classList.contains('show');
}

export function setupModalListeners() {
  $('modal-close').addEventListener('click', closeModal);
  $('modal').addEventListener('click', (e) => {
    if (e.target === $('modal')) closeModal();
  });
}
