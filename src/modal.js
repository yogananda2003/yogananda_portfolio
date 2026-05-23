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

function renderAbout() {
  const a = CONTENT.about;
  let html = `<div class="m-section"><h3>WHO_AM_I</h3>`;
  a.intro.forEach(p => html += `<p>${escapeHtml(p)}</p>`);
  html += `</div>`;

  html += `<div class="m-section"><h3>JOURNEY</h3><ul class="timeline">`;
  a.timeline.forEach(t => {
    html += `<li>
      <div class="date">${escapeHtml(t.date)}</div>
      <div class="title-row">${escapeHtml(t.title)}</div>
      <div class="desc">${escapeHtml(t.desc)}</div>
    </li>`;
  });
  html += `</ul></div>`;

  html += `<div class="m-section"><h3>SKILLS</h3>`;
  a.skills.forEach(s => {
    html += `<div class="skill">
      <div class="skill-label"><span>${escapeHtml(s.name)}</span><span>${s.v}%</span></div>
      <div class="skill-bar"><div class="skill-fill" style="--w: ${s.v}%"></div></div>
    </div>`;
  });
  html += `</div>`;

  return { title: a.title, tag: a.tag, accent: a.accent, html };
}

function renderProject(data) {
  let html = `<div class="m-section"><h3>SYNOPSIS</h3><p>${escapeHtml(data.desc)}</p></div>`;

  html += `<div class="m-section"><h3>TECH_STACK</h3><div class="chips">`;
  data.stack.forEach(s => html += `<span class="chip">${escapeHtml(s)}</span>`);
  html += `</div></div>`;

  html += `<div class="m-section"><h3>KEY_FEATURES</h3><ul class="timeline">`;
  data.features.forEach(f => html += `<li><div class="title-row">${escapeHtml(f)}</div></li>`);
  html += `</ul></div>`;

  html += `<div class="m-section">
    <h3>ACCESS</h3>
    <div class="project-grid">
      <a class="social-card" href="#" onclick="return false">
        <div class="icon">DEMO</div>
        <div class="handle">view live walkthrough</div>
      </a>
      <a class="social-card" href="#" onclick="return false">
        <div class="icon">CODE</div>
        <div class="handle">github.com/yourhandle</div>
      </a>
    </div>
  </div>`;

  return { title: data.title, tag: data.tag, accent: data.color, html };
}

function renderExperience() {
  const e = CONTENT.experience;
  let html = '';
  e.blocks.forEach(block => {
    html += `<div class="m-section"><h3>${escapeHtml(block.heading)}</h3><ul class="timeline">`;
    block.items.forEach(it => {
      html += `<li>
        <div class="title-row">${escapeHtml(it.name)}</div>
        <div class="desc">${escapeHtml(it.desc)}</div>
      </li>`;
    });
    html += `</ul></div>`;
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
  let result;
  switch (kind) {
    case 'about':      result = renderAbout(); break;
    case 'project':    result = renderProject(data); break;
    case 'experience': result = renderExperience(); break;
    case 'social':     result = renderSocial(); break;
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
