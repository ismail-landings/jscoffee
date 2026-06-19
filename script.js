/* ══════════════════════════════════════════════
   J's coffee — interactions (shared: index + menu)
   Молодое место 2025 · Астана
   ══════════════════════════════════════════════ */
'use strict';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ─────────── MENU DATA ─────────── */
const MENU = [
  // ☕ Кофе
  { cat:'coffee', name:'Эспрессо',             price:550,  emoji:'☕', img:'1510591509098-f4fdc6d0ff04', desc:'Плотный шот свежесмолотого зерна.' },
  { cat:'coffee', name:'Американо',            price:700,  emoji:'☕', img:'1485808191679-5f86510681a2', desc:'Эспрессо с горячей водой, чистый вкус.' },
  { cat:'coffee', name:'Капучино',             price:1100, emoji:'☕', img:'1521302080334-4bebac2763a6', desc:'Эспрессо и бархатная молочная пенка.', badges:['hit'] },
  { cat:'coffee', name:'Латте',                price:1200, emoji:'🥛', img:'1541167760496-1628856ab772', desc:'Мягкий, на тёплом молоке.' },
  { cat:'coffee', name:'Флэт уайт',            price:1250, emoji:'☕', img:'1517256064527-09c73fc73e38', desc:'Двойной эспрессо и тонкий микропен.' },
  { cat:'coffee', name:'Мокко',                price:1400, emoji:'🍫', img:'1578314675249-a6910f80cc4e', desc:'Кофе, шоколад и молоко.', badges:['hit'] },

  // ✨ Авторские
  { cat:'signature', name:'Лавандовый раф',    price:1600, emoji:'💜', img:'1447933601403-0c6688de566e', desc:'Наш хит — нежный раф с ароматом лаванды.', badges:['hit'] },
  { cat:'signature', name:'Раф «Солёная карамель»', price:1600, emoji:'🍮', img:'1461023058943-07fcbe16d735', desc:'Сливочный раф с ноткой солёной карамели.', badges:['hit'] },
  { cat:'signature', name:'Кокосовый латте',   price:1500, emoji:'🥥', img:'1534778101976-62847782c213', desc:'Латте на кокосовом молоке.', badges:['veg'] },
  { cat:'signature', name:'Бамбл',             price:1500, emoji:'🍊', img:'1437418747212-8d9709afab22', desc:'Эспрессо + свежий апельсиновый фреш.', badges:['new'] },
  { cat:'signature', name:'Айс-латте «Клён-пекан»', price:1650, emoji:'🍁', img:'1559056199-641a0ac8b55e', desc:'Холодный латте с кленовым сиропом.', badges:['new'] },

  // 🍵 Чай / Матча
  { cat:'tea', name:'Матча латте',             price:1450, emoji:'🍵', img:'1536256263959-770b48d82b0a', desc:'Настоящая японская матча на молоке.', badges:['hit'] },
  { cat:'tea', name:'Айс матча',               price:1500, emoji:'🧊', img:'1515823662972-da6a2e4d3002', desc:'Освежающая холодная матча со льдом.', badges:['new'] },
  { cat:'tea', name:'Матча на кокосе',         price:1550, emoji:'🥥', img:'1542990253-0d0f5be5f0ed', desc:'Матча на кокосовом молоке.', badges:['veg'] },
  { cat:'tea', name:'Облепиховый чай',         price:1300, emoji:'🫖', img:'1558160074-4d7d8bdf4256', desc:'Согревающий чайник с облепихой.' },
  { cat:'tea', name:'Имбирный чай',            price:1300, emoji:'🫚', img:'1597318181409-cf64d0b5d8a2', desc:'С имбирём, мёдом и лимоном.' },

  // 🧋 Холодное / боба
  { cat:'cold', name:'Bubble tea «Тайфун»',    price:1700, emoji:'🧋', img:'1558857563-b371033873b8', desc:'Молочный чай с тапиокой.', badges:['hit'] },
  { cat:'cold', name:'Bubble tea «Таро»',      price:1700, emoji:'🧋', img:'1627989580309-bfaf3e58af6f', desc:'Сливочный таро с жемчугом.', badges:['new'] },
  { cat:'cold', name:'Лимонад «Цитрус-базилик»', price:1300, emoji:'🍋', img:'1525385133512-2f3bdd039054', desc:'Освежающий, чуть пряный.', badges:['veg'] },
  { cat:'cold', name:'Лимонад «Маракуйя»',     price:1300, emoji:'🥤', img:'1621263764928-df1444c5e859', desc:'Тропический, кисло-сладкий.', badges:['veg'] },
  { cat:'cold', name:'Молочный коктейль',      price:1500, emoji:'🥤', img:'1572490122747-3968b75cc699', desc:'Густой милкшейк на выбор.' },
  { cat:'cold', name:'Горячий шоколад',        price:1300, emoji:'🍫', img:'1517578239113-b03992dcdd25', desc:'Бельгийский шоколад, тягучий.' },

  // 🥐 Еда / завтраки
  { cat:'food', name:'Сырники со сметаной',    price:1900, emoji:'🥞', img:'1467003909585-2f8a72700288', desc:'С домашним джемом и сметаной.', badges:['hit'] },
  { cat:'food', name:'Гранола с йогуртом',     price:1700, emoji:'🥣', img:'1525351484163-7529414344d8', desc:'С ягодами и мёдом.', badges:['veg'] },
  { cat:'food', name:'Авокадо-тост',           price:2200, emoji:'🥑', img:'1484723091739-30a097e8f929', desc:'Тост, авокадо и яйцо пашот.', badges:['hit'] },
  { cat:'food', name:'Боул с курицей терияки', price:2600, emoji:'🍱', img:'1546069901-ba9599a7e63c', desc:'Рис, курица, овощи, кунжут.', badges:['new'] },
  { cat:'food', name:'Сэндвич с индейкой',     price:1900, emoji:'🥪', img:'1525755662778-989d0524087e', desc:'Индейка, сыр, свежие овощи.' },

  // 🍰 Десерты
  { cat:'dessert', name:'Чизкейк Нью-Йорк',    price:1600, emoji:'🍰', img:'1533134242443-d4fd215305ad', desc:'Классический, нежно-сливочный.', badges:['hit'] },
  { cat:'dessert', name:'Медовик',             price:1500, emoji:'🍯', img:'1612203985729-70726954388c', desc:'Тонкие коржи и крем.' },
  { cat:'dessert', name:'Брауни',              price:1300, emoji:'🍫', img:'1606313564200-e75d5e30476c', desc:'Влажный шоколадный брауни.' },
  { cat:'dessert', name:'Круассан миндальный', price:1100, emoji:'🥐', img:'1558961363-fa8fdf82db35', desc:'Слоёный, с миндальным кремом.', badges:['new'] },
];

const CATEGORIES = [
  { id:'all',       label:'Всё',           emoji:'✦' },
  { id:'coffee',    label:'Кофе',          emoji:'☕' },
  { id:'signature', label:'Авторские',     emoji:'✨' },
  { id:'tea',       label:'Чай / матча',   emoji:'🍵' },
  { id:'cold',      label:'Холодное / боба', emoji:'🧋' },
  { id:'food',      label:'Еда / завтраки', emoji:'🥐' },
  { id:'dessert',   label:'Десерты',       emoji:'🍰' },
];

const BADGE_META = {
  hit: { cls:'chip--hit', text:'хит' },
  new: { cls:'chip--new', text:'новинка' },
  veg: { cls:'chip--veg', text:'веган' },
};

const imgURL = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=520&q=70`;
function priceFmt(p){ return p.toLocaleString('ru-RU') + ' ₸'; }

function cardHTML(item, i){
  const badges = (item.badges || [])
    .map(b => `<span class="chip ${BADGE_META[b].cls}">${BADGE_META[b].text}</span>`).join('');
  const delay = Math.min(i * 0.04, 0.5);
  return `
    <article class="mcard" style="animation-delay:${delay}s">
      <div class="mcard__photo">
        <span class="mcard__ph-fallback" aria-hidden="true">${item.emoji}</span>
        ${item.img ? `<img src="${imgURL(item.img)}" alt="${item.name}" loading="lazy" onerror="this.remove()">` : ''}
        ${badges ? `<div class="mcard__badges">${badges}</div>` : ''}
        <span class="mcard__price">${priceFmt(item.price)}</span>
      </div>
      <div class="mcard__info">
        <h3 class="mcard__name">${item.name}</h3>
        <p class="mcard__desc">${item.desc}</p>
      </div>
    </article>`;
}

/* ─────────── FULL MENU (menu.html) ─────────── */
const grid   = document.getElementById('menuGrid');
const tabsEl  = document.getElementById('menuTabs');
const search = document.getElementById('menuSearch');
const empty  = document.getElementById('menuEmpty');

if(grid && tabsEl && search){
  let activeCat = 'all';

  tabsEl.innerHTML = CATEGORIES.map(c =>
    `<button class="menu__tab${c.id==='all'?' active':''}" role="tab" data-cat="${c.id}">
       <span aria-hidden="true">${c.emoji}</span> ${c.label}
     </button>`
  ).join('');

  function renderMenu(){
    const q = search.value.trim().toLowerCase();
    const list = MENU.filter(it => {
      const okCat = activeCat === 'all' || it.cat === activeCat;
      const okQ   = !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q);
      return okCat && okQ;
    });
    grid.innerHTML = list.map(cardHTML).join('');
    if(empty) empty.hidden = list.length > 0;
  }
  renderMenu();

  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.menu__tab');
    if(!btn) return;
    activeCat = btn.dataset.cat;
    tabsEl.querySelectorAll('.menu__tab').forEach(t => t.classList.toggle('active', t === btn));
    renderMenu();
  });

  let searchTimer;
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderMenu, 120);
  });
}

/* ─────────── MENU TEASER (index.html) ─────────── */
const teaser = document.getElementById('menuTeaser');
if(teaser){
  const featured = MENU.filter(it => (it.badges || []).includes('hit')).slice(0, 6);
  teaser.innerHTML = featured.map(cardHTML).join('');
}

/* ─────────── PRELOADER ─────────── */
window.addEventListener('load', () => {
  document.getElementById('preloader')?.classList.add('done');
});
setTimeout(() => document.getElementById('preloader')?.classList.add('done'), 3000);

/* ─────────── REVEAL ON SCROLL ─────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold:0.12, rootMargin:'0px 0px -7% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ─────────── ANIMATED COUNTERS ─────────── */
function animateCount(el){
  const target   = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix   = el.dataset.suffix || '';
  const isYear   = el.dataset.count === '2025';
  const fmt = v => {
    if(isYear) return Math.round(v).toString() + suffix; // no thousands separator for a year
    return (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('ru-RU')) + suffix;
  };
  if(reduceMotion){ el.textContent = fmt(target); return; }
  const dur = 1600, t0 = performance.now();
  function step(now){
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased);
    if(p < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target);
  }
  requestAnimationFrame(step);
}
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){ animateCount(en.target); countIO.unobserve(en.target); }
  });
}, { threshold:0.5 });
document.querySelectorAll('.stat__num').forEach(el => countIO.observe(el));

/* ─────────── HEADER + SCROLL SPY ─────────── */
const header = document.getElementById('header');
const navLinks = [...document.querySelectorAll('.nav__link')];
const sections = navLinks.map(l => {
  const href = l.getAttribute('href');
  return href && href.startsWith('#') ? document.querySelector(href) : null;
}).filter(Boolean);
const totop = document.getElementById('totop');

function onScroll(){
  const y = window.scrollY;
  if(header) header.classList.toggle('scrolled', y > 20);
  if(totop) totop.classList.toggle('show', y > 700);

  if(sections.length){
    let current = sections[0];
    for(const s of sections){ if(s.offsetTop - 130 <= y) current = s; }
    navLinks.forEach(l => l.classList.toggle('active', current && l.getAttribute('href') === '#' + current.id));
  }
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

if(totop) totop.addEventListener('click', () => window.scrollTo({ top:0, behavior:reduceMotion?'auto':'smooth' }));

/* ─────────── MOBILE NAV ─────────── */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if(burger && nav){
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.addEventListener('click', e => { if(e.target.closest('.nav__link')) closeNav(); });
}

/* ─────────── HERO PARALLAX (blobs) ─────────── */
const blobs = document.querySelectorAll('.hero .blob');
if(blobs.length && !reduceMotion){
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    blobs.forEach((b, i) => { b.style.transform = `translateY(${y * (0.06 + i*0.04)}px)`; });
  }, { passive:true });
}

/* ─────────── POINTER SPOTLIGHT (cards) ─────────── */
if(isFinePointer && !reduceMotion){
  document.querySelectorAll('[data-spotlight]').forEach(group => {
    group.addEventListener('pointermove', e => {
      const card = e.target.closest('.feature,.mcard,.review');
      if(!card || !group.contains(card)) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ─────────── MAGNETIC BUTTONS ─────────── */
if(isFinePointer && !reduceMotion){
  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    const strength = 0.32;
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) * strength;
      const y = (e.clientY - r.top - r.height/2) * strength;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

/* ─────────── HERO CARD TILT ─────────── */
const tiltCard = document.querySelector('[data-tilt]');
if(tiltCard && isFinePointer && !reduceMotion){
  const wrap = tiltCard.parentElement;
  wrap.addEventListener('pointermove', e => {
    const r = tiltCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltCard.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`;
  });
  wrap.addEventListener('pointerleave', () => { tiltCard.style.transform = ''; });
}

/* ─────────── IMAGE FALLBACK (offline-safe) ─────────── */
const heroImg = document.querySelector('.herocard__media img');
if(heroImg) heroImg.addEventListener('error', () => heroImg.remove());

document.querySelectorAll('.gallery__item img').forEach(img => {
  img.addEventListener('error', () => {
    const fig = img.closest('.gallery__item');
    img.remove();
    const cap = fig.querySelector('figcaption');
    if(cap){ cap.style.opacity = 1; cap.style.transform = 'none'; }
  });
});

/* ─────────── YEAR ─────────── */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();
