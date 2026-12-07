// Сайт, который хочется листать. Один модуль, без сборки.
// Цикл прокрутки и drive() — паттерн engine.md из scrolltide/ai-studio-skill (MIT).
import Lenis from './vendor/lenis.js';
import * as hairline from './vendor/hairline.js';

const doc = document.documentElement;
doc.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
const REDUCED = reducedMQ.matches;
const coarse = matchMedia('(hover: none)').matches;
// Safari и все браузеры iOS (у них один движок WebKit): navigator.vendor у них всегда Apple
const IS_WEBKIT = navigator.vendor === 'Apple Computer, Inc.';

/* ---------- Данные о репозиториях (README и GitHub, 06.12.2026) ---------- */
const REPOS = {
  transitions: {
    scene: 'Set 01 · 22:00', name: 'Jakubantalik/transitions.dev', url: 'https://github.com/Jakubantalik/transitions.dev', stars: 6715,
    license: 'своя лицензия: свободно в любых проектах, нельзя перепродавать как библиотеку; CLI и Refine под MIT',
    what: 'Коллекция из 43+ продуманных переходов интерфейса и навык для агента: меню, смена экранов, кнопки и модальные окна двигаются так, как будто их делал моушн-дизайнер. У каждого перехода готовый CSS с защитой prefers-reduced-motion.',
    cmd: 'npx transitions-dev add modal\nnpx skills add Jakubantalik/transitions.dev',
    kind: 'lib', badge: 'Подключён CSS библиотеки',
    here: 'Десять бесплатных переходов скачаны их CLI (npx transitions-dev add …) и лежат без изменений в transitions.css: вкладки, счётчик, смена текста, появление текста, меню, галочка, лайк, тряска поля, тост и модальное окно, в котором вы это читаете. Свои у страницы только цвета, через их CSS-переменные.',
    short: 'Панель приложения и карточка «Как это сделано»',
  },
  scrolltide: {
    scene: 'Set 02 · 23:00', name: 'scrolltide/ai-studio-skill', url: 'https://github.com/scrolltide/ai-studio-skill', stars: 651,
    license: 'MIT для навыка и паттернов; сборки из library/ — © Scrolltide',
    what: 'Бесплатный навык для Claude, с которым сайт «играет» при прокрутке: камера едет за скроллом, слои параллакса расходятся, линия рисует сама себя. Основан на исходниках настоящих сборок Scrolltide; результат проверяется скриншотами в контрольных точках на компьютере и телефоне.',
    cmd: '/plugin marketplace add scrolltide/ai-studio-skill\n/plugin install ai-studio@scrolltide',
    kind: 'skill', badge: 'Код паттернов навыка (MIT)',
    here: 'Из patterns/ взяты engine.md (один цикл requestAnimationFrame с Lenis и функция drive), layers.md (слои с разной скоростью, заголовок внутри стопки) и drawn.md (путь из четырёх участков с бегунком). Межтитры между сценами работают на том же drive. Картинку слоёв я нарисовал в SVG, сборки из library/ не использовались. Страница проверена их скриптом scrollshot.mjs в точках 0, 25, 50, 75 и 100%.',
    short: 'Слоёная сцена, путь, межтитры и проверка scrollshot',
  },
  oilmotion: {
    scene: 'Set 03 · 00:00', name: 'oil-oil/oil-motion', url: 'https://github.com/oil-oil/oil-motion', stars: 3233,
    license: 'MIT',
    what: 'Навык для Claude Code и Codex, который делает анимации, послушные скроллу и мышке: продумывает движение, генерирует непрерывный ролик, чистит кадры, выбирает формат доставки и подключает его к странице. Инструмент для главного момента, а не для каждой кнопки.',
    cmd: 'npx skills add oil-oil/oil-motion',
    kind: 'skill', badge: 'Скрипты навыка',
    here: 'Ролик проигрывателя сгенерирован из стартового кадра (8 секунд, 193 кадра). Дальше по маршруту навыка: motion_budget.py выбрал доставку baked-video и контроллер frame-scrub, compile_scroll_video.py собрал версии для компьютера и телефона, где каждый кадр ключевой. Прокрутка переводится в номер кадра и в currentTime, как описано в references/baked-video.md. Сам ролик сгенерирован не их генератором (навык ходит в MiniMax со своим ключом), а встроенным.',
    short: 'Проигрыватель, который разбирается по скроллу',
  },
  iap: {
    scene: 'Set 04 · 01:00', name: 'antfu/img-auto-parallax', url: 'https://github.com/antfu/img-auto-parallax', stars: 915,
    license: 'MIT; модель глубины — Apache-2.0',
    what: 'Веб-компонент вместо тега img: обычное фото получает глубину и параллакс, всё считается прямо на устройстве. Вставляется вместо обычной картинки; карту глубины можно посчитать заранее, тогда браузеру не нужна модель.',
    cmd: 'pnpm add img-auto-parallax\nimport "img-auto-parallax/define"',
    kind: 'lib', badge: 'Подключена библиотека',
    here: 'npm-пакет img-auto-parallax 0.3.2 собран esbuild в vendor/iap. Карты глубины трёх фото посчитаны командой npx img-auto-parallax-build precompute (Depth Anything v2), поэтому эффект работает и без WebGPU, через WebGL. Фото сгенерированы для этой страницы.',
    short: 'Три объёмных фото и карта глубины',
  },
  hairline: {
    scene: 'Set 05 · 02:00', name: 'lucasmarkes/hairline', url: 'https://github.com/lucasmarkes/hairline', stars: 4547,
    license: 'MIT',
    what: 'Тридцать три тонкие изометрические фигуры, которые отвечают курсору. Живая графика вместо стоковых картинок: без зависимостей, для React и для любого сайта.',
    cmd: 'npm i @lucasmarkes/hairline',
    kind: 'lib', badge: 'Подключена библиотека',
    here: 'npm-пакет @lucasmarkes/hairline 0.5.1: шесть фигур вызваны функциями пакета, intensity и play меняются через figure.update(), подписи приходят из onRead. Цвета заданы их CSS-переменными под светлую и тёмную темы.',
    short: 'Шесть живых фигур',
  },
  icons: {
    scene: 'Set 06 · 03:00', name: 'sergiobanhos/generate-icons', url: 'https://github.com/sergiobanhos/generate-icons', stars: 257,
    license: 'MIT; нарисованные иконки принадлежат вам',
    what: 'Навык, который рисует собственный набор иконок под стиль вашего сайта вместо одинаковых для всех. Сначала читает дизайн-систему и показывает пробу, потом рисует весь набор. Выгружает для React, Vue, Svelte, React Native и в SVG.',
    cmd: 'git clone https://github.com/sergiobanhos/generate-icons ~/.claude/skills/generate-icons',
    kind: 'skill', badge: 'Скрипты навыка',
    here: 'По шагам SKILL.md: стиль записан в icon-style.json с обоснованиями, 22 иконки нарисованы вручную в icons.json, затем validate.py --strict (0 ошибок, 0 предупреждений) и build.py --framework svg выдали sprite.svg, icons.css с состояниями и тёмной темой, отдельные SVG и catalog.html. Эти иконки стоят по всей странице.',
    short: 'Все 22 иконки страницы',
  },
  unprompted: {
    scene: 'Set 07 · 04:00', name: 'mocasus/unprompted', url: 'https://github.com/mocasus/unprompted', stars: 684,
    license: 'MIT',
    what: 'Фильтр против ИИ-шаблонности: задаёт сайту арт-дирекцию по архетипу, проверяет вёрстку по правилам и сам исправляет найденное. Есть MCP-сервер и экспорт в Tailwind v4 и shadcn. В версии 4.3 семь архетипов и 67 проверок.',
    cmd: 'npx github:mocasus/unprompted audit ./src --strict',
    kind: 'cli', badge: 'CLI запущен на странице',
    here: 'Направление страницы записано в DESIGN.md (каркас из init-design --archetype press, адаптирован под Лабораторию) и проверено validate-design. Затем audit прогнан по пяти файлам страницы. Первый прогон дал 3 ошибки и 13 предупреждений (оценка 12 из 100): ссылка без имени, 100vh, четыре размытия фона, 14 размеров шрифта, отступы вне шкалы, градиентная SVG. Это исправлено. Оставшееся помечено отказами с причиной в самом коде (@unprompted-waive). Строгий режим отказы не принимает, поэтому в нём страница не проходит, и это честно. Отчёт ниже показан как есть. Левая половина сравнения нарочно собрана из шаблонов, которые описаны в их README; палитры архетипов взяты оттуда же.',
    short: 'До и после, семь архетипов и отчёт audit',
  },
  designtaste: {
    scene: 'Set 08 · 05:00', name: 'ethanplusai/designtaste', url: 'https://github.com/ethanplusai/designtaste', stars: 125,
    license: 'MIT',
    what: 'Галерея отобранных красивых сайтов и открытый MCP-сервер к ней без ключей: агент сам ищет референсы, смотрит скриншоты и собирает мудборды, которыми можно поделиться.',
    cmd: 'claude mcp add --transport http designtaste https://designtaste.wtf/api/mcp/',
    kind: 'mcp', badge: 'Данные из MCP-сервера',
    here: 'Карточки получены 06.12.2026 прямыми вызовами их MCP-сервера: list_categories (281 сайт) и search_sites по тегам Motion, Editorial и категории Experimental. Снимок лежит в designtaste.json, скриншоты подгружаются с designtaste.wtf. Мудборд хранится только в вашем браузере; общий список с ID dt_… страница не создаёт.',
    short: 'Мудборд из 32 сайтов',
  },
};
const ORDER = ['transitions', 'scrolltide', 'oilmotion', 'iap', 'hairline', 'icons', 'unprompted', 'designtaste'];
const fmtStars = (n) => n.toLocaleString('ru-RU');

/* ---------- Тема: система, светлая, тёмная ---------- */
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const themeListeners = new Set();
function storedTheme() { try { return localStorage.getItem('lab-theme'); } catch { return null; } }
function applyTheme(choice) {
  if (choice === 'light' || choice === 'dark') doc.dataset.theme = choice; else delete doc.dataset.theme;
  const scheme = choice === 'dark' || (choice !== 'light' && darkMQ.matches) ? 'dark' : 'light';
  doc.dataset.scheme = scheme;
  doc.setAttribute('data-lab-scheme', scheme);
  $$('[data-set-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === (choice === 'light' || choice === 'dark' ? choice : 'system'))));
  themeListeners.forEach((fn) => fn(scheme));
}
$$('[data-set-theme]').forEach((b) => b.addEventListener('click', () => {
  const t = b.dataset.setTheme;
  try { if (t === 'system') localStorage.removeItem('lab-theme'); else localStorage.setItem('lab-theme', t); } catch {}
  applyTheme(t);
}));
darkMQ.addEventListener('change', () => applyTheme(storedTheme()));
applyTheme(storedTheme());

/* ---------- Движок прокрутки (scrolltide engine.md) ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const range = (v, a, b) => clamp((v - a) / (b - a));
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
const smoothstep = (t) => t * t * (3 - 2 * t);
const subscribers = new Set();
let lenis = null;
if (!REDUCED) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
function loop(time) { lenis?.raf(time); subscribers.forEach((fn) => fn(time)); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
const onFrame = (fn) => { subscribers.add(fn); return () => subscribers.delete(fn); };
const barH = () => parseFloat(getComputedStyle(doc).getPropertyValue('--lab-bar-h')) || 56;
// Высоту кадра берём у самого прикреплённого блока (100svh): в Safari на iPhone innerHeight
// меняется, когда прячется адресная строка, а svh нет, и прогресс сцены «убегал» вперёд.
const pinEls = new WeakMap();
function pinProgress(el) {
  const rect = el.getBoundingClientRect();
  if (!pinEls.has(el)) pinEls.set(el, el.querySelector('.stage__pin, .cut__pin'));
  const pin = pinEls.get(el);
  const vh = (pin && pin.clientHeight) || window.innerHeight - barH();
  return { p: clamp(-(rect.top - barH()) / Math.max(1, rect.height - vh)), rect, vh };
}
function drive(section, render) {
  let last = -1;
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    if (Math.abs(p - last) < 0.00005) return;
    last = p; render(p, rect, vh);
  });
}
function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (el == null) return;
  if (lenis) lenis.scrollTo(el, { offset: -barH(), duration: 1.4, ...opts });
  else if (typeof el === 'number') window.scrollTo({ top: el });
  else el.scrollIntoView();
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href').length < 2) return;
  const t = document.querySelector(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault(); stopTour(); scrollToTarget(t);
  history.replaceState(null, '', a.getAttribute('href'));
});

/* ---------- Появление заголовков (transitions.dev: Texts reveal) ---------- */
const heroBlocks = $$('.hero .t-stagger');
requestAnimationFrame(() => heroBlocks.forEach((b) => b.classList.add('is-shown')));
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.remove('is-hiding'); en.target.classList.add('is-shown'); }
  });
}, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------- Межтитры: круглая шторка по скроллу ---------- */
$$('[data-cut]').forEach((cut) => {
  const plate = $('.cut__plate', cut);
  if (REDUCED) { plate.style.setProperty('--r', '1'); return; }
  drive(cut, (p) => {
    const open = easeOutCubic(range(p, 0.0, 0.45));
    const close = range(p, 0.7, 1);
    plate.style.setProperty('--r', (open * (1 - close * 0.999)).toFixed(4));
    plate.style.opacity = String(1 - smoothstep(close) * 0.2);
  });
});

/* ---------- Лента сцен, прогресс и таймкод ---------- */
const reel = $('.reel');
const chapterLinks = $$('.reel__list a');
const chapterTargets = chapterLinks.map((a) => document.querySelector(a.getAttribute('href')));
const tc = $('[data-tc]'); const tcScene = $('[data-tc-scene]');
let lastChapter = -1;
const tocLinks = $$('.toc a');
onFrame(() => {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const y = window.scrollY; const p = clamp(y / max);
  reel.style.setProperty('--p', p.toFixed(4));
  const secs = Math.round(p * 300); // условный хронометраж «фильма» — 5 минут
  tc.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  let ch = 0;
  chapterTargets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * 0.5) ch = i; });
  if (ch !== lastChapter) {
    lastChapter = ch;
    chapterLinks.forEach((a, i) => a.setAttribute('aria-current', String(i === ch)));
    tcScene.textContent = `set ${String(ch).padStart(2, '0')}`;
    doc.dataset.chapter = String(ch);
    tocLinks.forEach((a, i) => a.setAttribute('aria-current', String(i === ch - 1)));
  }
});

/* ---------- Линии за курсором ---------- */
const canvas = $('#trail');
const ctx = canvas.getContext('2d');
const LINES = 5, PTS = 26;
let dpr = 1, W = 0, H = 0;
const lines = Array.from({ length: LINES }, (_, i) => ({ pts: Array.from({ length: PTS }, () => ({ x: -100, y: -100 })), k: 0.32 - i * 0.04, off: (i - (LINES - 1) / 2) * 7 }));
const pointer = { x: innerWidth * 0.6, y: innerHeight * 0.45, active: false, last: 0 };
let linesOn = !REDUCED;
function sizeCanvas() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
sizeCanvas(); addEventListener('resize', sizeCanvas);
function setPointer(x, y) { pointer.x = x; pointer.y = y; pointer.active = true; pointer.last = performance.now(); }
addEventListener('pointermove', (e) => setPointer(e.clientX, e.clientY), { passive: true });
addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) setPointer(t.clientX, t.clientY); }, { passive: true });
const heroEl = $('#top');
let lineColor = '#24613e';
const trailColor = () => { const cs = getComputedStyle(doc); return (cs.getPropertyValue('--trail') || cs.getPropertyValue('--accent')).trim() || '#24613e'; };
themeListeners.add(() => { lineColor = trailColor(); });
lineColor = trailColor();
let fade = 0;
onFrame((time) => {
  if (!linesOn) return;
  const idle = performance.now() - pointer.last > 2200;
  const heroVisible = heroEl.getBoundingClientRect().bottom > 0;
  let tx = pointer.x, ty = pointer.y;
  if (idle && heroVisible) { // автопоказ: фигура Лиссажу, когда никто не водит
    const t = time / 1000;
    tx = W * (0.62 + 0.26 * Math.sin(t * 0.7)); ty = H * (0.5 + 0.22 * Math.sin(t * 1.1 + 0.6));
  }
  const target = idle && !heroVisible ? 0 : 1;
  fade += (target - fade) * 0.06;
  ctx.clearRect(0, 0, W, H);
  if (fade < 0.01) return;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  lines.forEach((ln, li) => {
    const p = ln.pts;
    p[0].x += (tx + ln.off - p[0].x) * ln.k; p[0].y += (ty + ln.off * 0.6 - p[0].y) * ln.k;
    for (let i = 1; i < PTS; i++) { p[i].x += (p[i - 1].x - p[i].x) * 0.42; p[i].y += (p[i - 1].y - p[i].y) * 0.42; }
    ctx.beginPath(); ctx.moveTo(p[0].x, p[0].y);
    for (let i = 1; i < PTS - 1; i++) { const mx = (p[i].x + p[i + 1].x) / 2, my = (p[i].y + p[i + 1].y) / 2; ctx.quadraticCurveTo(p[i].x, p[i].y, mx, my); }
    ctx.strokeStyle = lineColor; ctx.globalAlpha = fade * (li === 2 ? 0.9 : 0.4); ctx.lineWidth = li === 2 ? 1.6 : 0.9;
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
});
const linesBtn = $('[data-lines]');
function setLines(on) { linesOn = on; doc.dataset.lines = on ? 'on' : 'off'; linesBtn.setAttribute('aria-pressed', String(on)); if (!on) ctx.clearRect(0, 0, W, H); }
setLines(linesOn);
linesBtn.addEventListener('click', () => setLines(!linesOn));

/* ---------- Автопрокрутка ---------- */
let touring = false, tourStop = null;
function setTourUI(on) {
  $$('[data-tour]').forEach((b) => { b.setAttribute('aria-pressed', String(on)); const u = $('use', b); if (u) u.setAttribute('href', `icons/sprite.svg#${on ? 'pause' : 'play'}`); const l = $('.tool__label, span', b); if (l) l.textContent = on ? 'Пауза' : 'Автопрокрутка'; });
}
function startTour() {
  touring = true; setTourUI(true);
  const speed = innerHeight / 3.2; // px в секунду
  let prev = performance.now(); let y = window.scrollY;
  tourStop = onFrame((t) => {
    const dt = Math.min(0.05, (t - prev) / 1000); prev = t;
    y += speed * dt;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (y >= max) { y = max; stopTour(); }
    if (lenis) lenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
  });
}
function stopTour() { if (!touring) return; touring = false; tourStop?.(); setTourUI(false); }
$$('[data-tour]').forEach((b) => b.addEventListener('click', () => (touring ? stopTour() : startTour())));
['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, (e) => { if (ev === 'keydown' && e.target.closest?.('button')) return; stopTour(); }, { passive: true }));

/* ---------- Сцена 01: transitions.dev ---------- */
const app = $('#app');
const cssMs = (name, fb) => { const v = parseFloat(getComputedStyle(doc).getPropertyValue(name)); return Number.isFinite(v) ? v : fb; };
const LISTS = {
  all: ORDER,
  motion: ['transitions', 'scrolltide', 'oilmotion', 'hairline'],
  photo: ['iap'],
  style: ['icons', 'unprompted', 'designtaste'],
};
const word = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'репозиторий' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'репозитория' : 'репозиториев');
const listEl = $('[data-list]');
function renderList(key) {
  const items = LISTS[key];
  listEl.classList.remove('is-shown'); listEl.classList.add('is-hiding');
  setTimeout(() => {
    listEl.innerHTML = items.map((k, i) => `<li class="t-stagger-line t-stagger-line--${Math.min(5, i + 1)}"><b>${REPOS[k].name.split('/')[1]}</b><span>${REPOS[k].short}</span></li>`).join('');
    listEl.classList.remove('is-hiding'); void listEl.offsetHeight; listEl.classList.add('is-shown');
  }, 200);
}
const countEl = $('[data-count]');
function setDigits(str) {
  countEl.classList.remove('is-animating'); countEl.replaceChildren();
  const chars = str.split('');
  chars.forEach((ch, i) => { const s = document.createElement('span'); s.className = 't-digit'; s.textContent = ch; if (chars.length > 1 && i === chars.length - 2) s.dataset.stagger = '1'; else if (i === chars.length - 1 && chars.length > 1) s.dataset.stagger = '2'; countEl.appendChild(s); });
  void countEl.offsetHeight; countEl.classList.add('is-animating');
}
function swapText(el, next) {
  const dur = cssMs('--text-swap-dur', 150);
  el.classList.add('is-exit');
  setTimeout(() => { el.textContent = next; el.classList.remove('is-exit'); el.classList.add('is-enter-start'); void el.offsetHeight; el.classList.remove('is-enter-start'); }, app.dataset.motion === 'off' ? 0 : dur);
}
const tabsBar = $('.app__tabs'); const pill = $('.t-tabs-pill', tabsBar); const tabs = $$('.t-tab', tabsBar);
function movePill(bar, pillEl, tab, animate) {
  if (!animate) { const prev = pillEl.style.transition; pillEl.style.transition = 'none'; pillEl.style.transform = `translateX(${tab.offsetLeft}px)`; pillEl.style.width = `${tab.offsetWidth}px`; void pillEl.offsetWidth; pillEl.style.transition = prev; }
  else { pillEl.style.transform = `translateX(${tab.offsetLeft}px)`; pillEl.style.width = `${tab.offsetWidth}px`; }
}
const countWord = $('[data-count-word]');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
  movePill(tabsBar, pill, tab, true);
  const n = LISTS[tab.dataset.tab].length;
  setDigits(String(n)); swapText(countWord, word(n)); renderList(tab.dataset.tab);
}));
requestAnimationFrame(() => movePill(tabsBar, pill, tabs[0], false));
addEventListener('resize', () => { movePill(tabsBar, pill, tabs.find((t) => t.getAttribute('aria-selected') === 'true'), false); });
listEl.innerHTML = LISTS.all.map((k, i) => `<li class="t-stagger-line t-stagger-line--${Math.min(5, i + 1)}"><b>${REPOS[k].name.split('/')[1]}</b><span>${REPOS[k].short}</span></li>`).join('');

const dropdown = $('.app__dropdown'); const menuBtn = $('[data-menu-btn]');
function openDropdown() { dropdown.classList.remove('is-closing'); dropdown.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true'); }
function closeDropdown() { if (!dropdown.classList.contains('is-open')) return; dropdown.classList.remove('is-open'); dropdown.classList.add('is-closing'); menuBtn.setAttribute('aria-expanded', 'false'); setTimeout(() => dropdown.classList.remove('is-closing'), cssMs('--dropdown-close-dur', 150)); }
menuBtn.addEventListener('click', (e) => { e.stopPropagation(); dropdown.classList.contains('is-open') ? closeDropdown() : openDropdown(); });
// pointerdown вместо одного click: на iPhone тап по пустому месту не отправляет click в document
const outsideClose = (e) => { if (!e.target.closest('.app__menu')) closeDropdown(); };
document.addEventListener('click', outsideClose);
document.addEventListener('pointerdown', outsideClose, { passive: true });

const toast = $('.app__toast'); const toastText = $('[data-toast-text]'); let toastTimer = 0;
function showToast(text) { toastText.textContent = text; toast.classList.add('is-open'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-open'), 2200); }
$('[data-toast-test]').addEventListener('click', () => { closeDropdown(); showToast('Уведомление выехало снизу'); });
$('[data-copy-link]').addEventListener('click', async () => { closeDropdown(); try { await navigator.clipboard.writeText(location.href.split('#')[0]); showToast('Ссылка скопирована'); } catch { showToast('Не удалось скопировать'); } });

const saveBtn = $('[data-save]'); const saveText = $('[data-save-text]'); const check = $('.t-success-check', saveBtn); let saved = false;
saveBtn.addEventListener('click', () => {
  if (saved) { saved = false; check.setAttribute('data-state', 'out'); swapText(saveText, 'Сохранить подборку'); return; }
  swapText(saveText, 'Сохраняю…');
  setTimeout(() => { saved = true; check.setAttribute('data-state', 'out'); void check.offsetWidth; check.setAttribute('data-state', 'in'); swapText(saveText, 'Сохранено'); showToast('Подборка сохранена'); }, 700);
});
const likeBtn = $('[data-like]');
likeBtn.addEventListener('click', () => {
  const liked = likeBtn.dataset.liked !== 'true';
  likeBtn.dataset.liked = String(liked); likeBtn.setAttribute('aria-pressed', String(liked));
  if (!liked) return;
  $$('.t-like-particles i', likeBtn).forEach((dot, i) => {
    const a = (i / 8) * Math.PI * 2 + Math.random() * 0.5; const d = 16 + Math.random() * 12;
    dot.style.setProperty('--px', `${Math.cos(a) * d}px`); dot.style.setProperty('--py', `${Math.sin(a) * d}px`);
    dot.style.setProperty('--pdur', `${500 + Math.random() * 250}ms`); dot.style.setProperty('--pdelay', `${Math.random() * 60}ms`); dot.style.setProperty('--psize', (0.8 + Math.random() * 0.8).toFixed(2));
  });
  likeBtn.classList.remove('is-bursting'); void likeBtn.offsetWidth; likeBtn.classList.add('is-bursting');
  setTimeout(() => likeBtn.classList.remove('is-bursting'), 900);
});
const form = $('[data-check]'); const wrap = $('.t-input-wrap', form); const inputBox = $('.t-input', form); const inputEl = $('input', form);
function showError() {
  wrap.classList.add('is-error'); inputBox.classList.add('is-error');
  inputBox.classList.remove('is-shaking'); void inputBox.offsetWidth; inputBox.classList.add('is-shaking');
  const shakeMs = cssMs('--shake-dur-a', 80) * 2 + cssMs('--shake-dur-b', 60) * 2;
  setTimeout(() => inputBox.classList.remove('is-shaking'), shakeMs + 20);
  clearTimeout(wrap._t); wrap._t = setTimeout(() => { wrap.classList.remove('is-error'); inputBox.classList.remove('is-error'); }, shakeMs + cssMs('--revert-hold', 3000));
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = inputEl.value.trim().replace(/^https?:\/\//, '');
  if (/^github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(v)) { wrap.classList.remove('is-error'); inputBox.classList.remove('is-error'); showToast('Ссылка в порядке'); }
  else showError();
});
inputEl.addEventListener('input', () => { clearTimeout(wrap._t); wrap.classList.remove('is-error'); inputBox.classList.remove('is-error'); });
$$('[data-motion-set]').forEach((b) => b.addEventListener('click', () => {
  app.dataset.motion = b.dataset.motionSet;
  $$('[data-motion-set]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));

/* ---------- Сцена 02: слоёная сцена и путь (layers.md + drawn.md) ---------- */
{
  const stage = $('#stage-layers');
  const L = Object.fromEntries($$('[data-layer]', stage).map((el) => [el.dataset.layer, el]));
  const title = $('.stage-title', stage);
  const legs = $$('.legs path', stage); const rider = $('.rider', stage);
  const frameEl = $('[data-frame]', stage); const pctEl = $('[data-pct]', stage);
  const checks = $$('[data-check]', stage);
  const stepN = $('[data-step-n]', stage), stepT = $('[data-step-t]', stage), stepB = $('[data-step-b]', stage);
  const STEPS = [
    ['Бриф и один главный момент', 'Навык начинает с брифа и называет одним предложением, что сделает прокрутка.'],
    ['Стартовая сборка с полки', 'Берёт ближайшую из девяти бесплатных сборок и сначала запускает её как есть.'],
    ['Свои слова, цвета и медиа', 'Меняет тексты, палитру и медиа в домашнем стиле Scrolltide, измеренном по 317 сборкам.'],
    ['Проверка по всей прокрутке', 'Снимает экраны в точках 0, 25, 50, 75 и 100% на компьютере и телефоне и чинит найденное.'],
  ];
  // На узком экране путь целиком помещается в кадр (meet), холмы продолжают заполнять экран (slice)
  const routeSvg = $('[data-layer="route"] svg', stage);
  const fitRoute = () => routeSvg.setAttribute('preserveAspectRatio', innerWidth / innerHeight < 1 ? 'xMidYMid meet' : 'xMidYMax slice');
  fitRoute(); addEventListener('resize', fitRoute);
  const set = (name, y, scale = 1, opacity = 1) => { const el = L[name]; el.style.transform = `translate3d(0, ${y}vh, 0) scale(${scale})`; el.style.opacity = String(opacity); };
  let current = -1;
  const render = (p) => {
    const settle = easeOutCubic(range(p, 0, 0.5)); const exit = smoothstep(range(p, 0.86, 1));
    const zoom = 1 + exit * 0.08; // на выходе камера наезжает, а не поднимает слои (без пустых полос снизу)
    set('sky', lerp(0, -4, p), lerp(1.12, 1, settle) * zoom);
    const rise = easeOutCubic(range(p, 0.02, 0.45));
    set('sun', lerp(26, -4, rise) - exit * 6, lerp(0.9, 1, rise) * zoom);
    set('far', lerp(8, 0, settle), zoom);
    set('mid', lerp(14, 0, settle), 1 + exit * 0.12);
    const near = easeOutCubic(range(p, 0.1, 0.5));
    set('near', lerp(26, 0, near), 1 + exit * 0.18);
    set('route', lerp(26, 0, near), 1 + exit * 0.18);
    const up = easeOutCubic(range(p, 0.18, 0.55));
    set('front', lerp(34, 0, up), lerp(1.2, 1, up) + exit * 0.3);
    const tIn = easeOutCubic(range(p, 0.04, 0.2));
    title.style.opacity = String(tIn * (1 - range(p, 0.3, 0.4)));
    title.style.letterSpacing = `${lerp(0.6, 0.12, tIn)}em`;
    title.style.filter = tIn < 0.99 ? `blur(${(1 - tIn) * 10}px)` : '';
    title.style.transform = `translate3d(0, ${-p * 10}vh, 0)`;
    const u = range(p, 0.34, 0.92) * legs.length;
    const active = clamp(Math.floor(u), 0, legs.length - 1);
    legs.forEach((path, i) => {
      const k = easeOutCubic(clamp(u - i));
      path.style.strokeDashoffset = String(1 - k);
      if (i === active) { const pt = path.getPointAtLength(path.getTotalLength() * k); rider.setAttribute('transform', `translate(${pt.x} ${pt.y})`); }
    });
    frameEl.textContent = String(Math.round(p * 480)).padStart(3, '0');
    pctEl.textContent = String(Math.round(p * 100)).padStart(2, '0');
    checks.forEach((c) => c.classList.toggle('is-on', p * 100 >= Number(c.dataset.check) - 0.5));
    if (active !== current) { current = active; stepN.textContent = `Участок ${active + 1} из ${STEPS.length}`; stepT.textContent = STEPS[active][0]; stepB.textContent = STEPS[active][1]; }
  };
  if (REDUCED) render(0.7); else drive(stage, render);
}

/* ---------- Сцена 03: oil-motion, frame-scrub ---------- */
{
  const stage = $('#stage-motion');
  const video = $('.motion__video', stage); const range_ = $('[data-m-range]', stage);
  const frameOut = $('[data-m-frame]', stage); const stateOut = $('[data-m-state]', stage);
  const FRAMES = 193, FPS = 24;
  const small = Math.min(screen.width, innerWidth) < 760;
  if (!REDUCED) { video.src = small ? 'media/turntable-mobile.mp4' : 'media/turntable-desktop.mp4'; video.load(); } else { video.remove(); }
  video.setAttribute('webkit-playsinline', ''); // старые iOS: без этого ролик уходит в полноэкранный плеер
  let want = 0, shown = -1, manual = false;
  const STATES = [[0, 'Собран'], [30, 'Пластинка поднимается'], [80, 'Диск следом'], [130, 'Детали расходятся'], [175, 'Разобран']];
  const label = (f) => { let s = STATES[0][1]; STATES.forEach(([at, t]) => { if (f >= at) s = t; }); return s; };
  function show(f) {
    f = clamp(Math.round(f), 0, FRAMES - 1);
    if (f === shown) return; shown = f;
    frameOut.textContent = String(f + 1).padStart(3, '0');
    const l = label(f); if (stateOut.textContent !== l) stateOut.textContent = l;
    range_.value = String(f);
    seek((f + 0.5) / FPS);
  }
  // Safari теряет кадр, если перемотку просят, пока предыдущая не закончилась: держим одну очередь на последний кадр.
  // В Chrome поведение прежнее (перемотка сразу).
  let pendingT = -1;
  function seek(t) {
    if (video.readyState < 1) return;
    if (IS_WEBKIT && video.seeking) { pendingT = t; return; }
    try { video.currentTime = t; } catch {}
  }
  video.addEventListener('seeked', () => { if (pendingT >= 0) { const t = pendingT; pendingT = -1; try { video.currentTime = t; } catch {} } });
  const resync = () => { const f = shown; shown = -1; show(Math.max(0, f)); };
  video.addEventListener('loadedmetadata', resync);
  video.addEventListener('loadeddata', resync);
  // iPhone (режим экономии энергии, «Не загружать видео») не грузит ролик, пока его не запустили. Заводим его беззвучно на долю секунды.
  if (IS_WEBKIT && !REDUCED) {
    const prime = () => {
      if (video.readyState >= 2) return;
      const pr = video.play();
      if (pr && pr.then) pr.then(() => video.pause()).catch(() => {}); else video.pause();
    };
    const primeIO = new IntersectionObserver((en) => { if (en[0].isIntersecting) { primeIO.disconnect(); setTimeout(prime, 400); } }, { rootMargin: '600px' });
    primeIO.observe(stage);
    ['touchstart', 'pointerdown', 'keydown'].forEach((ev) => addEventListener(ev, prime, { once: true, passive: true }));
    video.addEventListener('playing', () => video.pause());
  }
  if (!REDUCED) drive(stage, (p) => { if (!manual) { want = range(p, 0.04, 0.92) * (FRAMES - 1); show(want); } });
  range_.addEventListener('input', () => { manual = true; show(Number(range_.value)); clearTimeout(range_._t); range_._t = setTimeout(() => { manual = false; }, 1500); });
  if (REDUCED) { stateOut.textContent = 'Разобран'; frameOut.textContent = '193'; range_.disabled = true; }
}

/* ---------- Сцена 04: img-auto-parallax ---------- */
{
  const status = $('[data-iap-status]');
  const photos = $$('.photo__img');
  const strength = $('[data-iap-strength]');
  let plain = null;
  const label = { webgpu: 'WebGPU', webgl: 'WebGL с готовой картой глубины', static: 'обычная картинка (нет WebGL или страница не по HTTPS)' };
  const report = () => { const r = photos[0].stats?.renderer; status.textContent = `Рендерер: ${label[r] || 'загружается'}`; };
  import('./vendor/iap/iap-entry.js').then(() => customElements.whenDefined('img-auto-parallax')).then(() => { photos[0].addEventListener('parallax-ready', report); setTimeout(report, 2500); })
    .catch(() => { status.textContent = 'Компонент не загрузился, показаны обычные фото'; });
  if (coarse) photos.forEach((el) => el.setAttribute('idle', 'sway'));
  // В Safari 26 уже есть WebGPU, но карты глубины тут готовые, а проверенный путь для них WebGL.
  if (IS_WEBKIT) photos.forEach((el) => el.setAttribute('renderer', 'webgl'));
  strength.addEventListener('input', () => photos.forEach((el) => el.setAttribute('strength', strength.value)));
  $$('[data-iap-view]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-iap-view]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const v = b.dataset.iapView;
    photos.forEach((el) => {
      if (v === 'plain') { el.setAttribute('disabled', ''); el.setAttribute('view', 'image'); }
      else { el.removeAttribute('disabled'); el.setAttribute('view', v); }
    });
    plain = v;
  }));
  // Лёгкий дрейф фото по скроллу (паттерн layers: разная скорость)
  const figs = $$('[data-drift]');
  if (!REDUCED) onFrame(() => figs.forEach((f) => { const r = f.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; f.style.transform = `translate3d(0, ${(-c * Number(f.dataset.drift) * 100).toFixed(2)}px, 0)`; }));
}

/* ---------- Сцена 05: hairline ---------- */
{
  const mounts = $$('[data-fig]');
  const figures = [];
  const scheme = () => doc.dataset.scheme === 'dark' ? 'dark' : 'light';
  const io5 = new IntersectionObserver((en) => {
    en.forEach((e) => {
      if (!e.isIntersecting || e.target._fig) return;
      const name = e.target.dataset.fig; const out = $('[data-read]', e.target.closest('.fig'));
      const fn = hairline[name]; if (!fn) return;
      e.target._fig = fn(e.target, { play: !REDUCED, intensity: Number($('[data-fig-intensity]').value), theme: scheme(), label: `Фигура ${name} из hairline`, onRead: (t) => { out.textContent = t; } });
      figures.push(e.target._fig);
    });
  }, { rootMargin: '200px' });
  mounts.forEach((m) => io5.observe(m));
  const inten = $('[data-fig-intensity]'); const intenOut = $('[data-fig-intensity-out]');
  inten.addEventListener('input', () => { intenOut.textContent = Number(inten.value).toFixed(2); figures.forEach((f) => f.update({ intensity: Number(inten.value) })); });
  $$('[data-fig-play]').forEach((b) => b.addEventListener('click', () => { $$('[data-fig-play]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); figures.forEach((f) => f.update({ play: b.dataset.figPlay === 'on' })); }));
  if (REDUCED) { $('[data-fig-play="on"]').setAttribute('aria-pressed', 'false'); $('[data-fig-play="off"]').setAttribute('aria-pressed', 'true'); }
  themeListeners.add((s) => figures.forEach((f) => f.update({ theme: s })));
}

/* ---------- Сцена 06: иконки ---------- */
{
  const grid = $('[data-icon-grid]');
  fetch('./icons/manifest.json').then((r) => r.json()).then((m) => {
    const icons = m.icons || m;
    grid.innerHTML = icons.map((ic) => `<li><svg aria-hidden="true"><use href="icons/sprite.svg#${ic.name}"/></svg><span>${ic.label}</span><code>${ic.name}</code></li>`).join('');
  }).catch(() => { grid.innerHTML = '<li>Набор не загрузился</li>'; });
  $$('[data-ic-state]').forEach((b) => b.addEventListener('click', () => { $$('[data-ic-state]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); if (b.dataset.icState === 'default') grid.removeAttribute('data-icon-state'); else grid.setAttribute('data-icon-state', b.dataset.icState); }));
  $$('[data-ic-size]').forEach((b) => b.addEventListener('click', () => { $$('[data-ic-size]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); grid.style.setProperty('--s', `${b.dataset.icSize}px`); }));
}

/* ---------- Сцена 07: unprompted ---------- */
{
  const cmp = $('[data-compare]'); const r = $('[data-compare-range]');
  r.addEventListener('input', () => cmp.style.setProperty('--split', `${r.value}%`));
  // Лёгкая подсказка: разделитель сам проезжает, когда сцена впервые видна
  if (!REDUCED) {
    const once = new IntersectionObserver((en) => { if (!en[0].isIntersecting) return; once.disconnect(); let t0 = 0; const stop = onFrame((t) => { if (!t0) t0 = t; const k = (t - t0) / 1800; if (k >= 1 || r._touched) { stop(); if (!r._touched) { r.value = '50'; cmp.style.setProperty('--split', '50%'); } return; } const v = 50 + Math.sin(k * Math.PI * 2) * 22; r.value = String(v); cmp.style.setProperty('--split', `${v}%`); }); }, { threshold: 0.6 });
    once.observe(cmp); r.addEventListener('pointerdown', () => { r._touched = true; });
  }
  const ARCH = [
    ['atelier', '#F6F3EC', '#1C1917', '#A83E1F', 'E-commerce, D2C, студии, гостеприимство'],
    ['ledger', '#F5F7F6', '#0F1915', '#14533D', 'Финтех, B2B SaaS, биллинг, операционная аналитика'],
    ['press', '#FAF7F2', '#161615', '#9F1239', 'Технические блоги, исследовательские лаборатории, документация, медиа'],
    ['instrument', '#101012', '#F4F4F5', '#F59E0B', 'Инструменты разработчика, CLI, наблюдаемость, интерфейсы железа'],
    ['nordic', '#F4F5F7', '#11141A', '#1D4ED8', 'Продуктивность, расписания, здоровье, командные инструменты'],
    ['brutalist', '#F2F2EF', '#111111', '#C2410C', 'Дизайн-инженерия, архитектура, запуски'],
    ['glass', '#0B0F17', '#F4F4F5', '#7DD3FC', 'Пространственные приложения, креативные медиа, ИИ-оверлеи'],
  ];
  const chips = $('[data-arch-chips]'); const card = $('[data-arch-card]');
  chips.innerHTML = ARCH.map(([n, a, , c], i) => `<button type="button" aria-pressed="${i === 0}" data-arch="${i}" style="--a:${a};--c:${c}"><i></i>${n}</button>`).join('');
  const setArch = (i) => { const [n, bg, ink, acc, f] = ARCH[i]; card.style.setProperty('--a-bg', bg); card.style.setProperty('--a-ink', ink); card.style.setProperty('--a-acc', acc); $('[data-arch-name]', card).textContent = n; $('[data-arch-for]', card).textContent = f; const sw = $$('[data-sw]', card); sw[0].style.background = bg; sw[1].style.background = ink; sw[2].style.background = acc; $$('button', chips).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.arch === String(i)))); };
  chips.addEventListener('click', (e) => { const b = e.target.closest('[data-arch]'); if (b) setArch(Number(b.dataset.arch)); });
  setArch(2);
  fetch('./unprompted-audit.txt').then((x) => (x.ok ? x.text() : Promise.reject())).then((t) => { $('[data-audit]').textContent = t; }).catch(() => { $('[data-audit]').textContent = 'Отчёт не найден.'; });
}

/* ---------- Сцена 08: designtaste ---------- */
{
  const tabsBox = $('[data-board-tabs]'); const board = $('[data-board]');
  const trayN = $('[data-tray-n]'); const trayNames = $('[data-tray-names]'); const trayCopy = $('[data-tray-copy]');
  let saved = []; try { saved = JSON.parse(localStorage.getItem('ss-moodboard') || '[]'); } catch {}
  let data = null; let siteById = {};
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function updateTray() {
    trayN.textContent = String(saved.length);
    trayNames.textContent = saved.length ? saved.map((id) => siteById[id]?.name || id).join(', ') : 'Отметьте сайты сердцем';
    trayCopy.disabled = !saved.length;
    try { localStorage.setItem('ss-moodboard', JSON.stringify(saved)); } catch {}
  }
  function renderSet(i) {
    const set = data.sets[i];
    board.innerHTML = set.sites.map((s) => `<li><div class="board__shot"><b aria-hidden="true">${esc(s.name)}</b><img src="${esc(s.thumbUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"></div><div class="board__body"><p class="board__name"><a href="${esc(s.detailUrl)}" target="_blank" rel="noopener">${esc(s.name)}</a></p><p class="board__meta">${esc(s.category)} · ${s.tags.map(esc).join(', ')}</p><p class="board__obs" lang="en">${esc(s.observation)}</p></div><button type="button" class="board__heart" data-heart="${esc(s.id)}" aria-pressed="${saved.includes(s.id)}" aria-label="В мудборд: ${esc(s.name)}"><svg class="ic" aria-hidden="true"><use href="icons/sprite.svg#heart"/></svg></button></li>`).join('');
  }
  fetch('./designtaste.json').then((r) => r.json()).then((d) => {
    data = d; d.sets.forEach((s) => s.sites.forEach((x) => { siteById[x.id] = x; }));
    tabsBox.insertAdjacentHTML('beforeend', d.sets.map((s, i) => `<button class="t-tab" role="tab" aria-selected="${i === 0}" data-set="${i}">${s.label}</button>`).join(''));
    const pillB = $('.t-tabs-pill', tabsBox); const tabsB = $$('.t-tab', tabsBox);
    requestAnimationFrame(() => movePill(tabsBox, pillB, tabsB[0], false));
    addEventListener('resize', () => movePill(tabsBox, pillB, tabsB.find((t) => t.getAttribute('aria-selected') === 'true'), false));
    tabsB.forEach((t) => t.addEventListener('click', () => { tabsB.forEach((x) => x.setAttribute('aria-selected', String(x === t))); movePill(tabsBox, pillB, t, true); renderSet(Number(t.dataset.set)); }));
    renderSet(0); updateTray();
  });
  board.addEventListener('click', (e) => {
    const h = e.target.closest('[data-heart]'); if (!h) return;
    const id = h.dataset.heart; const on = !saved.includes(id);
    saved = on ? [...saved, id] : saved.filter((x) => x !== id);
    h.setAttribute('aria-pressed', String(on)); updateTray();
  });
  trayCopy.addEventListener('click', async () => {
    const names = saved.map((id) => `${siteById[id]?.name || id} (${id})`).join(', ');
    const prompt = `Подключи DesignTaste MCP (https://designtaste.wtf/api/mcp/), вызови get_site с include_image: true для сайтов: ${names}. Разбери их сетку, типографику и движение и используй как визуальное направление для моей страницы. Не копируй, а возьми принципы.`;
    try { await navigator.clipboard.writeText(prompt); trayNames.textContent = 'Промпт скопирован'; } catch { trayNames.textContent = prompt; }
    setTimeout(updateTray, 2400);
  });
}

/* ---------- Финал: таблица ---------- */
$('[data-ledger]').innerHTML = ORDER.map((k) => { const r = REPOS[k]; return `<tr><td><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a></td><td>${r.short}</td><td><span class="badge" data-kind="${r.kind}">${r.badge}</span></td><td>${fmtStars(r.stars)}</td></tr>`; }).join('');

/* ---------- Карточка «Как это сделано» (transitions.dev: Modal) ---------- */
{
  const modal = $('[data-modal]'); const scrim = $('[data-scrim]');
  let lastFocus = null;
  const closeMs = () => cssMs('--modal-close-dur', 150);
  function open(key) {
    const r = REPOS[key]; if (!r) return;
    lastFocus = document.activeElement;
    $('[data-h-kicker]', modal).textContent = `${r.scene} · как это сделано`;
    $('[data-h-name]', modal).textContent = r.name; $('[data-h-link]', modal).href = r.url;
    $('[data-h-meta]', modal).textContent = `${fmtStars(r.stars)} звёзд на GitHub на 06.12.2026 · лицензия: ${r.license}`;
    $('[data-h-what]', modal).textContent = r.what;
    $('[data-h-cmd]', modal).textContent = r.cmd;
    const badge = $('[data-h-badge]', modal); badge.textContent = r.badge; badge.dataset.kind = r.kind;
    $('[data-h-here]', modal).textContent = r.here;
    $('[data-h-set]', modal).textContent = r.scene.split(' · ')[0];
    modal.hidden = false; scrim.hidden = false;
    lenis?.stop();
    requestAnimationFrame(() => { modal.classList.remove('is-closing'); modal.classList.add('is-open'); scrim.classList.add('is-open'); $('[data-modal-close]', modal).focus(); });
  }
  function close() {
    if (modal.hidden) return;
    modal.classList.remove('is-open'); modal.classList.add('is-closing'); scrim.classList.remove('is-open');
    setTimeout(() => { modal.classList.remove('is-closing'); modal.hidden = true; scrim.hidden = true; lenis?.start(); lastFocus?.focus?.({ preventScroll: true }); }, closeMs());
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-how]'); if (b) { e.preventDefault(); open(b.dataset.how); } });
  $('[data-modal-close]', modal).addEventListener('click', close); scrim.addEventListener('click', close);
  // iOS Safari не блокирует прокрутку страницы под окном: гасим жест на подложке
  scrim.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = $$('a, button', modal); const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  $('[data-h-copy]', modal).addEventListener('click', async (e) => { try { await navigator.clipboard.writeText($('[data-h-cmd]', modal).textContent); e.target.textContent = 'Скопировано'; } catch { e.target.textContent = 'Не вышло'; } setTimeout(() => { e.target.textContent = 'Копировать'; }, 1600); });
  window.__openHow = open; // для проверки в headless-браузере
}
