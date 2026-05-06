/* =============================================================================
   FOPS Landing Page — scripts.js
   GSAP 3 + ScrollTrigger
   ============================================================================= */

gsap.registerPlugin(ScrollTrigger);

/* ── Design tokens (espelha as CSS vars para uso no JS) ──────────────────── */
const C = {
  ink:     '#0E0E10', ink500: '#6B6B78', ink400: '#9A9AA6',
  ink200:  '#E5E2DC', ink100: '#F1EEE8',
  brand:   '#FF5A1F', brand50: '#FFF1EA', brand700: '#C93E0D',
  paper:   '#FDF9F4', surface: '#FFFFFF',
  trust:   '#1E3AFF', ok: '#128C5A', warn: '#E8A317',
};

/* ── Icon helper — retorna SVG string ────────────────────────────────────── */
function icon(name, size = 18, color = 'currentColor', filled = false) {
  const a = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? color : 'none'}" stroke="${filled ? 'none' : color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
  const p = {
    home:     '<path d="M3 11 L12 3 L21 11 M5 10 V20 h14 V10"/>',
    compass:  '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88"/>',
    user:     '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    search:   '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    bell:     '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    shield:   '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    chevron:  '<polyline points="9 18 15 12 9 6"/>',
    mappin:   '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    droplet:  '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    zap:      '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    sparkles: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.5 5.5l2 2M16.5 16.5l2 2M5.5 18.5l2-2M16.5 7.5l2-2"/>',
    wind:     '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
    brush:    '<path d="M14 4l6 6-10 10H4v-6z"/>',
    hammer:   '<path d="M15 12l-8.5 8.5a2 2 0 1 1-3-3L12 9"/><path d="M17.6 6.5l-4 4L9 6l4-4 4.6 4.5z"/>',
    sprout:   '<path d="M7 20h10M12 20v-8M12 12c0-4-3-6-6-6 0 4 3 6 6 6zM12 12c0-4 3-6 6-6 0 4-3 6-6 6z"/>',
    truck:    '<rect x="1" y="6" width="15" height="11" rx="1"/><path d="M16 10h4l3 3v4h-7"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
    star:     '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    check:    '<polyline points="20 6 9 17 4 12"/>',
  };
  return `<svg ${a}>${p[name] || ''}</svg>`;
}

/* ── Category data ───────────────────────────────────────────────────────── */
const CATS = {
  plumbing:  { name: 'Encanador',  color: '#1E3AFF', icon: 'droplet'  },
  electric:  { name: 'Eletricista',color: '#E8A317', icon: 'zap'      },
  cleaning:  { name: 'Limpeza',    color: '#128C5A', icon: 'sparkles' },
  ac:        { name: 'Ar-cond.',   color: '#1B9AAA', icon: 'wind'     },
  painting:  { name: 'Pintura',    color: '#C14FD6', icon: 'brush'    },
  carpentry: { name: 'Marcenaria', color: '#8A4B1F', icon: 'hammer'   },
  garden:    { name: 'Jardinagem', color: '#4B7F2E', icon: 'sprout'   },
  moving:    { name: 'Mudança',    color: '#FF5A1F', icon: 'truck'    },
};

/* ─────────────────────────────────────────────────────────────────────────
   Phone screen renderers (HTML string builders)
   ───────────────────────────────────────────────────────────────────────── */

function statusBarHTML(dark = false) {
  const c = dark ? 'white' : C.ink;
  return `
  <div class="ms-status${dark ? ' dark' : ''}">
    <span>9:41</span>
    <div class="ms-status-icons">
      <svg width="16" height="10" viewBox="0 0 16 10" fill="${c}">
        <path d="M0 8h2v2H0zm4-2h2v4H4zm4-2h2v6H8zm4-2h2v8h-2z"/>
      </svg>
      <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="${c}" stroke-width="1.2">
        <rect x=".5" y=".5" width="18" height="9" rx="2"/>
        <rect x="2" y="2" width="13" height="6" rx="1" fill="${c}" stroke="none"/>
        <rect x="20" y="3" width="1.5" height="4" rx=".5" fill="${c}" stroke="none"/>
      </svg>
    </div>
  </div>`;
}

function tabBarHTML(active) {
  const tabs = [
    { id: 'home',    label: 'Início',  ico: 'home'    },
    { id: 'explore', label: 'Explorar',ico: 'compass' },
    { id: 'profile', label: 'Perfil',  ico: 'user'    },
  ];
  return `<div class="ms-tabbar">${tabs.map(t => `
    <div class="ms-tab${t.id === active ? ' active' : ''}">
      ${icon(t.ico, 20, t.id === active ? C.ink : C.ink400)}
      <span>${t.label}</span>
    </div>`).join('')}
  </div>`;
}

function screenHome() {
  return `
  <div class="ms-wrap" style="padding-bottom:70px">
    ${statusBarHTML()}
    <div style="padding:8px 18px 18px">
      <div style="display:flex;align-items:center;gap:10px">
        <div class="ms-avatar" style="width:38px;height:38px;border-radius:12px;background:${C.ink};font-size:13px;">AM</div>
        <div style="flex:1">
          <div style="font-size:11px;color:${C.ink500}">Boa tarde,</div>
          <div style="font-family:'Unbounded',sans-serif;font-size:18px;font-weight:700;color:${C.ink};letter-spacing:-.02em">Ana</div>
        </div>
        <div style="width:34px;height:34px;border-radius:10px;border:1.2px solid ${C.ink200};background:${C.surface};display:flex;align-items:center;justify-content:center;position:relative;">
          ${icon('bell', 15, C.ink)}
          <div style="position:absolute;top:7px;right:7px;width:7px;height:7px;border-radius:4px;background:${C.brand};border:1.5px solid ${C.surface}"></div>
        </div>
      </div>

      <div class="ms-verify-banner">
        <div style="position:relative;z-index:1">
          <div class="ms-badge" style="background:rgba(255,255,255,.14);color:white;gap:5px">
            ${icon('shield', 10, 'white')} Etapa 1 de 2
          </div>
          <div style="font-family:'Unbounded',sans-serif;font-size:17px;font-weight:700;line-height:1.15;letter-spacing:-.02em;margin-top:9px">Verifique seus<br/>documentos.</div>
          <div style="font-size:11px;color:rgba(255,255,255,.7);margin-top:4px">Em menos de 3 minutos.</div>
          <button style="margin-top:12px;height:32px;padding:0 14px;border-radius:10px;border:0;background:${C.brand};color:white;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;box-shadow:0 2px 0 #000">
            Começar ${icon('chevron', 11, 'white')}
          </button>
        </div>
      </div>

      <div style="margin-top:18px;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${C.ink500}">Ações rápidas</div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
        ${[
          { ico:'shield',  title:'Documentos', sub:'3 pendentes',   active:true  },
          { ico:'search',  title:'Buscar',      sub:'Em breve',      active:false },
          { ico:'zap',     title:'Publicar',    sub:'Verifique antes',active:false },
          { ico:'compass', title:'Histórico',   sub:'Sem pedidos',   active:false },
        ].map(a => `
          <div class="ms-card" style="padding:12px;opacity:${a.active?1:.5};min-height:80px">
            <div style="width:28px;height:28px;border-radius:8px;background:${a.active ? C.brand50 : C.ink100};display:flex;align-items:center;justify-content:center">
              ${icon(a.ico, 14, a.active ? C.brand700 : C.ink400)}
            </div>
            <div style="font-size:11px;font-weight:700;color:${C.ink};margin-top:8px">${a.title}</div>
            <div style="font-size:9.5px;color:${C.ink400};margin-top:1px">${a.sub}</div>
          </div>`).join('')}
      </div>
    </div>
    ${tabBarHTML('home')}
  </div>`;
}

function screenFeed() {
  const cards = [
    { cat:'plumbing', title:'Conserto de vazamento na pia', desc:'Vazamento embaixo da pia da cozinha.', author:'Maria', where:'Vila Madalena', time:'12 min' },
    { cat:'electric', title:'Trocar tomada queimada',       desc:'Tomada do quarto não funciona.',      author:'João',  where:'Pinheiros',    time:'34 min' },
  ];
  return `
  <div class="ms-wrap">
    ${statusBarHTML()}
    <div style="padding:4px 18px 8px">
      <div style="font-family:'Unbounded',sans-serif;font-size:26px;font-weight:700;letter-spacing:-.025em;color:${C.ink};line-height:1">Feed</div>
      <div style="font-size:11px;color:${C.ink500};margin-top:3px">142 solicitações por perto</div>
    </div>
    <div style="padding:0 18px 8px">
      <div style="display:flex;align-items:center;gap:8px;background:#F6F1E9;border-radius:12px;padding:10px 12px;border:1.2px solid ${C.ink200}">
        ${icon('search', 14, C.ink500)}
        <span style="font-size:12px;color:${C.ink400}">Buscar categoria, bairro…</span>
      </div>
    </div>
    <div style="display:flex;gap:6px;padding:4px 18px 12px;overflow:hidden">
      <div style="padding:6px 10px;border-radius:999px;background:${C.ink};color:white;font-size:10.5px;font-weight:700;white-space:nowrap">Todas · 142</div>
      ${['plumbing','electric','cleaning'].map(k => `
        <div style="display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;background:${C.surface};border:1px solid ${C.ink200};color:${C.ink};font-size:10.5px;font-weight:600;white-space:nowrap">
          ${icon(CATS[k].icon, 11, CATS[k].color)} ${CATS[k].name}
        </div>`).join('')}
    </div>
    <div style="padding:0 18px;display:flex;flex-direction:column;gap:10px;padding-bottom:70px">
      ${cards.map(c => {
        const cat = CATS[c.cat];
        return `
        <div class="ms-card" style="padding:12px">
          <div style="display:flex;align-items:center;gap:6px">
            <div class="ms-badge" style="background:${cat.color}22;color:${cat.color}">${icon(cat.icon,9,cat.color)} ${cat.name}</div>
            <span style="font-size:9.5px;color:${C.ink400};margin-left:auto">${c.time}</span>
          </div>
          <div style="font-size:12.5px;font-weight:700;color:${C.ink};margin-top:6px;line-height:1.3">${c.title}</div>
          <div style="font-size:11px;color:${C.ink500};margin-top:4px;line-height:1.4">${c.desc}</div>
          <div style="display:flex;align-items:center;gap:10px;margin-top:8px;font-size:9.5px;color:${C.ink400}">
            <span style="display:flex;align-items:center;gap:3px">${icon('user',10,C.ink400)}${c.author}</span>
            <span style="display:flex;align-items:center;gap:3px">${icon('mappin',10,C.ink400)}${c.where}</span>
          </div>
        </div>`;
      }).join('')}
    </div>
    ${tabBarHTML('explore')}
  </div>`;
}

function screenMap() {
  return `
  <div class="ms-wrap" style="background:#EEECE3">
    <!-- SVG map -->
    <svg width="100%" height="100%" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0">
      <rect width="300" height="600" fill="#EEECE3"/>
      <path d="M 220 0 Q 200 100 260 180 Q 300 280 300 380 L 300 0 Z" fill="#B7D7E8"/>
      <rect x="20" y="180" width="80" height="60" fill="#CCE6C7"/>
      <rect x="160" y="380" width="90" height="70" fill="#CCE6C7"/>
      <g stroke="#D9D4C4">
        <line x1="0" y1="200" x2="300" y2="200" stroke-width="9"/>
        <line x1="0" y1="350" x2="300" y2="350" stroke-width="10"/>
        <line x1="120" y1="0" x2="120" y2="600" stroke-width="9"/>
      </g>
      <g stroke="#F2B733">
        <line x1="0" y1="200" x2="300" y2="200" stroke-width="6"/>
        <line x1="0" y1="350" x2="300" y2="350" stroke-width="7"/>
        <line x1="120" y1="0" x2="120" y2="600" stroke-width="6"/>
      </g>
      <g stroke="#D9D4C4" stroke-width="5">
        <line x1="0" y1="100" x2="300" y2="100"/>
        <line x1="0" y1="280" x2="300" y2="280"/>
        <line x1="0" y1="450" x2="300" y2="450"/>
        <line x1="50" y1="0" x2="50" y2="600"/>
        <line x1="200" y1="0" x2="200" y2="600"/>
      </g>
      <g stroke="white" stroke-width="3">
        <line x1="0" y1="100" x2="300" y2="100"/>
        <line x1="0" y1="280" x2="300" y2="280"/>
        <line x1="0" y1="450" x2="300" y2="450"/>
        <line x1="50" y1="0" x2="50" y2="600"/>
        <line x1="200" y1="0" x2="200" y2="600"/>
      </g>
      <circle cx="150" cy="320" r="120" fill="rgba(255,90,31,.08)" stroke="rgba(255,90,31,.3)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="150" cy="320" r="70"  fill="rgba(255,90,31,.12)" stroke="rgba(255,90,31,.4)" stroke-width="1.5"/>
      <g transform="translate(80 240)"><circle r="10" fill="#1E3AFF"/><circle r="13" fill="none" stroke="#1E3AFF" stroke-width="2" opacity=".4"/></g>
      <g transform="translate(220 280)"><circle r="10" fill="#E8A317"/><circle r="13" fill="none" stroke="#E8A317" stroke-width="2" opacity=".4"/></g>
      <g transform="translate(190 410)"><circle r="10" fill="#128C5A"/><circle r="13" fill="none" stroke="#128C5A" stroke-width="2" opacity=".4"/></g>
      <g transform="translate(95 380)"><circle r="10" fill="#FF5A1F"/><circle r="13" fill="none" stroke="#FF5A1F" stroke-width="2" opacity=".4"/></g>
    </svg>

    ${statusBarHTML()}

    <!-- Location header -->
    <div style="position:absolute;top:50px;left:14px;right:14px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);border-radius:14px;padding:10px 12px;border:1px solid ${C.ink200};display:flex;align-items:center;gap:10px;box-shadow:0 4px 12px rgba(0,0,0,.08)">
      <div style="width:30px;height:30px;border-radius:9px;background:${C.ink};display:flex;align-items:center;justify-content:center">
        ${icon('mappin', 14, 'white')}
      </div>
      <div style="flex:1">
        <div style="font-size:9px;color:${C.ink500};font-weight:600;letter-spacing:.04em;text-transform:uppercase">Sua localização</div>
        <div style="font-size:12px;font-weight:700;color:${C.ink};margin-top:1px">Vila Madalena, SP</div>
      </div>
      <div style="padding:5px 9px;border-radius:999px;background:${C.ink100};font-size:10px;font-weight:700;color:${C.ink}">2 km</div>
    </div>

    <!-- User pin -->
    <div style="position:absolute;top:calc(50% + 20px);left:50%;transform:translate(-50%,-50%);z-index:4">
      <div style="width:36px;height:36px;border-radius:50%;background:${C.brand};border:3px solid white;box-shadow:0 4px 12px rgba(255,90,31,.5);display:flex;align-items:center;justify-content:center">
        ${icon('user', 16, 'white')}
      </div>
    </div>

    <!-- Bottom sheet -->
    <div style="position:absolute;bottom:0;left:0;right:0;background:${C.surface};border-radius:20px 20px 0 0;padding:8px 16px 70px;box-shadow:0 -4px 20px rgba(0,0,0,.1)">
      <div style="width:36px;height:4px;background:${C.ink200};border-radius:999px;margin:0 auto 10px"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div style="font-family:'Unbounded',sans-serif;font-size:16px;font-weight:700;color:${C.ink};letter-spacing:-.02em">4 perto</div>
        <div style="padding:4px 9px;border-radius:999px;background:${C.brand50};color:${C.brand700};font-size:10px;font-weight:700">2 km</div>
      </div>
      <div class="ms-card" style="padding:12px">
        <div style="display:flex;align-items:center;gap:6px">
          <div class="ms-badge" style="background:${CATS.electric.color}22;color:${CATS.electric.color}">${icon('zap',9,CATS.electric.color)} Eletricista</div>
          <span style="font-size:9.5px;color:${C.ink400};margin-left:auto">agora</span>
        </div>
        <div style="font-size:12.5px;font-weight:700;color:${C.ink};margin-top:6px">Trocar tomada queimada</div>
        <div style="font-size:11px;color:${C.ink500};margin-top:4px">Quarto sem energia desde ontem.</div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:9.5px;color:${C.ink400}">
          <span style="display:flex;align-items:center;gap:3px">${icon('user',10,C.ink400)}João</span>
          <span style="display:flex;align-items:center;gap:3px">${icon('mappin',10,C.ink400)}500 m</span>
        </div>
      </div>
    </div>

    ${tabBarHTML('explore')}
  </div>`;
}

/* ── Float cards (hero) ──────────────────────────────────────────────────── */
function renderFloatCards(container) {
  const notif = document.createElement('div');
  notif.className = 'float-card float-card-1';
  notif.innerHTML = `
    <div style="width:38px;height:38px;border-radius:12px;background:${C.ok};display:flex;align-items:center;justify-content:center;flex-shrink:0">
      ${icon('check', 20, 'white')}
    </div>
    <div>
      <div style="font-size:12px;font-weight:700;color:${C.ink};line-height:1.2">Orçamento aceito</div>
      <div style="font-size:11px;color:${C.ink500};margin-top:2px">Carlos vai chegar em 25 min</div>
    </div>`;

  const rating = document.createElement('div');
  rating.className = 'float-card float-card-2';
  rating.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
      <div class="ms-avatar" style="width:32px;height:32px;border-radius:10px;background:${C.ink};font-size:11px">CS</div>
      <div>
        <div style="font-size:11.5px;font-weight:700;color:${C.ink}">Carlos S.</div>
        <div style="font-size:10px;color:${C.ink500}">Eletricista · Verificado</div>
      </div>
    </div>
    <div style="display:flex;gap:2px">
      ${[0,1,2,3,4].map(() => icon('star', 13, C.warn, true)).join('')}
      <span style="margin-left:4px;font-size:11px;font-weight:700;color:${C.ink}">4.9</span>
    </div>`;

  container.appendChild(notif);
  container.appendChild(rating);
}

/* ── Category cards ──────────────────────────────────────────────────────── */
function renderCategories() {
  const grid = document.getElementById('cats-grid');
  if (!grid) return;
  const order = ['plumbing','electric','cleaning','ac','painting','carpentry','garden','moving'];
  order.forEach((k, i) => {
    const c = CATS[k];
    const card = document.createElement('div');
    card.className = 'cat-card reveal';
    card.innerHTML = `
      <div class="cat-icon" style="background:${c.color}">${icon(c.icon, 22, 'white')}</div>
      <div>
        <div class="cat-name">${c.name}</div>
        <div class="cat-count">${Math.floor(20 + ((i * 73 + 19) % 380))} solicitações</div>
      </div>`;
    grid.appendChild(card);
  });
}

/* ── Hero stars ──────────────────────────────────────────────────────────── */
function renderStars() {
  const el = document.querySelector('.hero-meta .stars');
  if (!el) return;
  el.innerHTML = [0,1,2,3,4].map(() => icon('star', 14, 'var(--warn-500)', true)).join('');
}

/* ─────────────────────────────────────────────────────────────────────────
   GSAP Animations
   ───────────────────────────────────────────────────────────────────────── */

function initHeroEntrance() {
  // Esconde os elementos do hero via gsap.set() antes de animar.
  // Nunca via CSS — se JS falhar, conteúdo permanece visível.
  gsap.set('.nav',          { y: -20, opacity: 0 });
  gsap.set('.hero-eyebrow', { y: 24,  opacity: 0 });
  gsap.set('.hero h1',      { y: 32,  opacity: 0 });
  gsap.set('.hero-sub',     { y: 24,  opacity: 0 });
  gsap.set('.hero-ctas',    { y: 20,  opacity: 0 });
  gsap.set('.hero-meta',    {         opacity: 0 });
  gsap.set('.hero-visual',  { x: 32,  opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('.nav',         { y: 0, opacity: 1, duration: 0.6 })
    .to('.hero-eyebrow',{ y: 0, opacity: 1, duration: 0.6 }, '-=0.2')
    .to('.hero h1',     { y: 0, opacity: 1, duration: 0.7 }, '-=0.35')
    .to('.hero-sub',    { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
    .to('.hero-ctas',   { y: 0, opacity: 1, duration: 0.5 }, '-=0.4')
    .to('.hero-meta',   {       opacity: 1, duration: 0.5 }, '-=0.35')
    .to('.hero-visual', { x: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.7');
}

function initScrollReveals() {
  const inHero = (el) => !!el.closest('.hero');

  gsap.utils.toArray('.reveal').forEach(el => {
    if (inHero(el)) return;

    // Esconde via gsap.set() — não via CSS
    gsap.set(el, { y: 28, opacity: 0 });

    const delay = el.classList.contains('delay-4') ? 0.4
                : el.classList.contains('delay-3') ? 0.3
                : el.classList.contains('delay-2') ? 0.2
                : el.classList.contains('delay-1') ? 0.1 : 0;

    gsap.to(el, {
      y: 0, opacity: 1,
      duration: 0.7, delay,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  gsap.utils.toArray('.reveal-fade').forEach(el => {
    if (inHero(el)) return;

    gsap.set(el, { opacity: 0 });

    gsap.to(el, {
      opacity: 1, duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
}

function initStatCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target   = parseFloat(el.dataset.target || 0);
    const decimals = parseInt(el.dataset.decimals || 0);
    const numEl    = el.querySelector('.num-value');
    if (!numEl) return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      onUpdate() {
        numEl.textContent = decimals > 0
          ? obj.val.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : Math.round(obj.val).toLocaleString('pt-BR');
      },
    });
  });
}

function initStepsParallax() {
  // Subtle parallax on step cards for depth
  gsap.utils.toArray('.step').forEach((el, i) => {
    gsap.to(el, {
      y: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2,
      },
    });
  });
}

function initMockupsTrack() {
  // GSAP horizontal scroll hint animation for mockups track
  const track = document.querySelector('.mockups-track');
  if (!track) return;

  ScrollTrigger.create({
    trigger: track,
    start: 'top 70%',
    once: true,
    onEnter: () => {
      gsap.fromTo(track.querySelectorAll('.mockup-card'),
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out' }
      );
    },
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   Audience switch (GSAP 3-phase crossfade)
   ───────────────────────────────────────────────────────────────────────── */
let switching = false;

function setAudience(newAud) {
  const currentAud = document.body.dataset.audience;
  if (newAud === currentAud || switching) return;
  switching = true;

  // Update nav buttons — usa data-for (data-aud causaria conflito com CSS de audience)
  document.querySelectorAll('.nav-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.for === newAud);
    btn.setAttribute('aria-pressed', btn.dataset.for === newAud);
  });

  // Phase 1: fade-out current audience (still display:block at this point)
  const outEls = [...document.querySelectorAll(`[data-aud="${currentAud}"]`)];

  gsap.to(outEls, {
    opacity: 0,
    duration: 0.18,
    ease: 'power1.in',
    onComplete() {
      // Phase 2: switch — CSS applies display:none to out, shows in
      document.body.dataset.audience = newAud;

      // Phase 3: set in-elements starting state, then animate in
      const inEls = [...document.querySelectorAll(`[data-aud="${newAud}"]`)];
      gsap.set(inEls, { opacity: 0 });
      gsap.to(inEls, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.04,
        onComplete() { switching = false; },
      });

      // Extra: stagger-animate the newly visible steps
      const newSteps = document.querySelectorAll(`#steps-${newAud === 'cliente' ? 'cliente' : 'pro'} .step`);
      gsap.fromTo(newSteps,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out', delay: 0.08 }
      );
    },
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   FAQ accordion
   ───────────────────────────────────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item    = btn.closest('.faq-item');
      const isOpen  = item.classList.contains('open');
      const answer  = item.querySelector('.faq-a');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        gsap.to(openItem.querySelector('.faq-a'), {
          maxHeight: 0, duration: 0.3, ease: 'power2.inOut',
        });
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        // Measure natural height
        const inner = answer.querySelector('.faq-a-inner');
        const h = inner.getBoundingClientRect().height + 24; // + padding
        gsap.fromTo(answer,
          { maxHeight: 0 },
          { maxHeight: h + 'px', duration: 0.38, ease: 'power3.out' }
        );
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   Nav scroll detection + smooth scroll nos links internos
   ───────────────────────────────────────────────────────────────────────── */
function initNav() {
  const nav = document.getElementById('nav');

  // Scroll detection — borda inferior
  ScrollTrigger.create({
    start: 'top -20px',
    onToggle: self => nav.classList.toggle('scrolled', self.isActive),
  });

  // Smooth scroll para links âncora com offset da nav (76px)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   Pro card stack — subtle float on scroll
   ───────────────────────────────────────────────────────────────────────── */
function initProCards() {
  const cards = document.querySelectorAll('.pcs-card');
  if (!cards.length) return;
  cards.forEach((card, i) => {
    gsap.fromTo(card,
      { y: 40 + i * 20, opacity: 0, rotate: parseFloat(card.style.transform?.match(/rotate\(([^)]+)\)/)?.[1] ?? 0) - 2 },
      {
        y: 0, opacity: 1, rotate: parseFloat(card.style.transform?.match(/rotate\(([^)]+)\)/)?.[1] ?? 0),
        duration: 0.6, delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.pro-card-stack', start: 'top 80%', once: true },
      }
    );
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   Boot — runs after DOM is ready
   ───────────────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // ── 1. Renderiza todo conteúdo dinâmico ───────────────────────────────────

  const heroPhone = document.getElementById('hero-phone');
  if (heroPhone) heroPhone.innerHTML = screenHome();

  const mockHome = document.getElementById('mock-home');
  if (mockHome) mockHome.innerHTML = screenHome();

  const mockFeed = document.getElementById('mock-feed');
  if (mockFeed) mockFeed.innerHTML = screenFeed();

  const mockMap = document.getElementById('mock-map');
  if (mockMap) mockMap.innerHTML = screenMap();

  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) renderFloatCards(heroVisual);

  renderCategories();
  renderStars();

  // ── 2. Animations ─────────────────────────────────────────────────────────
  initNav();
  initHeroEntrance();
  initScrollReveals();
  initStatCounters();
  initStepsParallax();
  initMockupsTrack();
  initFAQ();
  initProCards();

  // Trigger initial audience state (ensures nav pill is correct)
  document.body.dataset.audience = document.body.dataset.audience || 'cliente';
});
