'use strict';

// ─── Data ─────────────────────────────────────────────────────────────────────
const SKILLS = [
  { icon:'🌐', name:'HTML5',      level:'Expert',     pct: 95 },
  { icon:'🎨', name:'CSS3',       level:'Expert',     pct: 92 },
  { icon:'⚡', name:'JavaScript', level:'Advanced',   pct: 88 },
  { icon:'🖥',  name:'Canvas API', level:'Advanced',   pct: 82 },
  { icon:'🖥',    name:'Typescript',  level:'Expert', pct: 90 },
  { icon:'📐', name:'UI/UX',      level:' Advanced',   pct: 85 },
  { icon:'🗄',  name:'Node.js',   level:'Proficient', pct: 70 },
  { icon:'📦', name:'NextJS',    level:'Advanced', pct: 80 },
  { icon:'🐙', name:'Git/GitHub', level:'Advanced',   pct: 80 },
  { icon:'🔢', name:'Mathematics',level:'Expert',     pct: 96 },
  { icon:'🖨️', name:'Graphic Design',level:'Advanced',pct: 84 },
  { icon:'📱', name:'Responsive', level:'Expert',     pct: 90 },
];

const PROJECTS = [
  { num:'01', emoji:'🎨', title:'Chroma', desc:'AI-powered color palette generator using Claude API. Describe any mood or scene and get 5 harmonious colors with export options.', tags:['API','AI'], category:'api', live:'#', github:'#', bg:'linear-gradient(135deg,#1a1a2e,#2a1a4e)' },
  { num:'02', emoji:'📊', title:'Pulse',  desc:'Real-time crypto dashboard for 50 coins. Live prices, 7-day sparklines, watchlist, and auto-refresh every 60 seconds.', tags:['API','Data'], category:'api', live:'#', github:'#', bg:'linear-gradient(135deg,#050b14,#0a1628)' },
  { num:'03', emoji:'🧮', title:'Axiom',  desc:'Interactive mathematics visualizer with 4 tools: function grapher, complex plane domain coloring, Fourier series animator, and polar curves.', tags:['Math','Canvas'], category:'math', live:'#', github:'#', bg:'linear-gradient(135deg,#0f1209,#1d2214)' },
  { num:'04', emoji:'🌍', title:'Atlas',  desc:'World country encyclopedia powered by REST Countries API. Search, filter, sort, dark mode, and clickable border navigation.', tags:['API','UI'], category:'api', live:'#', github:'#', bg:'linear-gradient(135deg,#1a120a,#2c1e10)' },
  { num:'05', emoji:'🧾', title:'Ledger', desc:'Professional invoice generator with live split-panel preview, logo upload, custom branding, tax/discount, and PDF export.', tags:['UI','Tool'], category:'ui', live:'#', github:'#', bg:'linear-gradient(135deg,#f7f5f0,#ede8dc)' },
  { num:'06', emoji:'🌤', title:'Nimbus', desc:'Real-time weather dashboard with dynamic sky backgrounds, animated particles, 5-day forecast, hourly timeline, and air quality index.', tags:['API','Animation'], category:'api', live:'#', github:'#', bg:'linear-gradient(135deg,#0a1628,#1a2d4f)' },
  { num:'07', emoji:'⌨️', title:'KeyStrike', desc:'Retro CRT-styled typing speed test with live WPM, accuracy, streak tracking, difficulty levels, and a personal leaderboard.', tags:['Game','Tool'], category:'ui', live:'#', github:'#', bg:'linear-gradient(135deg,#0a0e0a,#162216)' },
  { num:'08', emoji:'💰', title:'Ledge',  desc:'Personal finance tracker with donut pie chart, 6-month bar overview, category filters, and CSV export. All saved locally.', tags:['Canvas','Tool'], category:'tool', live:'#', github:'#', bg:'linear-gradient(135deg,#f7f5f0,#ede8dc)' },
  { num:'09', emoji:'🎵', title:'Resonance', desc:'Full-screen music visualizer with 4 modes (bars, wave, radial, particles) and 4 color schemes. Built with Web Audio API + Canvas.', tags:['Audio','Canvas'], category:'creative', live:'#', github:'#', bg:'linear-gradient(135deg,#050508,#0f0f18)' },
  { num:'10', emoji:'🎯', title:'Quizzy', desc:'Neon arcade trivia quiz with 9 categories, countdown timer, streak tracking, answer review, and high score leaderboard.', tags:['API','Game'], category:'api', live:'#', github:'#', bg:'linear-gradient(135deg,#0d0d1a,#14142a)' },
  { num:'11', emoji:'📋', title:'Taskflow', desc:'Kanban board with drag-and-drop, multiple boards, priority tags, due date warnings, and full localStorage persistence.', tags:['Tool','UI'], category:'tool', live:'#', github:'#', bg:'linear-gradient(135deg,#1a1610,#231f18)' },
  { num:'12', emoji:'📝', title:'Inkwell', desc:'Split-panel Markdown editor with custom parser, toolbar shortcuts, resizable panes, and export to .md or .html files.', tags:['Tool','Editor'], category:'tool', live:'#', github:'#', bg:'linear-gradient(135deg,#f4f0e8,#e8e0d0)' },
  { num:'13', emoji:'🎨', title:'Sketch',  desc:'Full-featured drawing canvas with 10 tools: pen, brush, marker, eraser, shapes, fill, eyedropper, text, undo/redo, and PNG export.', tags:['Canvas','Creative'], category:'creative', live:'#', github:'#', bg:'linear-gradient(135deg,#fdf8f2,#ede8dc)' },
  { num:'14', emoji:'🔗', title:'Snip',    desc:'URL shortener with QR code generation, link history, character savings stats, and copy-to-clipboard. Zero backend needed.', tags:['API','Tool'], category:'api', live:'#', github:'#', bg:'linear-gradient(135deg,#f0f0f0,#e0e0e0)' },
  { num:'15', emoji:'🌟', title:'Portfolio', desc:'This portfolio! A bold editorial magazine-style site showcasing all 15 projects. Built with pure HTML, CSS, and Vanilla JS.', tags:['UI','Design'], category:'ui', live:'#', github:'#', bg:'linear-gradient(135deg,#0c0c0e,#141416)' },
];

const CATEGORIES = [
  { key:'all', label:'All Projects' },
  { key:'api', label:'API Projects' },
  { key:'tool', label:'Tools' },
  { key:'math', label:'Math' },
  { key:'ui', label:'UI/Design' },
  { key:'creative', label:'Creative' },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
const skillsGrid = document.getElementById('skillsGrid');
SKILLS.forEach(s => {
  const card = document.createElement('div');
  card.className = 'skill-card reveal';
  card.innerHTML = `
    <div class="skill-icon">${s.icon}</div>
    <div class="skill-name">${s.name}</div>
    <div class="skill-level">${s.level}</div>
    <div class="skill-bar-wrap">
      <div class="skill-bar" style="width:0%" data-pct="${s.pct}"></div>
    </div>
  `;
  skillsGrid.appendChild(card);
});

// ─── Projects ─────────────────────────────────────────────────────────────────
const filtersEl = document.getElementById('projectFilters');
const gridEl    = document.getElementById('projectsGrid');
let   activeFilter = 'all';

CATEGORIES.forEach(cat => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn' + (cat.key === 'all' ? ' active' : '');
  btn.textContent = cat.label;
  btn.addEventListener('click', () => {
    activeFilter = cat.key;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterProjects();
  });
  filtersEl.appendChild(btn);
});

PROJECTS.forEach(p => {
  const card = document.createElement('div');
  card.className = 'project-card reveal';
  card.dataset.category = p.category;
  card.innerHTML = `
    <div class="pc-thumb" style="background:${p.bg}">${p.emoji}</div>
    <div class="pc-body">
      <div class="pc-tags">
        <span class="pc-num">${p.num}</span>
        ${p.tags.map(t => `<span class="pc-tag">${t}</span>`).join('')}
      </div>
      <div class="pc-title">${p.title}</div>
      <div class="pc-desc">${p.desc}</div>
      <div class="pc-links">
        <a href="${p.live}" class="pc-link" target="_blank">Live Demo ↗</a>
        <a href="${p.github}" class="pc-link gh" target="_blank">GitHub</a>
      </div>
    </div>
  `;
  gridEl.appendChild(card);
});

function filterProjects() {
  document.querySelectorAll('.project-card').forEach(card => {
    const show = activeFilter === 'all' || card.dataset.category === activeFilter;
    card.classList.toggle('hidden', !show);
  });
}

// ─── Scroll animations ────────────────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    // Animate skill bars
    const bar = entry.target.querySelector('.skill-bar');
    if (bar) bar.style.width = bar.dataset.pct + '%';
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── Nav scroll effect ────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 80);
});

// ─── Mobile menu ─────────────────────────────────────────────────────────────
document.getElementById('navMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

// ─── Contact form ─────────────────────────────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name  = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const msg   = document.getElementById('formMsg').value.trim();
  const note  = document.getElementById('formNote');

  if (!name || !email || !msg) { note.style.display = 'block'; note.style.color = '#e74c3c'; note.textContent = 'Please fill in all fields.'; return; }

  // Mailto fallback (no backend needed)
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
  window.open(`mailto:info@dbestprints.com?subject=${subject}&body=${body}`);

  note.style.display = 'block';
  note.style.color   = 'var(--green)';
  note.textContent   = '✓ Opening your mail client…';
  setTimeout(() => { note.style.display = 'none'; e.target.reset(); }, 4000);
});

// ─── Stagger reveal delays ────────────────────────────────────────────────────
document.querySelectorAll('.project-card.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.08 + 's';
});
document.querySelectorAll('.skill-card.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.06 + 's';
});
