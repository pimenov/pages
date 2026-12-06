// Звук из ничего: песочница из семи репозиториев. Весь звук стартует только по действию пользователя.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fmt = (n, d = 1) => n.toFixed(d).replace('.', ',');
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- тема ---------- */
function storedTheme() { try { return localStorage.getItem('lab-theme'); } catch { return null; } }
const mqDark = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const t = storedTheme(); const d = document.documentElement;
  if (t === 'light' || t === 'dark') d.dataset.theme = t; else delete d.dataset.theme;
  const dark = t === 'dark' || (t !== 'light' && mqDark.matches);
  d.dataset.scheme = dark ? 'dark' : 'light'; d.setAttribute('data-lab-scheme', d.dataset.scheme);
  $$('[data-set-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === (t === 'light' || t === 'dark' ? t : 'system'))));
  redrawAll();
}
$$('[data-set-theme]').forEach((b) => b.addEventListener('click', () => {
  const t = b.dataset.setTheme;
  try { if (t === 'system') localStorage.removeItem('lab-theme'); else localStorage.setItem('lab-theme', t); } catch {}
  applyTheme();
}));
mqDark.addEventListener('change', applyTheme);
const redrawers = new Set();
function redrawAll() { redrawers.forEach((f) => { try { f(); } catch {} }); }

/* ---------- аудио-ядро ---------- */
let ctx = null, master = null, analyser = null, volume = 0.7;
const stoppers = new Set();
function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    master = ctx.createGain(); master.gain.value = volume * volume;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -6; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.15;
    analyser = ctx.createAnalyser(); analyser.fftSize = 2048; analyser.smoothingTimeConstant = 0.6;
    master.connect(comp); comp.connect(analyser); analyser.connect(ctx.destination);
    startMeters();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
const bufCache = new Map();
function loadBuffer(url) {
  if (!bufCache.has(url)) {
    bufCache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }).then((a) => audio().decodeAudioData(a)));
  }
  return bufCache.get(url);
}
function playBuffer(buf, { dest, rate = 1, offset = 0, onended } = {}) {
  const c = audio(); const s = c.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate;
  s.connect(dest || master); s.start(c.currentTime + 0.01, offset);
  const stop = () => { try { s.stop(); } catch {} };
  stoppers.add(stop); s.onended = () => { stoppers.delete(stop); onended && onended(); };
  return s;
}
function stopAll() {
  [...stoppers].forEach((f) => { try { f(); } catch {} });
  stoppers.clear();
  modules.forEach((m) => m.stop && m.stop());
}
const modules = [];
$('#stopAll').addEventListener('click', stopAll);
$('#vol').addEventListener('input', (e) => {
  volume = e.target.value / 100;
  if (master) master.gain.setTargetAtTime(volume * volume, ctx.currentTime, 0.02);
  modules.forEach((m) => m.volume && m.volume(volume));
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#how').open) stopAll(); });

/* метр на пульте + осциллограф в шапке */
let meterData = null, lastLevel = 0, peakLevel = 0;
function levels() {
  if (!analyser) return { rms: 0, peak: 0 };
  if (!meterData) meterData = new Float32Array(analyser.fftSize);
  analyser.getFloatTimeDomainData(meterData);
  let s = 0, p = 0; for (const v of meterData) { s += v * v; p = Math.max(p, Math.abs(v)); }
  return { rms: Math.sqrt(s / meterData.length), peak: p };
}
function startMeters() {
  const cv = $('#rackMeter'), g = cv.getContext('2d');
  const loop = () => {
    const { rms, peak } = levels(); lastLevel = rms; peakLevel = Math.max(peak, peakLevel * 0.96);
    const w = cv.width, h = cv.height; g.clearRect(0, 0, w, h);
    const n = 16, lit = Math.min(n, Math.round(Math.sqrt(rms) * n * 1.6));
    for (let i = 0; i < n; i++) {
      g.fillStyle = i < lit ? (i > 12 ? '#ff3d3d' : i > 9 ? '#ffb648' : css('--acc')) : 'rgba(127,127,127,.28)';
      g.fillRect(i * (w / n) + 1, 4, w / n - 2, h - 8);
    }
    requestAnimationFrame(loop);
  };
  loop();
}

/* hero: живая осциллограмма; без звука рисуется спокойная линия */
(function heroScope() {
  const cv = $('#heroScope'), g = cv.getContext('2d'); let t = 0;
  const td = new Uint8Array(1024);
  function size() { cv.width = cv.clientWidth * devicePixelRatio; cv.height = cv.clientHeight * devicePixelRatio; }
  size(); addEventListener('resize', size);
  function frame() {
    const w = cv.width, h = cv.height; g.clearRect(0, 0, w, h);
    const acc = css('--acc'), acc2 = css('--acc2');
    const live = analyser && lastLevel > 0.002;
    if (live) analyser.getByteTimeDomainData(td);
    for (let k = 0; k < 3; k++) {
      g.beginPath(); g.lineWidth = (k === 0 ? 3 : 1.5) * devicePixelRatio;
      g.strokeStyle = k === 0 ? acc : k === 1 ? acc2 : css('--line');
      g.globalAlpha = k === 0 ? 0.9 : 0.5;
      for (let x = 0; x <= w; x += 4 * devicePixelRatio) {
        const u = x / w; let y;
        if (live) { const v = (td[Math.floor(u * (td.length - 1))] - 128) / 128; y = h * (0.36 + k * 0.05) + v * h * 0.3 * (1 - k * 0.3); }
        else { y = h * (0.36 + k * 0.05) + Math.sin(u * (9 + k * 3) + t * (1 + k * 0.4)) * h * 0.035 * Math.sin(u * Math.PI); }
        x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    }
    g.globalAlpha = 1;
    if (!reduced) t += 0.02;
    requestAnimationFrame(frame);
  }
  frame();
})();

/* волна в canvas */
function drawWave(cv, peaks, { progress = -1, color, color2, from = 0, to = 1 } = {}) {
  const w = cv.clientWidth * devicePixelRatio, h = (cv.clientHeight || cv.height) * devicePixelRatio;
  if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h;
  const g = cv.getContext('2d'); g.clearRect(0, 0, w, h);
  if (!peaks || !peaks.length) return;
  const n = peaks.length, bw = Math.max(1, w / n);
  const c1 = color || css('--wave'), c2 = color2 || css('--wave2');
  for (let i = 0; i < n; i++) {
    const v = Math.max(0.02, peaks[i]); const x = i * bw; const bh = v * h * 0.92;
    const u = i / n;
    g.fillStyle = progress >= 0 && u <= progress ? c2 : c1;
    g.globalAlpha = progress >= 0 && u > progress ? 0.45 : 1;
    if (u < from || u > to) g.globalAlpha *= 0.35;
    g.fillRect(x, (h - bh) / 2, Math.max(1, bw - (bw > 3 ? 1 : 0)), bh);
  }
  g.globalAlpha = 1;
}
function peaksOf(buf, n = 300) {
  const d = buf.getChannelData(0), step = Math.max(1, Math.floor(d.length / n)), out = [];
  let m = 0; for (let i = 0; i < n; i++) { let p = 0; for (let j = i * step; j < Math.min(d.length, (i + 1) * step); j++) p = Math.max(p, Math.abs(d[j])); out.push(p); m = Math.max(m, p); }
  return out.map((v) => v / (m || 1));
}

const DATA = {};
const ready = Promise.all([
  fetch('./data/earshot.json').then((r) => r.json()).then((j) => (DATA.earshot = j)),
  fetch('./data/catalog.json').then((r) => r.json()).then((j) => (DATA.catalog = j)),
  fetch('./data/peaks.json').then((r) => r.json()).then((j) => (DATA.peaks = j)),
]);

/* ---------- 01 earshot ---------- */
const ES_RU = {
  gravel: ['гравий', 'гравию', 'гравии', 'щеб', 'камеш', 'гальк', 'gravel'], snow: ['снег', 'снегу', 'сугроб', 'snow'], floor: ['пол', 'доск', 'паркет', 'дерев', 'floor'],
  door: ['двер', 'скрип', 'door', 'creak'], knock: ['стук', 'постуч', 'knock'], keys: ['клавиат', 'печат', 'набор', 'keyboard', 'typing'],
  shutter: ['фотоаппарат', 'камер', 'затвор', 'снимок', 'shutter'], glass: ['стекл', 'разбит', 'бокал', 'glass'], drip: ['капл', 'капа', 'кран', 'water', 'drip'],
  clock: ['час', 'тик', 'clock'], heart: ['сердц', 'пульс', 'heart'], rain: ['дожд', 'ливен', 'ливн', 'rain'], thunder: ['гром', 'гроз', 'молни', 'thunder'],
  wind: ['ветер', 'ветр', 'вьюг', 'буря', 'wind'], sea: ['мор', 'прибой', 'волн', 'пляж', 'океан', 'sea', 'wave'], fire: ['костр', 'костёр', 'костер', 'огон', 'огн', 'пламя', 'камин', 'fire'],
  birds: ['птиц', 'пение', 'утр', 'лес', 'bird'], city: ['город', 'улиц', 'трафик', 'машин', 'city'], success: ['успех', 'готов', 'галочк', 'success'],
  error: ['ошибк', 'неудач', 'error'], notify: ['уведомлен', 'сообщен', 'оповещ', 'notif'], toggle: ['переключ', 'тумблер', 'выключ', 'включ', 'щелчок', 'клик', 'toggle'],
  coin: ['монет', 'coin'], jump: ['прыж', '8 бит', '8-бит', 'восьмибит', 'марио', 'jump'], laser: ['лазер', 'бластер', 'выстрел', 'laser'],
  explosion: ['взрыв', 'бабах', 'explosion'], powerup: ['усилен', 'бонус', 'уровень', 'апгрейд', 'power'], whoosh: ['свист', 'вжух', 'переход', 'whoosh'],
  riser: ['нараст', 'напряж', 'подъем', 'подъём', 'riser'], impact: ['удар', 'кино', 'трейлер', 'бум', 'impact'], kick: ['бочк', 'кик', 'kick'],
  snare: ['малый', 'снейр', 'рабоч', 'snare'], hat: ['хэт', 'хет', 'тарелк', 'hat'], loop: ['петл', 'музык', 'луп', 'мелоди', 'loop'],
  bell: ['колокол', 'звон', 'bell'], train: ['поезд', 'электрич', 'вагон', 'train'],
};
const ES_GROUPS = [['foley', 'Фоли'], ['ambience', 'Атмосферы'], ['ui', 'Интерфейс'], ['game', 'Игры'], ['motion', 'Монтаж'], ['music', 'Музыка']];
function esMatch(q) {
  const s = ' ' + q.toLowerCase().replace(/ё/g, 'е') + ' ';
  let best = null, bestScore = 0;
  for (const e of DATA.earshot) {
    let sc = 0; for (const k of ES_RU[e.key] || []) if (s.includes(k.replace(/ё/g, 'е'))) sc += k.length;
    if (s.includes(e.ru)) sc += 100;
    if (sc > bestScore) { bestScore = sc; best = e; }
  }
  if (best && /шаг|топот|поход|foot|step/.test(s) && !['gravel', 'snow', 'floor'].includes(best.key)) {
    // «шаги» без поверхности: earshot сам предлагает шаги по гравию
    if (bestScore < 4) best = DATA.earshot.find((e) => e.key === 'gravel');
  }
  if (!best && /шаг|топот|foot|step/.test(s)) best = DATA.earshot.find((e) => e.key === 'gravel');
  return best;
}
const es = { cur: null, take: 0, src: null };
async function esPlay(entry, newTake = true) {
  es.cur = entry;
  const takes = entry.takes.length || 1;
  es.take = newTake ? (es.take % takes) + 1 : es.take || 1;
  const url = `./media/earshot/${entry.key}_${es.take}.mp3`;
  $('#esFound').innerHTML = `«${entry.ru}» → earshot выбрал <em>${entry.sound}</em>`;
  $('#esCmd').textContent = `earshot make "${entry.en}" --n 3 --seed 7`;
  $('#esTake').textContent = `Дубль ${es.take} из ${takes} · ${fmt(entry.takes[es.take - 1] || 0, 2)} с${entry.member && entry.member[es.take - 1] ? ' · ' + entry.member[es.take - 1].replace('recording', 'запись').replace(' of ', ' из ') : ''}`;
  $$('#esChips .chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.key === entry.key)));
  const buf = await loadBuffer(url);
  if (es.src) try { es.src.stop(); } catch {}
  const pk = peaksOf(buf, 240); const t0 = audio().currentTime; const dur = buf.duration;
  es.src = playBuffer(buf);
  const cv = $('#esWave');
  const anim = () => { const p = (ctx.currentTime - t0) / dur; drawWave(cv, pk, { progress: Math.min(1, p) }); if (p < 1 && es.src) requestAnimationFrame(anim); };
  es.redraw = () => drawWave(cv, pk, { progress: 1 }); anim();
}
redrawers.add(() => es.redraw && es.redraw());
function esInit() {
  const box = $('#esChips');
  for (const [dom, title] of ES_GROUPS) {
    const g = document.createElement('div'); g.className = 'es__group'; g.innerHTML = `<h4>${title}</h4>`;
    DATA.earshot.filter((e) => e.domain === dom).forEach((e) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = e.ru; b.dataset.key = e.key; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { $('#esInput').value = e.ru; esPlay(e); }); g.appendChild(b);
    });
    box.appendChild(g);
  }
  $('#esForm').addEventListener('submit', (ev) => {
    ev.preventDefault(); const q = $('#esInput').value.trim(); if (!q) return;
    const m = esMatch(q);
    if (m) esPlay(m);
    else {
      $('#esFound').innerHTML = `«${q.replace(/</g, '&lt;')}»: такого нет среди 36 заранее отрендеренных запросов`;
      $('#esCmd').textContent = `Локально это делается так: earshot make "${q.replace(/"/g, '')}" -o sound.wav (запрос на английском)`;
      $('#esTake').textContent = 'Выберите подсказку ниже: earshot рендерит только то, что есть в его каталоге из 922 дизайнов, и честно говорит, если нет.';
      drawWave($('#esWave'), []);
    }
  });
  $('#esAgain').addEventListener('click', () => es.cur ? esPlay(es.cur) : $('#esForm').requestSubmit());
  drawWave($('#esWave'), Array.from({ length: 120 }, (_, i) => 0.15 + 0.1 * Math.sin(i / 3)));
}
modules.push({ stop() { es.src = null; } });

/* ---------- 02 lumina-sfx ---------- */
const LU_RU = {
  'coin-pickup-chime': 'Монетка', 'checkpoint-save-cue': 'Сохранение', 'blink-teleport': 'Телепорт', 'beam-cutter-strike': 'Лучевой резак',
  'metal-ricochet': 'Рикошет', 'gravity-implosion-pop': 'Схлопывание', 'spark-shower-across-steel-grating': 'Искры по решётке', 'distant-thunder-across-a-lake': 'Гром над озером',
  'fast-rain-squall-loop': 'Шквал дождя', 'coastal-gale-loop': 'Шторм на берегу', 'car-indicator-relay-loop': 'Поворотник', 'supersonic-missile-overhead-ripping-pass': 'Ракета над головой',
  'arcade-cracker-pop': 'Хлопушка', 'ice-chip-fallout': 'Ледяная крошка', 'melee-swing': 'Взмах', 'jet-transonic-gust-and-pressure-buffet': 'Реактивный порыв',
};
const LU_CAT = { 'Footsteps & UI': 'Интерфейс', 'Sci-Fi & UI': 'Фантастика', Weapons: 'Оружие', Impacts: 'Удары', 'Weather & Ambience': 'Погода', 'Vehicles & Engines': 'Машины', Missiles: 'Ракеты', Aircraft: 'Авиация' };
const LU_KEYS = ['1', '2', '3', '4', 'q', 'w', 'e', 'r', 'a', 's', 'd', 'f', 'z', 'x', 'c', 'v'];
const LU_CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyZ', 'KeyX', 'KeyC', 'KeyV'];
const LU_SPACE = { dry: 'Сухо', small_room: 'Комната', hallway: 'Коридор', outdoor_open: 'Поле', canyon_echo: 'Каньон', cavern: 'Пещера', underwater: 'Под водой' };
const lu = { mod: null, macros: { pitchShift: 0, speed: 1, grit: 0, distance: 0, punch: 0, space: 'dry' }, renders: 0, lastMs: 0 };
async function luInit() {
  const pads = $('#luPads');
  const mod = await import('./vendor/lumina.bundle.js'); lu.mod = mod;
  mod.recipes.forEach((r, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pad';
    b.innerHTML = `<small>${LU_CAT[r.category] || ''}</small><b>${LU_RU[r.id] || r.name}</b><kbd>${LU_KEYS[i].toUpperCase()}</kbd>`;
    b.setAttribute('aria-label', `${LU_RU[r.id] || r.name}, клавиша ${LU_KEYS[i].toUpperCase()}`);
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); luHit(i); });
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); luHit(i); } });
    pads.appendChild(b);
  });
  const knobs = $('#luKnobs');
  const defs = [['pitchShift', 'Высота', -12, 12, 1, (v) => (v > 0 ? '+' : '') + v + ' пт'], ['speed', 'Скорость', 0.5, 2, 0.05, (v) => '×' + fmt(+v, 2)],
    ['grit', 'Грязь', 0, 1, 0.05, (v) => Math.round(v * 100) + '%'], ['distance', 'Расстояние', 0, 1, 0.05, (v) => Math.round(v * 100) + '%'], ['punch', 'Удар', 0, 1, 0.05, (v) => Math.round(v * 100) + '%']];
  for (const [k, name, min, max, step, f] of defs) {
    const l = document.createElement('label'); l.className = 'knob';
    l.innerHTML = `<span>${name}<b>${f(lu.macros[k])}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${lu.macros[k]}">`;
    l.querySelector('input').addEventListener('input', (e) => { lu.macros[k] = +e.target.value; l.querySelector('b').textContent = f(+e.target.value); });
    knobs.appendChild(l);
  }
  const sl = document.createElement('label'); sl.className = 'knob';
  sl.innerHTML = `<span>Пространство</span><select>${Object.entries(LU_SPACE).map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>`;
  sl.querySelector('select').addEventListener('change', (e) => (lu.macros.space = e.target.value)); knobs.appendChild(sl);
  addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const r = $('#s2').getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const i = LU_CODES.indexOf(e.code); if (i >= 0) { e.preventDefault(); luHit(i); }
  });
}
function luHit(i) {
  if (!lu.mod) return;
  const r = lu.mod.recipes[i]; const pad = $$('#luPads .pad')[i];
  pad.classList.add('hit'); setTimeout(() => pad.classList.remove('hit'), 140);
  const seed = (Math.random() * 1e9) | 0; const t = performance.now();
  const m = { ...lu.macros }; if (m.space === 'dry') delete m.space;
  const data = lu.mod.renderSound(r, { seed, macros: m }, lu.mod.SAMPLE_RATE);
  const ms = performance.now() - t; lu.renders++; lu.lastMs = ms;
  const c = audio(); const buf = c.createBuffer(1, data.length, lu.mod.SAMPLE_RATE); buf.copyToChannel(data, 0);
  playBuffer(buf);
  const pk = peaksOf(buf, 200); lu.redraw = () => drawWave($('#luWave'), pk); lu.redraw();
  $('#luStat').textContent = `${LU_RU[r.id]}: ${fmt(data.length / lu.mod.SAMPLE_RATE, 2)} с звука посчитано в браузере за ${Math.round(ms)} мс · зерно ${seed} · рецепт ${r.id}`;
}
redrawers.add(() => lu.redraw && lu.redraw());

/* ---------- 03 remiqora: песня ---------- */
const song = { buf: null, src: null, t0: 0, off: 0, playing: false, gain: null };
function songPos() { return song.playing ? song.off + (ctx.currentTime - song.t0) : song.off; }
async function songStart(at) {
  const btn = $('#rqPlay'); btn.disabled = true;
  song.buf = song.buf || await loadBuffer('./media/song/song.mp3'); btn.disabled = false;
  songStop(true);
  const c = audio(); song.gain = c.createGain(); song.gain.connect(master);
  song.off = at ?? song.off; if (song.off >= song.buf.duration - 0.2) song.off = 0;
  song.src = playBuffer(song.buf, { dest: song.gain, offset: song.off, onended: () => { if (song.src && song._me === song.src) { song.playing = false; song.off = 0; uiSong(); } } });
  song._me = song.src; song.t0 = c.currentTime + 0.01; song.playing = true; uiSong(); songTick();
}
function songStop(keep) {
  if (song.src) { song.off = songPos(); const s = song.src; song.src = null; song._me = null; try { s.stop(); } catch {} }
  song.playing = false; if (!keep) uiSong();
}
function uiSong() {
  const b = $('#rqPlay'); b.setAttribute('aria-pressed', String(song.playing)); b.setAttribute('aria-label', song.playing ? 'Пауза' : 'Слушать песню');
  b.querySelector('use').setAttribute('href', song.playing ? '#i-pause' : '#i-play'); drawSong();
}
function drawSong() {
  const p = songPos(); drawWave($('#rqWave'), DATA.peaks?.song, { progress: p / 90 });
  $('#rqTime').textContent = mmss(p);
  $$('#rqLyrics li').forEach((li) => li.classList.toggle('on', (song.playing || p > 0) && p >= +li.dataset.t0 && p < +li.dataset.t1));
}
function songTick() { drawSong(); if (song.playing) requestAnimationFrame(songTick); }
$('#rqPlay').addEventListener('click', () => (song.playing ? songStop() : songStart()));
$('#rqWave').addEventListener('click', (e) => { const r = e.currentTarget.getBoundingClientRect(); songStart(((e.clientX - r.left) / r.width) * 90); });
redrawers.add(drawSong);
modules.push({ stop() { song.src = null; song.playing = false; song.off = songPos(); uiSong(); } });

/* ---------- 04 stemdeck ---------- */
const STEMS = [['vocals', 'Вокал'], ['drums', 'Барабаны'], ['bass', 'Бас'], ['other', 'Остальное'], ['guitar', 'Гитара'], ['piano', 'Клавиши']];
const BPM_TRACK = 126.034, BEAT = 60 / BPM_TRACK;
const sd = { bufs: null, nodes: {}, src: [], playing: false, t0: 0, off: 0, rate: 1, loop: false, loopA: 0, loopB: 0, mute: {}, solo: {}, vol: {}, an: {} };
function sdInit() {
  const rows = $('#sdRows');
  const cat = Object.fromEntries(DATA.catalog.map((x) => [x.id, x]));
  for (const [k, n] of STEMS) {
    sd.mute[k] = false; sd.solo[k] = false; sd.vol[k] = 1;
    const it = cat['st:' + k]; const quiet = it && it.rms < -38;
    const row = document.createElement('div'); row.className = 'stem'; row.dataset.stem = k;
    row.innerHTML = `<div class="stem__name">${n}<small>${quiet ? 'модель почти ничего не нашла' : it ? fmt(it.rms, 0) + ' дБ' : ''}</small></div>
      <div class="stem__ms"><button type="button" class="m" aria-pressed="false" aria-label="Заглушить: ${n}">M</button><button type="button" class="s" aria-pressed="false" aria-label="Соло: ${n}">S</button></div>
      <canvas height="44" aria-hidden="true"></canvas><input type="range" min="0" max="1.5" step="0.05" value="1" aria-label="Громкость: ${n}">`;
    row.querySelector('.m').addEventListener('click', (e) => { sd.mute[k] = !sd.mute[k]; e.currentTarget.setAttribute('aria-pressed', sd.mute[k]); sdApply(); });
    row.querySelector('.s').addEventListener('click', (e) => { sd.solo[k] = !sd.solo[k]; e.currentTarget.setAttribute('aria-pressed', sd.solo[k]); sdApply(); });
    row.querySelector('input').addEventListener('input', (e) => { sd.vol[k] = +e.target.value; sdApply(); });
    row.querySelector('canvas').addEventListener('click', (e) => { const r = e.currentTarget.getBoundingClientRect(); sdStart(((e.clientX - r.left) / r.width) * 90); });
    rows.appendChild(row);
  }
  sdDraw();
}
function sdGainFor(k) {
  const anySolo = Object.values(sd.solo).some(Boolean);
  if (anySolo) return sd.solo[k] ? sd.vol[k] : 0;
  return sd.mute[k] ? 0 : sd.vol[k];
}
function sdApply() {
  for (const [k] of STEMS) {
    const g = sdGainFor(k); $(`.stem[data-stem="${k}"]`).classList.toggle('off', g === 0);
    if (sd.nodes[k]) sd.nodes[k].gain.setTargetAtTime(g, ctx.currentTime, 0.015);
  }
  $('#sdKaraoke').setAttribute('aria-pressed', String(sd.mute.vocals && !Object.values(sd.solo).some(Boolean)));
  $('#sdAcap').setAttribute('aria-pressed', String(sd.solo.vocals && STEMS.every(([k]) => k === 'vocals' || !sd.solo[k])));
}
function sdPos() {
  if (!sd.playing) return sd.off;
  let p = sd.off + (ctx.currentTime - sd.t0) * sd.rate;
  if (sd.loop && p > sd.loopB) p = sd.loopA + ((p - sd.loopA) % (sd.loopB - sd.loopA));
  return p;
}
async function sdLoad() {
  if (sd.bufs) return sd.bufs;
  $('#sdState').textContent = 'Загружаю 6 дорожек…';
  const c = audio();
  const arr = await Promise.all(STEMS.map(([k]) => loadBuffer(`./media/stems/${k}.mp3`)));
  sd.bufs = Object.fromEntries(STEMS.map(([k], i) => [k, arr[i]]));
  for (const [k] of STEMS) {
    const g = c.createGain(); const an = c.createAnalyser(); an.fftSize = 512; g.connect(an); an.connect(master); sd.nodes[k] = g; sd.an[k] = an;
  }
  $('#sdState').textContent = 'Дорожки в памяти: сводятся в вашем браузере';
  sdApply(); return sd.bufs;
}
async function sdStart(at) {
  await sdLoad(); sdStopNodes();
  const c = audio(); if (at != null) sd.off = at; if (sd.off >= 89.8) sd.off = 0;
  const when = c.currentTime + 0.05;
  sd.src = STEMS.map(([k]) => {
    const s = c.createBufferSource(); s.buffer = sd.bufs[k]; s.playbackRate.value = sd.rate; s.connect(sd.nodes[k]);
    if (sd.loop) { s.loop = true; s.loopStart = sd.loopA; s.loopEnd = sd.loopB; }
    s.start(when, sd.off); return s;
  });
  sd.src[0].onended = () => { if (sd.playing && !sd.loop && sdPos() >= 89.5) { sd.playing = false; sd.off = 0; sdUi(); } };
  const stop = () => sdStopNodes(); stoppers.add(stop); sd._stop = stop;
  sd.t0 = when; sd.playing = true; sdUi(); sdTick();
}
function sdStopNodes() {
  if (sd.playing) sd.off = sdPos();
  sd.src.forEach((s) => { try { s.stop(); } catch {} }); sd.src = []; sd.playing = false;
  if (sd._stop) stoppers.delete(sd._stop); sdUi();
}
function sdUi() { const b = $('#sdPlay'); b.setAttribute('aria-pressed', String(sd.playing)); b.querySelector('use').setAttribute('href', sd.playing ? '#i-pause' : '#i-play'); }
function sdDraw() {
  const p = sdPos() / 90; const lv = {};
  for (const [k] of STEMS) {
    const cv = $(`.stem[data-stem="${k}"] canvas`); if (!cv) continue;
    drawWave(cv, DATA.peaks['st_' + k], { progress: p, from: sd.loop ? sd.loopA / 90 : 0, to: sd.loop ? sd.loopB / 90 : 1 });
    if (sd.an[k] && sd.playing) { const d = new Float32Array(512); sd.an[k].getFloatTimeDomainData(d); let s = 0; for (const v of d) s += v * v; lv[k] = Math.sqrt(s / 512); }
  }
  sd.levels = lv;
}
function sdTick() { sdDraw(); if (sd.playing) requestAnimationFrame(sdTick); }
redrawers.add(sdDraw);
$('#sdPlay').addEventListener('click', () => (sd.playing ? sdStopNodes() : sdStart()));
$('#sdKaraoke').addEventListener('click', () => { STEMS.forEach(([k]) => (sd.solo[k] = false)); sd.mute.vocals = !sd.mute.vocals; syncStemBtns(); sdApply(); if (!sd.playing) sdStart(); });
$('#sdAcap').addEventListener('click', () => { const on = !(sd.solo.vocals && STEMS.every(([k]) => k === 'vocals' || !sd.solo[k])); STEMS.forEach(([k]) => (sd.solo[k] = on && k === 'vocals')); sd.mute.vocals = false; syncStemBtns(); sdApply(); if (!sd.playing) sdStart(); });
function syncStemBtns() { STEMS.forEach(([k]) => { const r = $(`.stem[data-stem="${k}"]`); r.querySelector('.m').setAttribute('aria-pressed', sd.mute[k]); r.querySelector('.s').setAttribute('aria-pressed', sd.solo[k]); }); }
$('#sdLoop').addEventListener('click', (e) => {
  const p = sdPos(); sd.loop = !sd.loop; e.currentTarget.setAttribute('aria-pressed', sd.loop);
  if (sd.loop) { const grid0 = 26.680; const bar = BEAT * 4; const n = Math.floor((Math.max(grid0, Math.min(p, 60)) - grid0) / bar); sd.loopA = grid0 + n * bar; sd.loopB = sd.loopA + bar * 4; }
  if (sd.playing) sdStart(sd.loop ? Math.max(sd.loopA, Math.min(p, sd.loopB - 0.05)) : p); else sdDraw();
});
$('#sdRate').addEventListener('input', (e) => {
  const p = sdPos(); if (sd.playing) { sd.off = p; sd.t0 = ctx.currentTime; }
  sd.rate = e.target.value / 100; $('#sdRateV').textContent = e.target.value + '%';
  sd.src.forEach((s) => s.playbackRate.setTargetAtTime(sd.rate, ctx.currentTime, 0.01));
});
modules.push({ stop() { sd.src = []; if (sd.playing) sd.off = sdPos(); sd.playing = false; sdUi(); } });

/* ---------- 05 sonicator ---------- */
const TYPE_RU = { kick: 'бочка', snare: 'малый', hat: 'хэт', loop: 'петля', amb: 'атмосфера', ui: 'интерфейс', game: 'игра', fx: 'эффект', foley: 'фоли', stem: 'дорожка', song: 'песня', voice: 'голос', music: 'музыка' };
const SRC_C = { earshot: '#ff4a1c', lumina: '#5a2dff', stemdeck: '#0d8a4f', remiqora: '#d4a000', voicestudio: '#e0338a' };
const so = { items: [], shown: [], hover: -1, sel: null };
function soName(it) {
  if (it.src === 'earshot') return DATA.earshot.find((e) => 'es:' + e.key === it.id)?.ru || it.id;
  if (it.src === 'lumina') return LU_RU[it.id.slice(3)] || it.id;
  if (it.src === 'stemdeck') return 'Дорожка: ' + (STEMS.find(([k]) => 'st:' + k === it.id)?.[1] || '').toLowerCase();
  if (it.id === 'song') return 'Песня «Звук из ничего»';
  if (it.id === 'vo:intro') return 'Голос: «Из тишины…»';
  if (it.id === 'vo:dj') return 'Голос: «Внимание, танцпол»';
  return it.id;
}
function soInit() {
  so.items = DATA.catalog.map((it) => {
    const x = { ...it, name: soName(it) };
    if (it.type === 'stem' || it.type === 'song') { x.bpmAuto = it.bpm; x.bpm = 126; }
    if (it.id === 'st:drums') delete x.key;
    return x;
  });
  const hints = ['type:kick', 'type:amb', 'bpm:120-130', 'dur:<0.5', 'key:Am', 'src:lumina', 'дождь|гром', 'шаги -снег'];
  hints.forEach((h) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = h; b.addEventListener('click', () => { $('#soQ').value = h; soFilter(); }); $('#soHints').appendChild(b); });
  $('#soQ').addEventListener('input', soFilter);
  const cv = $('#soMap');
  cv.addEventListener('pointermove', (e) => { so.hover = soHit(e); soDraw(); });
  cv.addEventListener('pointerleave', () => { so.hover = -1; soDraw(); });
  cv.addEventListener('click', (e) => { const i = soHit(e); if (i >= 0) soPlay(so.shown[i]); });
  soFilter();
}
function soParse(q) {
  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return (it) => terms.every((t) => {
    let neg = false; if (t.startsWith('-')) { neg = true; t = t.slice(1); } if (!t) return true;
    const ok = t.split('|').some((alt) => {
      const m = alt.match(/^(type|bpm|dur|key|src|tag):(.+)$/);
      if (!m) { const hay = (it.name + ' ' + it.id + ' ' + (it.design || '') + ' ' + (TYPE_RU[it.type] || '') + ' ' + (it.tags || []).join(' ')).toLowerCase(); return hay.includes(alt.replace(/ё/g, 'е')) || hay.includes(alt); }
      const [, f, v] = m;
      if (f === 'type') return it.type === v || (TYPE_RU[it.type] || '').startsWith(v);
      if (f === 'src') return it.src.startsWith(v);
      if (f === 'key') return (it.key || '').toLowerCase() === v;
      if (f === 'tag') return (it.tags || []).some((x) => x.includes(v)) || (it.design || '').includes(v);
      const num = f === 'bpm' ? it.bpm : it.dur; if (num == null) return false;
      let r;
      if ((r = v.match(/^([\d.]+)-([\d.]+)$/))) return num >= +r[1] && num <= +r[2];
      if ((r = v.match(/^<([\d.]+)$/))) return num < +r[1];
      if ((r = v.match(/^>([\d.]+)$/))) return num > +r[1];
      return Math.abs(num - +v) < (f === 'bpm' ? 1.5 : 0.25);
    });
    return neg ? !ok : ok;
  });
}
function soFilter() {
  const f = soParse($('#soQ').value); so.shown = so.items.filter(f);
  $('#soBody').innerHTML = so.shown.map((it, i) => `<tr data-i="${i}" class="${so.sel === it.id ? 'on' : ''}"><td><span class="dot" style="background:${SRC_C[it.src]}"></span>${it.name}<span class="src">${it.src}${it.design ? ' · ' + it.design : ''}</span></td><td>${TYPE_RU[it.type] || it.type}</td><td class="num">${fmt(it.dur, 2)} с</td><td class="num">${it.bpm ? fmt(it.bpm, 1) + (it.bpmAuto ? `<span class="src">авто ${fmt(it.bpmAuto, 1)}</span>` : '') : '—'}</td><td>${it.key || '—'}</td><td class="num">${it.centroid} Гц</td><td><button type="button" data-sim="${i}">похожие</button></td></tr>`).join('') || '<tr><td colspan="7" class="muted">Ничего не нашлось. Попробуйте type:fx или bpm:120-130</td></tr>';
  $$('#soBody tr[data-i]').forEach((tr) => tr.addEventListener('click', (e) => { if (e.target.closest('button')) return; soPlay(so.shown[+tr.dataset.i]); }));
  $$('#soBody button[data-sim]').forEach((b) => b.addEventListener('click', () => { const it = so.shown[+b.dataset.sim]; $('#soQ').value = ''; so.shown = [it, ...it.similar.map((id) => so.items.find((x) => x.id === id))]; soRender(it); }));
  soDraw();
}
function soRender(ref) {
  $('#soBody').innerHTML = `<tr><td colspan="7" class="muted">Похожие по звучанию на «${ref.name}» (MFCC, косинусная близость)</td></tr>` + so.shown.map((it, i) => `<tr data-i="${i}" class="${i === 0 ? 'on' : ''}"><td><span class="dot" style="background:${SRC_C[it.src]}"></span>${it.name}<span class="src">${it.src}</span></td><td>${TYPE_RU[it.type] || it.type}</td><td class="num">${fmt(it.dur, 2)} с</td><td class="num">${it.bpm ? fmt(it.bpm, 1) : '—'}</td><td>${it.key || '—'}</td><td class="num">${it.centroid} Гц</td><td></td></tr>`).join('');
  $$('#soBody tr[data-i]').forEach((tr) => tr.addEventListener('click', () => soPlay(so.shown[+tr.dataset.i])));
  soDraw();
}
function soXY(it, w, h) {
  const x = (Math.log(Math.max(100, it.centroid)) - Math.log(100)) / (Math.log(6000) - Math.log(100));
  const y = (Math.log(it.dur + 0.1) - Math.log(0.2)) / (Math.log(95) - Math.log(0.2));
  return [24 + x * (w - 48), h - 24 - Math.max(0, Math.min(1, y)) * (h - 48)];
}
function soHit(e) {
  const cv = $('#soMap'); const r = cv.getBoundingClientRect(); const mx = (e.clientX - r.left) * devicePixelRatio, my = (e.clientY - r.top) * devicePixelRatio;
  let best = -1, bd = 18 * devicePixelRatio; so.shown.forEach((it, i) => { const [x, y] = soXY(it, cv.width, cv.height); const d = Math.hypot(x - mx, y - my); if (d < bd) { bd = d; best = i; } });
  return best;
}
function soDraw() {
  const cv = $('#soMap'); const w = cv.clientWidth * devicePixelRatio, h = cv.clientHeight * devicePixelRatio; if (!w) return;
  cv.width = w; cv.height = h; const g = cv.getContext('2d');
  g.strokeStyle = css('--line'); g.lineWidth = 1;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo((w * i) / 6, 0); g.lineTo((w * i) / 6, h); g.stroke(); g.beginPath(); g.moveTo(0, (h * i) / 6); g.lineTo(w, (h * i) / 6); g.stroke(); }
  const shown = new Set(so.shown.map((x) => x.id));
  so.items.forEach((it) => { if (shown.has(it.id)) return; const [x, y] = soXY(it, w, h); g.fillStyle = css('--line'); g.beginPath(); g.arc(x, y, 3 * devicePixelRatio, 0, 7); g.fill(); });
  so.shown.forEach((it, i) => {
    const [x, y] = soXY(it, w, h); const big = i === so.hover || it.id === so.sel;
    g.fillStyle = SRC_C[it.src]; g.beginPath(); g.arc(x, y, (big ? 9 : 6) * devicePixelRatio, 0, 7); g.fill();
    if (big) { g.font = `${13 * devicePixelRatio}px system-ui`; g.fillStyle = css('--fg'); g.textAlign = x > w * 0.7 ? 'right' : 'left'; g.fillText(it.name, x + (x > w * 0.7 ? -14 : 14) * devicePixelRatio, y + 4 * devicePixelRatio); }
  });
}
redrawers.add(soDraw);
async function soPlay(it) {
  so.sel = it.id; $$('#soBody tr').forEach((tr) => tr.classList.toggle('on', so.shown[+tr.dataset.i]?.id === it.id)); soDraw();
  if (it.src === 'lumina') { const i = lu.mod.recipes.findIndex((r) => 'lu:' + r.id === it.id); if (i >= 0) luHit(i); return; }
  const url = it.src === 'earshot' ? it.file : it.file;
  const buf = await loadBuffer('./' + url);
  const long = buf.duration > 12;
  const s = playBuffer(buf, { offset: long ? (it.type === 'stem' || it.type === 'song' ? 39 : 0) : 0 });
  if (long) setTimeout(() => { try { s.stop(); } catch {} }, 8000);
}

/* ---------- 06 paper-vinyl ---------- */
const pv = { win: null, audioEl: null };
$('#pvStart').addEventListener('click', () => {
  audio();
  const f = document.createElement('iframe'); f.src = './paper-vinyl/index.html'; f.title = 'Диорама paper-vinyl на Three.js'; f.setAttribute('allow', 'autoplay');
  $('#pvStage').appendChild(f); $('#pvStart').remove();
  f.addEventListener('load', () => {
    pv.win = f.contentWindow; const wait = () => {
      const a = f.contentDocument.querySelector('audio'); if (!a || !pv.win.ready) return setTimeout(wait, 100);
      pv.audioEl = a; a.volume = volume; a.play().catch(() => {}); $('#pvPoster').style.visibility = 'hidden';
      $('#pvToggle').disabled = false; $('#pvToggle').textContent = 'Пауза';
      a.addEventListener('play', () => ($('#pvToggle').textContent = 'Пауза')); a.addEventListener('pause', () => ($('#pvToggle').textContent = 'Играть'));
    }; wait();
  });
});
$('#pvToggle').addEventListener('click', () => { const a = pv.audioEl; if (!a) return; a.paused ? a.play() : a.pause(); });
modules.push({ stop() { pv.audioEl && pv.audioEl.pause(); }, volume(v) { if (pv.audioEl) pv.audioEl.volume = v; } });

/* ---------- 06b вертушка ---------- */
const DECK_LEN = 80 * BEAT; // 20 тактов, вырезаны ровно по сетке
const REV_SEC = 1.8;        // 33⅓ об/мин
const dj = { node: null, sr: 44100, len: 0, pos: 0, rate: 0, on: false, pitch: 0, range: 8, nudge: 0, sync: false, metro: false, masterBpm: 124, m0: 0, nextBeat: 0, beatN: 0, hand: false, lastAng: 0, lastT: 0, angle: 0, handTimer: 0, loading: null, kick: null, hat: null, timer: 0, gain: null };
async function djEnsure() {
  if (dj.node) return;
  if (dj.loading) return dj.loading;
  dj.loading = (async () => {
    const c = audio();
    $('#djHint').textContent = 'Загружаю пластинку…';
    await c.audioWorklet.addModule('./deck-worklet.js');
    const buf = await loadBuffer('./media/song/deck.mp3');
    dj.sr = buf.sampleRate; dj.len = buf.length;
    const node = new AudioWorkletNode(c, 'sfn-deck', { numberOfInputs: 0, outputChannelCount: [2] });
    const L = buf.getChannelData(0).slice(), R = (buf.numberOfChannels > 1 ? buf.getChannelData(1) : buf.getChannelData(0)).slice();
    node.port.postMessage({ type: 'buffer', L, R });
    node.port.onmessage = (e) => { dj.pos = e.data.pos; dj.rate = e.data.rate; dj.tpos = e.data.t; };
    dj.gain = c.createGain(); node.connect(dj.gain); dj.gain.connect(master); dj.node = node;
    node.port.postMessage({ type: 'times', brake: +$('#djBrake').value, spin: +$('#djSpin').value });
    djTarget();
    [dj.kick, dj.hat] = await Promise.all([loadBuffer('./media/earshot/kick_1.mp3'), loadBuffer('./media/earshot/hat_1.mp3')]);
    $('#djHint').textContent = 'Тяните пластинку, чтобы скретчить. Отпустите, и мотор вернёт скорость.';
  })();
  return dj.loading;
}
function djTarget() {
  const base = 1 + dj.pitch / 100; let corr = 0;
  if (dj.sync && dj.metro) corr = dj.syncCorr || 0;
  const v = base * (1 + dj.nudge + corr);
  dj.node && dj.node.port.postMessage({ type: 'target', value: v });
}
function djSetPitch(p, fromUser) {
  dj.pitch = Math.max(-dj.range, Math.min(dj.range, p)); $('#djPitch').value = dj.pitch;
  $('#djPitchV').textContent = (dj.pitch > 0 ? '+' : '') + fmt(dj.pitch, 2).replace(/,?0+$/, (m) => (m.startsWith(',') ? ',0' : m)) + '%';
  $('#djBpm').textContent = fmt(BPM_TRACK * (1 + dj.pitch / 100), 1);
  if (fromUser && dj.sync) { dj.sync = false; $('#djSync').setAttribute('aria-pressed', 'false'); }
  djTarget();
}
$('#djStart').addEventListener('click', async () => {
  await djEnsure(); dj.on = !dj.on; $('#djStart').setAttribute('aria-pressed', dj.on);
  dj.node.port.postMessage({ type: 'motor', on: dj.on });
});
$('#djPitch').addEventListener('input', (e) => djSetPitch(+e.target.value, true));
$('#djRange').addEventListener('click', (e) => { dj.range = dj.range === 8 ? 16 : 8; e.currentTarget.textContent = '±' + dj.range + '%'; $('#djPitch').min = -dj.range; $('#djPitch').max = dj.range; djSetPitch(dj.pitch); });
$('#djBrake').addEventListener('input', (e) => { $('#djBrakeV').textContent = fmt(+e.target.value, 2).replace(/0$/, '') + ' с'; dj.node && dj.node.port.postMessage({ type: 'times', brake: +e.target.value, spin: +$('#djSpin').value }); });
$('#djSpin').addEventListener('input', (e) => { $('#djSpinV').textContent = fmt(+e.target.value, 2).replace(/0$/, '') + ' с'; dj.node && dj.node.port.postMessage({ type: 'times', brake: +$('#djBrake').value, spin: +e.target.value }); });
for (const [id, v] of [['#djNudgeL', -0.04], ['#djNudgeR', 0.04]]) {
  const b = $(id);
  const on = (e) => { e.preventDefault(); dj.nudge = v; djTarget(); b.setPointerCapture?.(e.pointerId); };
  const off = () => { dj.nudge = 0; djTarget(); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
}
function setMaster(b) { dj.masterBpm = Math.round(b * 10) / 10; $('#djMaster').textContent = fmt(dj.masterBpm, 1); if (dj.sync) djSyncOn(); }
$('#djMasterDown').addEventListener('click', () => { const ph = metroPhase(); setMaster(dj.masterBpm - 0.5); metroKeepPhase(ph); });
$('#djMasterUp').addEventListener('click', () => { const ph = metroPhase(); setMaster(dj.masterBpm + 0.5); metroKeepPhase(ph); });
function metroPhase() { return dj.metro ? (ctx.currentTime - dj.m0) / (60 / dj.masterBpm) : 0; }
function metroKeepPhase(ph) { if (!dj.metro) return; const P = 60 / dj.masterBpm; dj.m0 = ctx.currentTime - ph * P; dj.beatN = Math.ceil(ph); }
$('#djMetro').addEventListener('click', async (e) => {
  await djEnsure(); dj.metro = !dj.metro; e.currentTarget.setAttribute('aria-pressed', dj.metro);
  if (dj.metro) { dj.m0 = ctx.currentTime + 0.1; dj.beatN = 0; clearInterval(dj.timer); dj.timer = setInterval(metroSched, 25); metroSched(); }
  else { clearInterval(dj.timer); if (dj.sync) { dj.sync = false; $('#djSync').setAttribute('aria-pressed', 'false'); } }
});
function metroSched() {
  const P = 60 / dj.masterBpm;
  while (dj.m0 + dj.beatN * P < ctx.currentTime + 0.12) {
    const t = dj.m0 + dj.beatN * P;
    if (t >= ctx.currentTime - 0.01) {
      const k = ctx.createBufferSource(); k.buffer = dj.kick; const kg = ctx.createGain(); kg.gain.value = dj.beatN % 4 === 0 ? 0.9 : 0.7; k.connect(kg); kg.connect(master); k.start(t);
      const h = ctx.createBufferSource(); h.buffer = dj.hat; const hg = ctx.createGain(); hg.gain.value = 0.35; h.connect(hg); hg.connect(master); h.start(t + P / 2);
    }
    dj.beatN++;
  }
}
function djPhaseErr() {
  // фаза деки и мастера в долях бита на текущий момент
  const now = ctx.currentTime; const posSec = (dj.pos / dj.sr) + (now - (dj.tpos || now)) * dj.rate;
  const dBeat = posSec / BEAT; const mBeat = (now - dj.m0) / (60 / dj.masterBpm);
  let e = (dBeat - mBeat) % 1; if (e > 0.5) e -= 1; if (e < -0.5) e += 1;
  return { e, dBeat, mBeat };
}
function djSyncOn() {
  const need = (dj.masterBpm / BPM_TRACK - 1) * 100;
  if (Math.abs(need) > dj.range) { dj.range = 16; $('#djRange').textContent = '±16%'; $('#djPitch').min = -16; $('#djPitch').max = 16; }
  djSetPitch(need);
}
$('#djSync').addEventListener('click', async () => {
  await djEnsure();
  if (!dj.metro) $('#djMetro').click();
  dj.sync = !dj.sync; $('#djSync').setAttribute('aria-pressed', dj.sync);
  if (dj.sync) { djSyncOn(); if (!dj.on) $('#djStart').click(); }
  else { dj.syncCorr = 0; djTarget(); }
});
setInterval(() => {
  if (!dj.node || !dj.metro) return;
  const { e } = djPhaseErr();
  if (dj.sync && dj.on && !dj.hand) { dj.syncCorr = Math.max(-0.03, Math.min(0.03, -e * 0.25)); djTarget(); }
}, 60);
/* платтер */
const platter = $('#djPlatter');
function angOf(e) { const r = platter.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); }
platter.addEventListener('pointerdown', async (e) => {
  e.preventDefault(); await djEnsure(); platter.setPointerCapture(e.pointerId); platter.classList.add('grab');
  dj.hand = true; dj.lastAng = angOf(e); dj.lastT = performance.now(); dj.node.port.postMessage({ type: 'hand', on: true }); dj.node.port.postMessage({ type: 'handRate', value: 0 });
});
platter.addEventListener('pointermove', (e) => {
  if (!dj.hand) return;
  const a = angOf(e); let d = a - dj.lastAng; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
  const t = performance.now(); const dt = Math.max(4, t - dj.lastT) / 1000;
  const rate = (d / (2 * Math.PI)) * REV_SEC / dt; // оборот пластинки = 1,8 с звука
  dj.node.port.postMessage({ type: 'handRate', value: Math.max(-8, Math.min(8, rate)) });
  dj.lastAng = a; dj.lastT = t;
  clearTimeout(dj.handTimer); dj.handTimer = setTimeout(() => dj.node.port.postMessage({ type: 'handRate', value: 0 }), 40);
});
const release = () => { if (!dj.hand) return; dj.hand = false; platter.classList.remove('grab'); clearTimeout(dj.handTimer); dj.node.port.postMessage({ type: 'hand', on: false }); };
platter.addEventListener('pointerup', release); platter.addEventListener('pointercancel', release);
function drawPlatter() {
  const c = platter, g = c.getContext('2d'), W = c.width, H = c.height, cx = W / 2, cy = H / 2, R = W * 0.44;
  g.clearRect(0, 0, W, H);
  const now = ctx ? ctx.currentTime : 0;
  const posSec = dj.node ? (dj.pos / dj.sr) + (dj.tpos ? (now - dj.tpos) * dj.rate : 0) : 0;
  const ang = (posSec / REV_SEC) * Math.PI * 2;
  // плинт и мат
  g.fillStyle = css('--card'); g.beginPath(); g.arc(cx, cy, R * 1.08, 0, 7); g.fill();
  // точки стробоскопа по краю
  for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2 + (reduced ? 0 : ang * 0.02); g.fillStyle = css('--muted'); g.globalAlpha = 0.5; g.fillRect(cx + Math.cos(a) * R * 1.04 - 1.5, cy + Math.sin(a) * R * 1.04 - 1.5, 3, 3); }
  g.globalAlpha = 1;
  g.save(); g.translate(cx, cy); g.rotate(ang);
  g.fillStyle = css('--vinyl'); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  for (let r = R * 0.38; r < R * 0.98; r += 3) { g.strokeStyle = `rgba(255,255,255,${0.03 + 0.03 * Math.sin(r)})`; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
  const grd = g.createLinearGradient(-R, -R, R, R); grd.addColorStop(0.35, 'rgba(255,255,255,0)'); grd.addColorStop(0.5, 'rgba(255,255,255,.10)'); grd.addColorStop(0.65, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.fillStyle = css('--label'); g.beginPath(); g.arc(0, 0, R * 0.33, 0, 7); g.fill();
  g.fillStyle = css('--acc-ink'); g.textAlign = 'center'; g.font = `800 ${R * 0.06}px system-ui`; g.fillText('ЗВУК ИЗ НИЧЕГО', 0, -R * 0.1);
  g.font = `600 ${R * 0.04}px ui-monospace,monospace`; g.fillText('126 BPM · ACE-STEP 1.5', 0, R * 0.02); g.fillText('33⅓', 0, R * 0.13);
  g.fillStyle = css('--acc-ink'); g.fillRect(-R * 0.012, -R * 0.33, R * 0.024, R * 0.08); // метка-наклейка
  g.fillStyle = '#ccc'; g.beginPath(); g.arc(0, 0, R * 0.025, 0, 7); g.fill();
  g.restore();
  // тонарм: ось в углу, игла на внешних дорожках
  { const px = cx + R * 1.0, py = cy - R * 0.98, tx = cx + R * 0.78 * Math.cos(0.32), ty = cy + R * 0.78 * Math.sin(0.32);
    g.strokeStyle = css('--muted'); g.lineWidth = R * 0.028; g.lineCap = 'round';
    g.beginPath(); g.moveTo(px, py); g.lineTo(tx, ty); g.stroke();
    g.save(); g.translate(tx, ty); g.rotate(Math.atan2(ty - py, tx - px)); g.fillStyle = css('--fg'); g.fillRect(-R * 0.02, -R * 0.045, R * 0.12, R * 0.09); g.restore();
    g.fillStyle = css('--fg'); g.beginPath(); g.arc(px, py, R * 0.075, 0, 7); g.fill(); }
  // фазометр
  if (dj.node) {
    const posBeat = posSec / BEAT; const db = Math.floor(posBeat) % 4;
    $$('#djBeatsD span').forEach((s, i) => s.classList.toggle('on', i === db && dj.rate > 0.05));
    if (dj.metro && ctx) {
      const { e, mBeat } = djPhaseErr(); const mb = ((Math.floor(mBeat) % 4) + 4) % 4;
      $$('#djBeatsM span').forEach((s, i) => s.classList.toggle('on', i === mb && mBeat >= 0));
      const o = $('#djOffset'); const px = Math.max(-0.5, Math.min(0.5, e)) * 100;
      o.style.left = (px < 0 ? 50 + px : 50) + '%'; o.style.width = Math.abs(px) + '%';
      const ms = e * BEAT * 1000 / (1 + dj.pitch / 100);
      $('#djPhaseTxt').textContent = `Фаза: ${ms > 0 ? '+' : ''}${Math.round(ms)} мс ${Math.abs(ms) < 15 ? '· в такт' : ms > 0 ? '· дека спешит' : '· дека отстаёт'}${dj.sync ? ' · SYNC держит фазу' : ''}`;
      dj.lastPhaseMs = ms;
    } else { $$('#djBeatsM span').forEach((s) => s.classList.remove('on')); }
  }
  requestAnimationFrame(drawPlatter);
}
drawPlatter();
modules.push({ stop() {
  if (dj.node) { dj.on = false; dj.node.port.postMessage({ type: 'motor', on: false }); $('#djStart').setAttribute('aria-pressed', 'false'); }
  if (dj.metro) { dj.metro = false; clearInterval(dj.timer); $('#djMetro').setAttribute('aria-pressed', 'false'); }
  dj.sync = false; $('#djSync').setAttribute('aria-pressed', 'false');
} });

/* ---------- 07 голос ---------- */
async function voPlay(buf) {
  const duck = $('#voDuck').checked; const c = audio();
  if (duck) {
    const sbuf = await loadBuffer('./media/song/song.mp3'); const g = c.createGain(); g.connect(master);
    const t = c.currentTime + 0.02; g.gain.setValueAtTime(0.9, t); g.gain.setTargetAtTime(0.25, t + 1.2, 0.08); g.gain.setTargetAtTime(0.9, t + 1.4 + buf.duration, 0.3);
    const s = playBuffer(sbuf, { dest: g, offset: 37.6 }); setTimeout(() => { try { s.stop(); } catch {} }, (buf.duration + 6) * 1000);
    setTimeout(() => playBuffer(buf), 1400);
  } else playBuffer(buf);
}
$$('.vo__clip').forEach((b) => b.addEventListener('click', async () => voPlay(await loadBuffer(`./media/voice/${b.dataset.voice}.mp3`))));
const vo = { tts: null, busy: false };
$('#voGo').addEventListener('click', async () => {
  if (vo.busy) return; vo.busy = true; const st = $('#voState'), prog = $('#voProg'), btn = $('#voGo');
  audio();
  try {
    if (!vo.tts) { st.textContent = 'Загружаю vits-web и onnxruntime-web…'; vo.tts = await import('https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm'); }
    st.textContent = 'Голос ru_RU denis: загрузка и синтез в браузере…';
    const t = performance.now();
    const wav = await vo.tts.predict({ text: $('#voText').value.slice(0, 240) || 'Звук из ничего', voiceId: 'ru_RU-denis-medium' }, (p) => {
      if (p.total) { prog.style.width = Math.round((p.loaded / p.total) * 100) + '%'; st.textContent = `Скачано ${fmt(p.loaded / 1048576, 1)} из ${fmt(p.total / 1048576, 1)} МБ`; }
    });
    prog.style.width = '100%';
    const buf = await audio().decodeAudioData(await wav.arrayBuffer());
    st.textContent = `Озвучено в браузере за ${fmt((performance.now() - t) / 1000, 1)} с · ${fmt(buf.duration, 1)} с речи. Модель сохранена, следующий раз быстрее.`;
    btn.textContent = 'Озвучить ещё'; voPlay(buf);
  } catch (err) {
    st.textContent = 'Не получилось запустить голос в этом браузере: ' + (err && err.message ? err.message.slice(0, 120) : err) + '. Заранее озвученные фразы слева работают всегда.';
  } finally { vo.busy = false; }
});

/* ---------- карточки «Как это сделано» и финал ---------- */
const STARS_DATE = '7 декабря 2026';
const HOW = {
  earshot: { name: 'earshot', repo: 'Leonxlnx/earshot', stars: 6580, lic: 'MIT', mode: 'Сгенерировано заранее',
    what: 'Делает звуковые эффекты по запросу словами. В каталоге 922 дизайна в 384 семействах: интерфейс, фоли, атмосферы, игры, ударные, монтаж и три короткие петли. 309 дизайнов обучены на 692 записях из общественного достояния, но аудиофайлов в репозитории нет: каждый звук рендерится кодом заново. Работает на процессоре, без облака.',
    how: 'pip install "earshot @ git+https://github.com/Leonxlnx/earshot"\nearshot make "footsteps on gravel, walking" -o step.wav --n 3\nearshot sounds --search "rain"',
    here: 'earshot написан на Python с numba, поэтому в браузере не запускается. Мы прогнали 36 запросов на сервере командой earshot make … --n 3 --seed 7: по три дубля на запрос, 107 файлов mp3, 3,8 МБ. Русский текст из поля сопоставляется с этими запросами по ключевым словам. Если совпадения нет, страница честно об этом говорит.',
    note: 'Есть MCP-сервер и плагин Claude Code. Имя earshot на PyPI занято другим проектом, ставить нужно с GitHub.' },
  lumina: { name: 'lumina-sfx', repo: 'LuminaBench/lumina-sfx', stars: 354, lic: 'Код MIT, звуки: Lumina Open Game Audio License 1.0', mode: 'Живое в браузере',
    what: 'Офлайн-студия эффектов для агента: 2882 редактируемых рецепта звука, от нажатия клавиши до прибрежного шторма. Движок на TypeScript считает звук чистым DSP, слои можно комбинировать и выгружать в WAV.',
    how: 'git clone https://github.com/LuminaBench/lumina-sfx\nnpm install\nnpm run search -- "rain"\nnpm run audition -- coin-pickup-chime',
    here: 'Движок engine/ и 16 рецептов, которые обходятся без записей, собраны esbuild в один файл на 32 КБ. При нажатии пэда браузер вызывает renderSound с новым зерном и ручками: высота, скорость, грязь, расстояние, удар, пространство.',
    note: 'Лицензия на звуки разрешает интерактивным демо включать нужные им рецепты. Перепродавать банк рецептов как набор сэмплов нельзя.' },
  remiqora: { name: 'remiqora', repo: 'inikolax/remiqora', stars: 258, lic: 'MIT', mode: 'Сгенерировано заранее',
    what: 'Локальная музыкальная студия с русским интерфейсом: трек из одной фразы (ACE-Step 1.5, YuE, Stable Audio), разбор на дорожки Demucs, секвенсор. Модели занимают от 18 до 90 ГБ.',
    how: 'git clone https://github.com/inikolax/remiqora\ncd remiqora && ./setup_models.sh   # качает модели и закрепляет версии\n# дальше трек делается из интерфейса remiqora',
    here: 'Видеокарты у нас нет, а бесплатная квота Hugging Face Space закончилась. Поэтому мы взяли ACE-Step 1.5 ровно на том коммите, который закрепляет remiqora (ca1e85f, с её патчем), и запустили на процессоре сервера: turbo, 8 шагов, без языковой модели, bf16. 90 секунд музыки посчитались за 128 секунд. Просили 124 BPM, по бочке и басу вышло около 126 BPM. Строки текста подсвечиваются по таймингам, которые Whisper small нашёл в дорожке вокала. Он расслышал «Шаг по гравию, сердце стук» и «Звук из нечего»: модель поёт по-русски, но не идеально.',
    note: 'Веса ACE-Step 1.5 открыты по MIT. Suno и платные API для песни не использовались.' },
  stemdeck: { name: 'stemdeck', repo: 'stemdeckapp/stemdeck', stars: 4761, lic: 'AGPL-3.0', mode: 'Дорожки заранее, сведение живое',
    what: 'Разбирает трек на дорожки (до шести, модель Demucs htdemucs_6s), даёт глушить и солировать, замедлять, зацикливать, менять тональность и включать караоке.',
    how: 'git clone https://github.com/stemdeckapp/stemdeck\n# внутри: demucs>=4.0.1,<4.1 и audio-separator\ndemucs -n htdemucs_6s song.wav   # то же, что делает stemdeck',
    here: 'Песню из сцены 03 мы разложили той же моделью htdemucs_6s (demucs 4.0.x) на процессоре за 17 секунд. Шесть дорожек в mp3 весят 5,9 МБ и грузятся по первому нажатию. Дальше всё делает Web Audio: шесть источников стартуют в одну точку, у каждого свой гейн и анализатор. Петля ставится по сетке 126 BPM.',
    note: 'Замедление здесь работает как на виниле, вместе с тоном. В stemdeck оно сделано без смены тона. Гитару и клавиши модель почти не нашла: в песне их и нет.' },
  sonicator: { name: 'sonicator', repo: 'orange303-afk/sonicator', stars: 17, lic: 'AGPL-3.0-or-later', mode: 'Рецепт повторён',
    what: 'Локальный браузер сэмплов для macOS, Windows и Linux. Индексирует папки, ничего не переписывая, меряет признаки звука, ставит теги, ищет по запросам вида type:kick, bpm:120-130, key:Am, dur:<2 и находит похожие по звучанию.',
    how: 'git clone https://github.com/orange303-afk/sonicator\n# сборка: см. раздел Build в README (десктоп, C/C++)',
    here: 'Сам sonicator десктопный, в браузере его не запустить. Мы повторили его рецепт: для 61 звука страницы librosa посчитала длительность, громкость, яркость (спектральный центроид), темп и тональность, а похожие ищутся по MFCC. Поиск понимает тот же синтаксис. Для песни и дорожек темп исправлен вручную на 126 по сетке, автоматическое значение показано рядом, как это делает sonicator.',
    note: 'В посте у репозитория было 16 звёзд, 7 декабря стало 17.' },
  'paper-vinyl': { name: 'paper-vinyl', repo: 'Rain-dust/paper-vinyl', stars: 150, lic: 'MIT', mode: 'Живое в браузере',
    what: 'Навык для агента: строит на вращающейся пластинке маленький мир, который разворачивается за первый оборот, а один предмет двигается ровно на акцентах музыки. Текущая версия 4.2.0 сделана на чистом Three.js и умеет выгружать готовый ролик.',
    how: 'npx --yes skills add Rain-dust/paper-vinyl --skill paper-vinyl --agent codex --copy --yes\npython skills/paper-vinyl/scripts/new_project.py --audio excerpt.m4a --score score.json --out my-vinyl\ncd my-vinyl && python serve.py',
    here: 'Проект создан генератором new_project.py из 11,4 секунды дропа нашей песни и таблицы из 11 акцентов, которые мы посчитали по бочке через такт. Мы поменяли только index.html: язык и скрытые штатные контролы, чтобы звуком управляла эта страница. Сцена рендерится Three.js у вас в браузере.',
    note: 'Вертушка ниже сделана для этой страницы отдельно: AudioWorklet читает пластинку с любой скоростью, в том числе назад. Так работают скретч, тормоз, разгон и SYNC по сетке 126 BPM.' },
  voicestudio: { name: 'VoiceStudio', repo: 'debpalash/VoiceStudio', stars: 124475, lic: 'AGPL-3.0', mode: 'Заранее и живое',
    what: 'Студия голоса: клонирование, дизайн голоса и дубляж видео на многих движках. Основной движок OmniVoice, его веса только для некоммерческого использования. Среди движков есть sherpa-onnx с голосами Piper.',
    how: 'git clone https://github.com/debpalash/VoiceStudio\n# установка и запуск: см. README\n# движок sherpa-onnx берёт голос Piper, например vits-piper-ru_RU-denis-medium',
    here: 'Две фразы озвучены заранее на сервере движком sherpa-onnx 1.12 с голосом Piper ru_RU denis. Живой вариант запускает тот же голос в браузере через vits-web и onnxruntime-web: модель 63 МБ скачивается с Hugging Face только по кнопке и сохраняется в браузере.',
    note: 'Датасет голоса denis под CC0. OmniVoice мы не запускали: веса некоммерческие и нужны большие ресурсы.' },
};
const HOW_SHORT = { earshot: 'Звук из слов: 36 запросов × 3 дубля', lumina: 'Клавиатура из 16 эффектов с ручками', remiqora: 'Песня из фразы (ACE-Step 1.5 на CPU)', stemdeck: 'Шесть дорожек: mute, solo, петля, караоке', sonicator: 'Каталог 61 звука с поиском и картой', 'paper-vinyl': 'Диорама на пластинке (Three.js)', voicestudio: 'Русский голос Piper' };
const MODE_HERE = { earshot: 'заранее, earshot на CPU', lumina: 'живое, синтез в браузере', remiqora: 'заранее, ACE-Step 1.5 на CPU', stemdeck: 'дорожки заранее, сведение живое', sonicator: 'рецепт повторён, признаки заранее', 'paper-vinyl': 'живое, Three.js', voicestudio: 'заранее и живое (63 МБ по кнопке)' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function openHow(k) {
  const h = HOW[k];
  $('#howBody').innerHTML = `<h3>${h.name}</h3><p class="repo"><a href="https://github.com/${h.repo}" target="_blank" rel="noopener">github.com/${h.repo}</a> · ${h.stars.toLocaleString('ru-RU')} звёзд на ${STARS_DATE} · ${h.lic}</p>
  <p><span class="badge ${/Живое/.test(h.mode) ? 'badge--live' : /Рецепт/.test(h.mode) ? 'badge--recipe' : 'badge--pre'}">${h.mode}</span></p>
  <h4>Что делает</h4><p>${h.what}</p><h4>Как подключить</h4><pre><code>${esc(h.how)}</code></pre><h4>Как это работает на странице</h4><p>${h.here}</p><h4>Важно</h4><p>${h.note}</p>`;
  $('#how').showModal();
}
$$('[data-how]').forEach((b) => b.addEventListener('click', () => openHow(b.dataset.how)));
$('#how').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#finBody').innerHTML = Object.entries(HOW).map(([k, h]) => `<tr><td><a href="https://github.com/${h.repo}" target="_blank" rel="noopener">${h.repo}</a></td><td>${HOW_SHORT[k]}</td><td>${MODE_HERE[k]}</td><td>${h.lic}</td><td class="num">${h.stars.toLocaleString('ru-RU')}</td></tr>`).join('');

/* ---------- старт ---------- */
applyTheme();
ready.then(() => { esInit(); sdInit(); soInit(); drawSong(); luInit().then(() => soDraw()); }).catch((e) => console.error(e));
addEventListener('resize', () => { clearTimeout(window.__rz); window.__rz = setTimeout(redrawAll, 120); });

// для автоматических проверок
window.__sfn = {
  get ctxState() { return ctx ? ctx.state : 'none'; },
  levels, get dj() { return { pos: dj.pos, rate: dj.rate, on: dj.on, sync: dj.sync, pitch: dj.pitch, phaseMs: dj.lastPhaseMs, metro: dj.metro }; },
  get stems() { return { playing: sd.playing, levels: sd.levels, pos: sdPos() }; },
  get lumina() { return { renders: lu.renders, lastMs: lu.lastMs }; },
  get song() { return { playing: song.playing, pos: songPos() }; },
  // запись общего выхода для проверочного видео; на странице не вызывается
  recordStart() { audio(); const d = ctx.createMediaStreamDestination(); analyser.connect(d); const r = new MediaRecorder(d.stream); const parts = []; r.ondataavailable = (e) => parts.push(e.data); r.start(); this._rec = { r, parts }; return performance.now(); },
  async recordStop() { const { r, parts } = this._rec; await new Promise((ok) => { r.onstop = ok; r.stop(); }); const b = new Blob(parts, { type: r.mimeType }); const a = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode.apply(null, a.subarray(i, i + 32768)); return btoa(s); },
};
