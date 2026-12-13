/* Susun Kata — game edukasi bahasa Inggris */
(function () {
  'use strict';
  const VERSION = 4, VDATE = '13 Des 2026';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const LEVELS = ['Mudah', 'Sedang', 'Sulit'];
  const LEVEL_DESC = ['Untuk anak SD: kata pendek, huruf pas, ada gambar.', 'Kata 6–8 huruf, 2 huruf pengecoh, kalimat contoh.', 'Kata atau frasa panjang, 3 pengecoh, tanpa gambar.'];
  const DECOYS = [0, 2, 3];
  const PER_SESSION = 5;

  /* ---------- Ikon ---------- */
  const I = {
    star: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
    starO: '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
    spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19.5 5.5a9 9 0 0 1 0 13"/></svg>',
    slow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    erase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H9L4 15l10-10 7 7-6 6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 13l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 15.3l2-.3z" fill="currentColor"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    fire: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
    kid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/><path d="M9 3.8c1-1 2-1.3 3-1.3"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>'
  };
  const OWL = '<svg viewBox="0 0 100 100" role="img" aria-label="Ollie si burung hantu"><ellipse cx="50" cy="58" rx="34" ry="36" fill="#9C6B4E"/><path d="M22 32 L28 12 L42 26 Z" fill="#9C6B4E"/><path d="M78 32 L72 12 L58 26 Z" fill="#9C6B4E"/><ellipse cx="50" cy="70" rx="20" ry="21" fill="#FFE3C2"/><circle cx="37" cy="45" r="13" fill="#fff"/><circle cx="63" cy="45" r="13" fill="#fff"/><circle cx="39" cy="46" r="6" fill="#2B2D42"/><circle cx="61" cy="46" r="6" fill="#2B2D42"/><circle cx="41" cy="44" r="2" fill="#fff"/><circle cx="63" cy="44" r="2" fill="#fff"/><path d="M45 56 L55 56 L50 64 Z" fill="#FF9F43"/></svg>';
  const TOPIC_ICON = {
    perjalanan: '<rect x="4" y="7" width="16" height="13" rx="2.5"/><path d="M9 7V4h6v3M9 11v6M15 11v6"/>',
    dapur: '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
    pekerjaan: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
    perasaan: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    rumah: '<path d="M3 11l9-7 9 7v9h-6v-5h-6v5H3z"/>',
    alam: '<path d="M12 21v-6M12 3l6 9H6z"/><path d="M12 8l7 9H5z"/>',
    kesehatan: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
    belanja: '<path d="M3 4h2l2.5 11h11L21 8H6.2"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
    sekolah: '<path d="M4 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H4zM20 5h-6"/><path d="M14 8a3 3 0 0 1 3-3h3v12h-3a3 3 0 0 0-3 3"/>',
    olahraga: '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/>',
    cuaca: '<circle cx="8" cy="8" r="3.5"/><path d="M8 1.5v1.5M2.5 8H1M3.6 3.6l1 1"/><path d="M8 20a4 4 0 0 1 .5-8 5 5 0 0 1 9.5 1.5A3.3 3.3 0 0 1 18 20z"/>',
    kota: '<path d="M3 21V9h6v12M9 21V4h7v17M16 21v-9h5v9"/><path d="M12 8v1M12 12v1M12 16v1"/>'
  };

  /* ---------- Bank soal ---------- */
  const TOPICS = [], KIDS = [], ALLT = [], WORDS = {}, BY = {};
  const KIDS_ICON = { 'sd-angka': '🔢', 'sd-warna': '🎨', 'sd-hewan': '🐶', 'sd-buah': '🍎', 'sd-tubuh': '🙋', 'sd-keluarga': '👨‍👩‍👧', 'sd-kelas': '🏫', 'sd-mainan': '🧸', 'sd-bentuk': '🔺', 'sd-hari': '📅' };
  (function parse() {
    let t = null, lvl = 0;
    window.WORDS_RAW.split('\n').forEach((line) => {
      line = line.trim(); if (!line) return;
      if (line[0] === '@') { const p = line.slice(1).split('|'); t = { id: p[0], name: p[1], color: p[2], kids: p[3] === 'sd' }; ALLT.push(t); (t.kids ? KIDS : TOPICS).push(t); BY[t.id] = [[], [], []]; return; }
      if (line[0] === '#') { lvl = (+line[1]) - 1; return; }
      const p = line.split('|');
      const w = { key: t.id + ':' + p[0], topic: t.id, lvl, en: p[0], id: p[1], say: p[2], sen: p[3], arti: p[4], emo: p[5] || '' };
      WORDS[w.key] = w; BY[t.id][lvl].push(w.key);
    });
  })();
  const ALL = Object.keys(WORDS);
  const topicOf = (id) => ALLT.find((t) => t.id === id);
  const lvName = (w) => topicOf(w.topic).kids ? 'Anak SD' : LEVELS[w.lvl];

  /* ---------- Penyimpanan ---------- */
  const KEY = 'susunkata-v1';
  const DEF = { v: 1, stars: 0, starsTotal: 0, level: 1, autoLevel: true, prog: {}, review: [], recent: [], streak: { last: '', count: 0 }, daily: { date: '', done: false }, theme: 'taman', mode: 'auto', sfx: true, voice: true, spell: true, slow: false, reduce: false, session: null, last: null };
  function migrate(s) {
    if (!s || typeof s !== 'object') return clone(DEF);
    const out = Object.assign(clone(DEF), s);
    if (!out.prog || typeof out.prog !== 'object') out.prog = {};
    if (!Array.isArray(out.review)) out.review = [];
    out.review = out.review.filter((k) => WORDS[k]);
    if (out.session && (!out.session.keys || !out.session.keys.every((k) => WORDS[k]))) out.session = null;
    if (!window.THEMES.some((t) => t.id === out.theme)) out.theme = 'taman';
    out.v = 1;
    return out;
  }
  let S;
  try { S = migrate(JSON.parse(localStorage.getItem(KEY))); } catch (e) { S = clone(DEF); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const yesterday = () => { const d = new Date(Date.now() - 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function seeded(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function shuffle(a, r) { r = r || Math.random; a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const known = (k) => S.prog[k] && S.prog[k].ok > 0;
  const knownCount = () => ALL.filter(known).length;

  /* ---------- Suara efek ---------- */
  let AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, dur, type, vol, when, glide) {
    const c = ac(); if (!c) return;
    const t = c.currentTime + (when || 0), o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(50, f * glide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
  }
  const PACKS = { soft: { w: 'sine', f: 660 }, chime: { w: 'sine', f: 988 }, chip: { w: 'square', f: 523 }, wood: { w: 'triangle', f: 330 }, water: { w: 'sine', f: 520, g: 1.9 }, synth: { w: 'sawtooth', f: 440 } };
  function sfx(ev) {
    if (!S.sfx) return;
    const p = PACKS[TH.sound] || PACKS.soft, v = (p.w === 'square' || p.w === 'sawtooth') ? 0.05 : 0.13, g = p.g || 0;
    if (ev === 'tap') tone(p.f * 1.5, 0.06, p.w, v * 0.5, 0, g);
    else if (ev === 'place') tone(p.f, 0.1, p.w, v, 0, g);
    else if (ev === 'back') tone(p.f * 0.75, 0.09, p.w, v * 0.8);
    else if (ev === 'wrong') { tone(p.f * 0.5, 0.18, p.w, v); tone(p.f * 0.42, 0.24, p.w, v, 0.13); }
    else if (ev === 'right') [1, 1.26, 1.5, 2].forEach((m, i) => tone(p.f * m, 0.2, p.w, v, i * 0.09, g));
    else if (ev === 'win') [1, 1.26, 1.5, 2, 1.5, 2].forEach((m, i) => tone(p.f * m, 0.22, p.w, v, i * 0.11));
  }

  /* ---------- Pengucapan ---------- */
  let voice = null;
  function pickVoice() {
    try {
      const vs = speechSynthesis.getVoices();
      voice = vs.find((v) => /en[-_]US/i.test(v.lang) && /Google|Samantha|Microsoft|Natural/i.test(v.name)) || vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
    } catch (e) { }
  }
  if ('speechSynthesis' in window) { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { } }
  function speak(text, opt) {
    opt = opt || {};
    if (!S.voice || !('speechSynthesis' in window)) { if (opt.end) setTimeout(opt.end, 300); return false; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(opt.raw ? text : text.toLowerCase());
      u.lang = 'en-US'; if (voice) u.voice = voice;
      u.rate = opt.rate || (S.slow ? 0.7 : 0.9);
      let done = false; const fin = () => { if (done) return; done = true; opt.end && opt.end(); };
      u.onend = fin; u.onerror = fin;
      if (opt.end) setTimeout(fin, opt.max || 6000);
      speechSynthesis.speak(u);
      return true;
    } catch (e) { opt.end && opt.end(); return false; }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && 'speechSynthesis' in window) speechSynthesis.cancel(); });

  /* ---------- Tema hidup ---------- */
  const SH = window.THEME_SHAPES, DECO = window.THEME_DECO;
  let TH = window.THEMES[0];
  const themeById = (id) => window.THEMES.find((t) => t.id === id) || window.THEMES[0];
  function hex(c) { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(c.substr(i, 2), 16)); }
  function mix(a, b, t) { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v * (1 - t) + B[i] * t).toString(16).padStart(2, '0')).join(''); }
  function isLight(c) { if (!/^#/.test(c)) return false; const [r, g, b] = hex(c); return (r * 299 + g * 587 + b * 114) / 1000 > 150; }
  const prefersDark = () => window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  const reduced = () => S.reduce || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function palette(t) {
    const c = Object.assign({ accentText: '#FFFFFF', ok: '#2E9E5B', bad: '#E5484D' }, t.c);
    const wantDark = S.mode === 'dark' || (S.mode === 'auto' && prefersDark());
    c.isDark = !!t.dark;
    if (!t.dark && wantDark) {
      const base = '#0F1222';
      c.bg = 'radial-gradient(circle at 30% 0%,' + mix(t.c.accent, base, 0.72) + ' 0%,' + base + ' 75%)';
      c.text = '#F2F4F8'; c.sub = mix(t.c.accent, '#FFFFFF', 0.55); c.card = '#1C2036'; c.cardText = '#F2F4F8'; c.line = 'rgba(255,255,255,.16)';
      c.isDark = true; c.forcedDark = true;
    }
    return c;
  }
  function applyTheme(t) {
    TH = t;
    const c = palette(t), r = document.documentElement.style;
    ['bg', 'text', 'sub', 'card', 'cardText', 'line', 'accent', 'accentDark', 'accentText', 'accent2', 'tile', 'tileText', 'tileShadow', 'ok', 'bad'].forEach((k) => r.setProperty('--' + k, c[k]));
    r.setProperty('--title', "'" + t.font + "'");
    r.setProperty('--wordFont', "'" + (t.wordFont || t.font) + "'");
    r.setProperty('--bgSolid', isLight(c.text) ? '#14162A' : '#FFFFFF');
    r.setProperty('--navBg', c.isDark ? 'rgba(14,16,32,.88)' : 'rgba(255,255,255,.92)');
    r.setProperty('--navText', c.isDark ? '#EEF0F8' : '#2B2D42');
    document.body.className = document.body.className.replace(/\bcs-\S+/g, '').replace(/\bdarkmode\b/g, '').trim() + ' cs-' + t.cs + (c.forcedDark ? ' darkmode' : '');
    document.body.classList.toggle('reduce', !!S.reduce);
    document.body.classList.toggle('playing', cur === 'game');
    const meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', t.c.accent);
    const fl = $('#themeFont');
    if (t.fontQ && t.font !== 'Fredoka') fl.href = 'https://fonts.googleapis.com/css2?family=' + t.fontQ + '&display=swap'; else fl.removeAttribute('href');
    renderParts(t, c);
  }
  function shapeSvg(s) { return '<svg viewBox="0 0 24 24" fill="currentColor">' + (SH[s] || SH.circle) + '</svg>'; }
  function renderParts(t) {
    const box = $('#parts'), deco = $('#deco');
    box.innerHTML = ''; deco.innerHTML = ''; deco.className = '';
    if (t.deco && DECO[t.deco]) { deco.innerHTML = DECO[t.deco]; deco.className = 'pos-' + (t.decoPos || 'br'); }
    if (t.still || reduced()) return;
    const frag = document.createDocumentFragment();
    (t.extra || []).forEach((x) => {
      if (x === 'shooting') for (let i = 0; i < 2; i++) { const e = document.createElement('i'); e.className = 'shoot'; e.style.animationDelay = (i * 3.5 + 1) + 's'; frag.appendChild(e); }
      if (x === 'waves') { const e = document.createElement('div'); e.className = 'waves'; e.innerHTML = '<svg viewBox="0 0 800 70" preserveAspectRatio="none"><path d="M0 30 Q50 10 100 30 T200 30 T300 30 T400 30 T500 30 T600 30 T700 30 T800 30 V70 H0Z" fill="rgba(255,255,255,.35)"/><path d="M0 45 Q50 28 100 45 T200 45 T300 45 T400 45 T500 45 T600 45 T700 45 T800 45 V70 H0Z" fill="rgba(255,255,255,.25)"/></svg>'; frag.appendChild(e); }
      if (x === 'aurora') for (let i = 0; i < 2; i++) { const e = document.createElement('i'); e.className = 'aur'; e.style.top = (i * 14 + 4) + 'vh'; e.style.animationDelay = (-i * 5) + 's'; if (i) e.style.background = 'linear-gradient(90deg,transparent,#B48CFF 35%,#5CFFC4 70%,transparent)'; frag.appendChild(e); }
    });
    (t.parts || []).forEach((p) => {
      for (let i = 0; i < p.n; i++) {
        const e = document.createElement('i'); const size = rnd(p.size[0], p.size[1]); const d = rnd(p.dur[0], p.dur[1]);
        e.className = 'p ' + p.t + (p.glow ? ' glow' : '');
        e.style.color = p.col[i % p.col.length];
        e.style.setProperty('--x', rnd(-5, 100).toFixed(1) + 'vw');
        e.style.setProperty('--y', rnd(0, 95).toFixed(1) + 'vh');
        e.style.setProperty('--d', d.toFixed(2) + 's');
        e.style.setProperty('--dl', (-rnd(0, d)).toFixed(2) + 's');
        e.style.setProperty('--sw', rnd(-60, 60).toFixed(0) + 'px');
        if (p.op) e.style.setProperty('--op', p.op), e.style.opacity = p.op;
        if (p.spin) e.style.setProperty('--rot', '180deg');
        if (p.t === 'code') { e.style.fontSize = size + 'px'; let s = ''; const ch = '01<>/{}#$ABCDEFXYZ'; for (let k = 0; k < 10; k++) s += ch[Math.floor(Math.random() * ch.length)]; e.textContent = s; }
        else if (p.t === 'rain') { e.style.height = size + 'px'; }
        else { e.style.width = size + 'px'; e.style.height = size + 'px'; e.innerHTML = shapeSvg(p.s); }
        frag.appendChild(e);
      }
    });
    box.appendChild(frag);
  }
  function sparksAt(x, y) {
    if (reduced() || TH.still) return;
    const c = palette(TH), cols = [c.accent, c.accent2, c.tile], host = $('#sparks');
    for (let i = 0; i < 7; i++) {
      const e = document.createElement('i'); e.className = 'spark'; const a = Math.PI * 2 * i / 7 + rnd(-0.3, 0.3), dist = rnd(30, 60);
      e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.color = cols[i % 3];
      e.style.setProperty('--dx', Math.cos(a) * dist + 'px'); e.style.setProperty('--dy', Math.sin(a) * dist + 'px');
      e.innerHTML = shapeSvg(TH.spark); host.appendChild(e); setTimeout(() => e.remove(), 850);
    }
  }
  function confetti(n) {
    if (reduced()) return;
    const c = palette(TH), cols = [c.accent, c.accent2, c.tile, '#FFD166', '#7FD8FF'], host = $('#sparks');
    for (let i = 0; i < (n || 40); i++) {
      const e = document.createElement('i'); e.className = 'conf'; const d = rnd(1.6, 3);
      e.style.setProperty('--x', rnd(0, 100) + 'vw'); e.style.setProperty('--sw', rnd(-80, 80) + 'px'); e.style.setProperty('--d', d + 's');
      e.style.animationDelay = rnd(0, 0.5) + 's'; e.style.color = cols[i % cols.length];
      const s = rnd(10, 18); e.style.width = s + 'px'; e.style.height = s + 'px';
      e.innerHTML = shapeSvg(TH.confetti); host.appendChild(e); setTimeout(() => e.remove(), (d + 0.6) * 1000);
    }
  }
  function wipeTo(t, x, y, after) {
    if (reduced()) { applyTheme(t); after && after(); return; }
    const w = $('#wipe'), c = palette(t);
    x = x == null ? innerWidth / 2 : x; y = y == null ? innerHeight / 2 : y;
    w.style.background = c.bg; w.style.display = 'block'; w.style.opacity = 1;
    const a = w.animate([{ clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' }, { clipPath: 'circle(150vmax at ' + x + 'px ' + y + 'px)' }], { duration: 420, easing: 'ease-in' });
    a.onfinish = () => {
      w.style.clipPath = 'circle(150vmax at 50% 50%)'; applyTheme(t); after && after();
      const b = w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260 });
      b.onfinish = () => { w.style.display = 'none'; w.style.clipPath = 'circle(0 at 50% 50%)'; };
    };
  }

  /* ---------- Pesan & dialog ---------- */
  let toastT = 0;
  function showToast(msg, ms) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms || 2400); }
  let modalCancel = null;
  const modalOpen = () => $('#modal').classList.contains('on');
  function openModal(o) {
    const m = $('#modal'), card = $('.card', m);
    card.innerHTML = '<h2>' + esc(o.title) + '</h2>' + (o.text ? '<p>' + esc(o.text) + '</p>' : '') + (o.html || '') +
      '<div class="acts">' + o.buttons.map((b, i) => '<button class="btn ' + (b.cls || 'second') + '" data-mb="' + i + '">' + esc(b.label) + '</button>').join('') + '</div>';
    modalCancel = o.onCancel || null;
    $$('[data-mb]', card).forEach((el) => el.addEventListener('click', () => { const b = o.buttons[+el.dataset.mb]; closeModal(); b.act && b.act(); }));
    $('#scrim').classList.add('on'); m.classList.add('on');
    setTimeout(() => { const f = $('[data-mb]', card); f && f.focus({ preventScroll: true }); }, 30);
  }
  function closeModal() { $('#modal').classList.remove('on'); if (!sheetOpen()) $('#scrim').classList.remove('on'); modalCancel = null; }
  const sheetOpen = () => $('#sheet').classList.contains('on');
  function openSheet(html, bind) { const s = $('#sheet'); $('.card', s).innerHTML = html; bind && bind($('.card', s)); $('#scrim').classList.add('on'); s.classList.add('on'); }
  function closeSheet() { $('#sheet').classList.remove('on'); if (!modalOpen()) $('#scrim').classList.remove('on'); }
  $('#scrim').addEventListener('click', () => { if (modalOpen()) { const cb = modalCancel; closeModal(); cb && cb(); } else if (sheetOpen()) closeSheet(); });

  /* ---------- Navigasi ---------- */
  let cur = 'home', pendingReload = false;
  const NAVS = ['home', 'topics', 'kids', 'kamus', 'tema', 'atur'];
  function go(name, opt) {
    opt = opt || {};
    const prev = cur; cur = name;
    if ('speechSynthesis' in window && prev !== name) speechSynthesis.cancel();
    closeSheet();
    $$('.screen').forEach((s) => s.classList.remove('on', 'enter'));
    const el = $('#s-' + name);
    RENDER[name](el);
    el.classList.add('on');
    if (prev !== name && !opt.noAnim) { void el.offsetWidth; el.classList.add('enter'); }
    const nav = $('#nav'), showNav = NAVS.includes(name);
    nav.classList.toggle('on', showNav);
    document.documentElement.style.setProperty('--navH', showNav ? (nav.offsetHeight || 70) + 'px' : '0px');
    $$('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.go === name));
    document.body.classList.toggle('playing', name === 'game');
    if (name === 'game') requestAnimationFrame(fitGame);
    if (name === 'home' && pendingReload) location.reload();
  }
  $('#nav').addEventListener('click', (e) => { const b = e.target.closest('button[data-go]'); if (b && b.dataset.go !== cur) go(b.dataset.go); });

  const timeGreet = () => { const h = new Date().getHours(); return h < 4 ? 'Selamat malam' : h < 10 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; };
  const pointIcon = () => '<span style="color:' + palette(TH).accent + '">' + shapeSvg(TH.spark) + '</span>';
  function topicLevelKnown(tid, lvl) { return BY[tid][lvl].filter(known).length; }
  function suggestTopic() { let best = TOPICS[0], bs = 1e9; TOPICS.forEach((t) => { const k = topicLevelKnown(t.id, S.level); if (k < BY[t.id][S.level].length && k < bs) { bs = k; best = t; } }); return best; }

  /* ---------- Beranda ---------- */
  function renderHome(el) {
    const ss = S.session, rev = S.review.length, dDone = S.daily.date === today() && S.daily.done;
    const streak = (S.streak.last === today() || S.streak.last === yesterday()) ? S.streak.count : 0;
    let say;
    if (ss) say = 'Sesi ' + sessionName(ss) + ' belum selesai. Tinggal ' + (ss.keys.length - ss.idx) + ' soal lagi!';
    else if (rev) say = 'Ada ' + rev + ' kata yang perlu diulang. Yuk taklukkan!';
    else if (!dDone) say = 'Tantangan harian sudah menunggu. Siap?';
    else say = 'Pilih topik dan tambah kosakata barumu!';
    const sug = suggestTopic(), kc = knownCount();
    el.innerHTML = '<div class="wrap"><div class="homeGrid"><div class="homeR">' +
      '<div class="row"><div class="grow"><div class="greet">' + timeGreet() + '! ' + esc(TH.greet) + '…</div><div class="hello t">Halo, Sobat!</div></div>' +
      '<span class="pill" aria-label="' + S.stars + ' ' + esc(TH.point) + '">' + pointIcon() + S.stars + ' <span style="font-weight:800;opacity:.75">' + esc(TH.point) + '</span></span></div>' +
      '<div class="card mascot">' + OWL + '<div class="grow"><div class="say">"' + esc(say) + '"</div><div class="sub" style="color:inherit;opacity:.8;margin-top:4px;display:flex;align-items:center;gap:4px"><span style="color:#FF7A1A;width:18px;height:18px;display:inline-block">' + I.fire + '</span>' + streak + ' hari beruntun</div></div></div>' +
      '<div class="lv" role="group" aria-label="Tingkat kesulitan"><span class="lab">Tingkat</span>' + LEVELS.map((n, i) => '<button data-lv="' + i + '" aria-pressed="' + (i === S.level) + '" class="' + (i === S.level ? 'on' : '') + '">' + n + '</button>').join('') + '</div>' +
      '<div class="sub" style="margin-top:-6px;display:flex;gap:6px;align-items:center">' + (S.autoLevel ? '<span style="width:16px;height:16px;display:inline-block">' + I.auto + '</span>' : '') + esc(LEVEL_DESC[S.level]) + '</div>' +
      '<button class="cta" id="cta"><span class="ic">' + I.play + '</span><span class="grow"><span class="big">' + (ss ? 'Lanjut Main' : 'Mulai Main') + '</span><span class="small">' + (ss ? esc(sessionName(ss)) + ' · Soal ' + (ss.idx + 1) + ' dari ' + ss.keys.length : 'Topik: ' + esc(sug.name) + ' · ' + LEVELS[S.level]) + '</span></span></button>' +
      '</div><div class="homeR">' +
      '<div class="duo"><button class="card mini" id="daily"><span class="h"><span style="color:var(--accent)">' + I.cal + '</span>Tantangan Harian</span><span class="d">' + (dDone ? 'Selesai! Kembali besok ya.' : '5 soal campuran · +5 ' + esc(TH.point)) + '</span></button>' +
      '<button class="card mini" id="review"><span class="h"><span style="color:var(--accent)">' + I.repeat + '</span>Ulangi Kata Sulit</span><span class="d">' + (rev ? rev + ' kata menunggu' : 'Belum ada, hebat!') + '</span></button></div>' +
      '<button class="card mini" id="kamusCard"><span class="h"><span style="color:var(--accent)">' + I.book + '</span><span class="grow">Kosakata dikuasai</span><span style="font-weight:900">' + kc + ' / ' + ALL.length + '</span></span><span class="bar"><i style="width:' + (kc / ALL.length * 100).toFixed(1) + '%"></i></span></button>' +
      '<div class="row"><button class="btn kidsBtn grow" id="toKids"><span style="width:22px;height:22px;display:inline-block">' + I.kid + '</span>Anak SD</button><button class="btn second grow" id="toTopics">Topik lain</button></div>' +
      '<div class="tmini"><div class="sub" style="color:var(--text);font-weight:900;font-size:16px">Pilih Topik · ' + LEVELS[S.level] + '</div><div class="topics">' + TOPICS.map(topicBtn).join('') + '</div></div>' +
      '</div></div></div>';
    $$('[data-lv]', el).forEach((b) => b.addEventListener('click', () => { S.level = +b.dataset.lv; save(); renderHome(el); }));
    $('#cta', el).addEventListener('click', () => { if (S.session) resumeSession(); else newSession('topic', { topic: sug.id }); });
    $('#daily', el).addEventListener('click', () => { if (dDone) { showToast('Tantangan hari ini sudah selesai. Kembali besok!'); return; } confirmReplace(() => newSession('daily')); });
    $('#review', el).addEventListener('click', () => { if (!S.review.length) { showToast('Belum ada kata sulit. Pertahankan!'); return; } confirmReplace(() => newSession('review')); });
    $('#kamusCard', el).addEventListener('click', () => go('kamus'));
    $('#toTopics', el).addEventListener('click', () => go('topics'));
    $('#toKids', el).addEventListener('click', () => go('kids'));
    $$('[data-t]', el).forEach((b) => b.addEventListener('click', () => confirmReplace(() => newSession('topic', { topic: b.dataset.t }))));
  }
  function topicBtn(t) { const k = topicLevelKnown(t.id, S.level); return '<button class="card topic" data-t="' + t.id + '"><span class="row"><span class="ico" style="background:' + t.color + '"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + TOPIC_ICON[t.id] + '</svg></span><span class="nm">' + esc(t.name) + '</span></span><span class="bar"><i style="width:' + (k / BY[t.id][S.level].length * 100) + '%;background:' + t.color + '"></i></span><span class="sub" style="color:inherit;opacity:.8;font-size:12px">' + k + ' / ' + BY[t.id][S.level].length + ' kata dikuasai</span></button>'; }
  function sessionName(ss) { return ss.kind === 'daily' ? 'Tantangan Harian' : ss.kind === 'review' ? 'Ulangi Kata Sulit' : topicOf(ss.topic).name; }

  /* ---------- Anak SD ---------- */
  function renderKids(el) {
    el.innerHTML = '<div class="wrap"><div class="head"><button class="icon-btn" id="kdBack" aria-label="Kembali ke Beranda">' + I.back + '</button><div class="grow"><div class="ttl t">Anak SD</div><div class="sub">Kata pertama dalam bahasa Inggris · ' + KIDS.length + ' topik</div></div></div>' +
      '<div class="scroll"><div class="topics kidsGrid">' + KIDS.map((t) => { const n = BY[t.id][0].length, k = BY[t.id][0].filter(known).length; return '<button class="card topic kid" data-kt="' + t.id + '"><span class="kemo" style="background:' + t.color + '26" aria-hidden="true">' + KIDS_ICON[t.id] + '</span><span class="nm">' + esc(t.name) + '</span><span class="bar"><i style="width:' + (k / n * 100) + '%;background:' + t.color + '"></i></span><span class="sub" style="color:inherit;opacity:.8;font-size:12px">' + k + ' / ' + n + ' kata</span></button>'; }).join('') + '</div></div></div>';
    $('#kdBack', el).addEventListener('click', () => go('home'));
    $$('[data-kt]', el).forEach((b) => b.addEventListener('click', () => confirmReplace(() => newSession('kids', { topic: b.dataset.kt }))));
  }
  function confirmReplace(fn) {
    if (!S.session) { fn(); return; }
    openModal({ title: 'Mulai sesi baru?', text: 'Sesi ' + sessionName(S.session) + ' yang belum selesai akan diganti.', buttons: [{ label: 'Batal' }, { label: 'Mulai', cls: 'primary', act: fn }] });
  }

  /* ---------- Topik ---------- */
  function renderTopics(el) {
    el.innerHTML = '<div class="wrap"><div class="head"><div class="grow"><div class="ttl t">Pilih Topik</div><div class="sub">Tingkat ' + LEVELS[S.level] + ' · ' + BY[TOPICS[0].id][S.level].length + ' kata per topik</div></div></div>' +
      '<div class="scroll"><div class="topics">' + TOPICS.map(topicBtn).join('') + '</div></div></div>';
    $$('[data-t]', el).forEach((b) => b.addEventListener('click', () => confirmReplace(() => newSession('topic', { topic: b.dataset.t }))));
  }

  /* ---------- Sesi ---------- */
  function newSession(kind, o) {
    o = o || {};
    let keys = [];
    if (kind === 'topic' || kind === 'kids') {
      const pool = BY[o.topic][kind === 'kids' ? 0 : S.level];
      const rev = shuffle(pool.filter((k) => S.review.includes(k))).slice(0, 2);
      const fresh = shuffle(pool.filter((k) => !known(k) && !rev.includes(k)));
      const old = pool.filter((k) => known(k) && !rev.includes(k)).sort((a, b) => (S.prog[a].t || 0) - (S.prog[b].t || 0));
      keys = rev.concat(fresh, old).slice(0, PER_SESSION);
      keys = shuffle(keys);
    } else if (kind === 'daily') {
      const r = seeded('daily-' + today() + '-' + S.level);
      const tps = shuffle(TOPICS.map((t) => t.id), r).slice(0, PER_SESSION);
      keys = tps.map((tid) => { const p = BY[tid][S.level]; return p[Math.floor(r() * p.length)]; });
    } else {
      keys = S.review.slice(0, PER_SESSION);
    }
    S.session = { kind, topic: o.topic || null, lvl: S.level, keys, idx: 0, phase: 'materi', m: 0, results: [], q: null };
    save(); go('materi');
  }
  function resumeSession() { if (!S.session) return; go(S.session.phase === 'main' ? 'game' : 'materi'); }

  /* ---------- Materi ---------- */
  function renderMateri(el) {
    const ss = S.session; if (!ss) { go('home'); return; }
    el.innerHTML = '<div class="wrap"><div class="head"><button class="icon-btn" id="mBack" aria-label="Kembali ke Beranda">' + I.back + '</button><div class="grow"><div class="ttl t">Materi: ' + esc(sessionName(ss)) + '</div><div class="sub" id="mCount"></div></div></div>' +
      '<div class="card" id="mCard" style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center"></div>' +
      '<div class="dots" id="mDots"></div>' +
      '<div class="row"><button class="btn second grow" id="mPrev">Sebelumnya</button><button class="btn second grow" id="mNext">Berikutnya</button></div>' +
      '<button class="btn primary big" id="mGo">Mulai Main</button></div>';
    $('#mBack', el).addEventListener('click', () => go('home'));
    $('#mPrev', el).addEventListener('click', () => { if (ss.m > 0) { ss.m--; save(); fillMateri(true); } });
    $('#mNext', el).addEventListener('click', () => { if (ss.m < ss.keys.length - 1) { ss.m++; save(); fillMateri(true); } else startMain(); });
    $('#mGo', el).addEventListener('click', startMain);
    fillMateri(false);
  }
  function fillMateri(say) {
    const ss = S.session, w = WORDS[ss.keys[ss.m]], el = $('#s-materi');
    $('#mCount', el).textContent = 'Kata ' + (ss.m + 1) + ' dari ' + ss.keys.length + ' · pelajari dulu, lalu main';
    const tc = topicOf(w.topic);
    const card = $('#mCard', el);
    card.innerHTML = '<div class="mcard materiGrid" style="display:flex;flex-direction:column;align-items:center;gap:8px">' +
      '<div class="pic" style="background:' + tc.color + '22">' + (w.emo ? '<span aria-hidden="true">' + w.emo + '</span>' : KIDS_ICON[w.topic] ? '<span aria-hidden="true">' + KIDS_ICON[w.topic] + '</span>' : '<span style="width:42%;height:60%;color:' + tc.color + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%">' + TOPIC_ICON[w.topic] + '</svg></span>') + '</div>' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div class="enword">' + esc(w.en) + '</div>' +
      '<div class="idword">dibaca: <b>' + esc(w.say) + '</b> · artinya <b>' + esc(w.id) + '</b></div>' +
      '<div class="row" style="width:100%"><button class="btn primary grow" id="mSpk">' + I.spk.replace('<svg', '<svg width="22" height="22"') + 'Dengar</button><button class="btn second grow" id="mSlow">' + I.slow.replace('<svg', '<svg width="22" height="22"') + 'Pelan</button></div>' +
      '<button class="sent" id="mSen"><span class="sub" style="color:inherit;opacity:.7;font-size:11px">CONTOH KALIMAT · ketuk untuk dengar</span><span class="en">' + esc(w.sen) + '</span><span class="id">' + esc(w.arti) + '</span></button></div></div>';
    if (say) { const c = card.firstChild; c.animate && !reduced() && c.animate([{ transform: 'translateX(24px)', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' }); }
    $('#mSpk', card).addEventListener('click', () => speak(w.en));
    $('#mSlow', card).addEventListener('click', () => speak(w.en, { rate: 0.5 }));
    $('#mSen', card).addEventListener('click', () => speak(w.sen, { raw: true }));
    $('#mDots', el).innerHTML = ss.keys.map((k, i) => '<i class="' + (i === ss.m ? 'on' : i < ss.m ? 'done' : '') + '"></i>').join('');
    $('#mPrev', el).disabled = ss.m === 0;
    $('#mNext', el).textContent = ss.m === ss.keys.length - 1 ? 'Main' : 'Berikutnya';
    if (say) speak(w.en);
  }
  function startMain() { const ss = S.session; ss.phase = 'main'; if (!ss.q) setupQ(); save(); go('game'); }

  /* ---------- Main ---------- */
  function setupQ() {
    const ss = S.session, w = WORDS[ss.keys[ss.idx]];
    const letters = w.en.replace(/ /g, '').split('');
    const pool = 'ABCDEFGHIKLMNOPRSTUWY'.split('').filter((c) => !letters.includes(c));
    const decoys = shuffle(pool).slice(0, DECOYS[w.lvl]);
    let tiles, tries = 0;
    do { tiles = shuffle(letters.concat(decoys)); tries++; } while (tries < 8 && tiles.slice(0, letters.length).join('') === letters.join(''));
    ss.q = { key: w.key, tiles: tiles.map((ch, i) => ({ id: i, ch })), order: tiles.map((_, i) => i), placed: letters.map(() => null), attempts: 0, hint: false, wrong: [], solved: false, revealed: false, stars: 0 };
  }
  function blankSentence(w) {
    const re = new RegExp('\\b' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+') + '[a-z]*', 'i');
    return re.test(w.sen) ? w.sen.replace(re, '______') : null;
  }
  function renderGame(el) {
    const ss = S.session; if (!ss) { go('home'); return; }
    if (!ss.q) setupQ();
    const q = ss.q, w = WORDS[q.key];
    const blank = w.lvl > 0 ? blankSentence(w) : null;
    el.innerHTML = '<div class="wrap game">' +
      '<div class="gtop"><button class="icon-btn" id="gExit" aria-label="Keluar dari permainan">' + I.close + '</button>' +
      '<div class="grow"><div style="font-weight:900;font-size:14px;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Soal ' + (ss.idx + 1) + ' dari ' + ss.keys.length + ' · ' + esc(sessionName(ss)) + ' · ' + lvName(w) + '</div><div class="prog"><i style="width:' + (ss.idx / ss.keys.length * 100) + '%"></i></div></div>' +
      '<span class="pill">' + pointIcon() + '<span id="gStars">' + S.stars + '</span></span></div>' +
      '<div class="gameMain" id="gMain">' +
      '<div class="card clue"><div class="lab">TERJEMAHKAN KE BAHASA INGGRIS</div>' +
      (w.lvl < 2 && w.emo ? '<div class="emo" aria-hidden="true">' + w.emo + '</div>' : '') +
      '<div class="row" style="justify-content:center;gap:14px"><div class="idw">' + esc(w.id) + '</div><button class="spk" id="gSpk" aria-label="Dengarkan dalam bahasa Inggris">' + I.spk + '</button></div>' +
      (blank ? '<div class="ctx"><div class="en">"' + esc(blank) + '"</div><div class="id">' + esc(w.arti) + '</div></div>' : '<div class="sub" style="color:inherit;opacity:.75;font-size:13px">Ketuk speaker untuk mendengar kata bahasa Inggrisnya</div>') +
      '</div>' +
      '<div class="board" id="board"><div class="boxes" id="boxes"></div><div class="fb" id="fb" aria-live="polite"></div><div class="tiles" id="tiles"></div>' +
      '<div class="tools" id="tools"></div><div class="gameFoot"><button class="btn primary big" id="gCheck">Cek Jawaban</button></div></div>' +
      '</div></div>';
    $('#gExit', el).addEventListener('click', confirmLeaveGame);
    $('#gSpk', el).addEventListener('click', (e) => { const b = e.currentTarget; b.classList.add('talk'); speak(w.en, { end: () => b.classList.remove('talk') }); });
    $('#gCheck', el).addEventListener('click', onCheck);
    bindBoard(el);
    gscale = 1;
    renderBoard();
  }
  let gscale = 1;
  function fitGame() {
    const wrap = $('#s-game .wrap'); if (!wrap) return;
    gscale = 1; sizeBoard();
    let n = 0;
    while (wrap.scrollHeight > wrap.clientHeight + 1 && n < 10) { gscale -= 0.07; sizeBoard(); n++; }
  }
  function sizeBoard() {
    const ss = S.session; if (!ss || !ss.q) return;
    const board = $('#board'); if (!board) return;
    const q = ss.q, w = WORDS[q.key], W = board.clientWidth || 340;
    const groups = w.en.split(' ').map((x) => x.length), total = groups.reduce((a, b) => a + b, 0) + groups.length - 1;
    const wide = innerWidth >= 900;
    const maxB = (wide ? 70 : 60) * gscale, gap = 6;
    let bs = (W - gap * (total - 1)) / total, oneRow = true;
    if (bs < 34 && groups.length > 1) { oneRow = false; const L = Math.max.apply(null, groups); bs = (W - gap * (L - 1)) / L; }
    bs = Math.max(24, Math.min(maxB, bs));
    board.style.setProperty('--bs', bs.toFixed(1) + 'px');
    board.dataset.one = oneRow ? '1' : '0';
    const n = q.tiles.length; let per = n <= 7 ? n : n <= 14 ? Math.ceil(n / 2) : Math.ceil(n / 3);
    const tg = 8; let ts = (W - tg * (per - 1)) / per;
    ts = Math.max(32, Math.min((wide ? 72 : 62) * gscale, ts));
    board.style.setProperty('--ts', ts.toFixed(1) + 'px'); board.style.setProperty('--tg', tg + 'px');
    const bx = $('#boxes'); if (bx) bx.dataset.one = oneRow ? '1' : '0';
    renderBoxes();
  }
  function renderBoxes() {
    const q = S.session.q, w = WORDS[q.key], groups = w.en.split(' ').map((x) => x.length), bx = $('#boxes'); if (!bx) return;
    const one = bx.dataset.one !== '0';
    let i = 0, html = '';
    const next = q.placed.indexOf(null);
    const rows = groups.map((len) => { let r = ''; for (let k = 0; k < len; k++, i++) { const tid = q.placed[i], ch = tid == null ? '' : q.tiles[tid].ch; const cls = ['box']; if (tid != null) cls.push('full'); if (q.wrong.includes(i)) cls.push('wrong'); if (q.solved) cls.push('right'); if (tid == null && i === next && !q.solved) cls.push('next'); r += '<button class="' + cls.join(' ') + '" data-i="' + i + '" aria-label="' + (ch ? 'Kotak ' + (i + 1) + ': ' + ch + (q.solved ? '' : ', ketuk untuk mengembalikan') : 'Kotak ' + (i + 1) + ' kosong') + '">' + ch + '</button>'; } return r; });
    if (one) html = '<div class="wordrow" style="gap:6px">' + rows.join('<span style="width:calc(var(--bs) * .45);flex:none"></span>') + '</div>';
    else html = rows.map((r) => '<div class="wordrow" style="gap:6px">' + r + '</div>').join('');
    bx.innerHTML = html;
  }
  function renderBoard() {
    const ss = S.session, q = ss.q, w = WORDS[q.key];
    renderBoxes();
    $('#tiles').innerHTML = q.order.map((id) => { const t = q.tiles[id], used = q.placed.includes(id); return '<button class="tile' + (used ? ' used' : '') + '" data-id="' + id + '" ' + (used || q.solved ? 'disabled ' : '') + 'aria-label="Huruf ' + t.ch + '">' + t.ch + '</button>'; }).join('');
    const full = q.placed.every((x) => x != null);
    const fb = $('#fb');
    fb.className = 'fb';
    if (q.solved) fb.textContent = q.revealed ? 'Jawabannya: ' + w.en : 'Tepat! ' + w.en + ' = ' + w.id;
    else if (q.wrong.length) { fb.className = 'fb warn'; fb.textContent = 'Hampir! ' + q.wrong.length + ' huruf belum tepat. Ketuk kotak merah untuk menggantinya.'; }
    else if (q.hint) { fb.className = 'fb hint'; fb.textContent = hintText(w); }
    else fb.textContent = full ? 'Kotak sudah penuh. Tekan Cek Jawaban kalau sudah yakin.' : (DECOYS[w.lvl] ? 'Ketuk atau seret huruf ke kotak. Ada ' + DECOYS[w.lvl] + ' huruf pengecoh.' : 'Ketuk atau seret huruf ke kotak.');
    const tools = $('#tools');
    tools.innerHTML = q.solved ? '' : '<button class="btn second" id="tHint">' + I.bulb + 'Petunjuk</button><button class="btn second" id="tShuf">' + I.shuffle + 'Acak</button><button class="btn second" id="tClear">' + I.erase + 'Hapus</button>' + (q.attempts >= 2 ? '<button class="btn second" id="tReveal">' + I.eye + 'Jawaban</button>' : '');
    if (!q.solved) {
      $('#tHint').addEventListener('click', onHint);
      $('#tShuf').addEventListener('click', () => { q.order = shuffle(q.order); save(); renderBoard(); });
      $('#tClear').addEventListener('click', () => { if (q.placed.every((x) => x == null)) return; q.placed = q.placed.map(() => null); q.wrong = []; sfx('back'); save(); renderBoard(); });
      const rv = $('#tReveal'); rv && rv.addEventListener('click', () => openModal({ title: 'Tunjukkan jawaban?', text: 'Soal ini tidak mendapat poin dan kata ini masuk ke daftar Ulangi Kata Sulit.', buttons: [{ label: 'Batal' }, { label: 'Tunjukkan', cls: 'primary', act: revealAnswer }] }));
    }
    const ck = $('#gCheck');
    if (q.solved) { ck.disabled = false; ck.textContent = ss.idx >= ss.keys.length - 1 ? 'Lihat Hasil' : 'Lanjut'; }
    else { ck.textContent = 'Cek Jawaban'; ck.disabled = !full; }
    $('#gStars') && ($('#gStars').textContent = S.stars);
  }
  function hintText(w) {
    const L = w.en.replace(/ /g, ''), first = L[0];
    const dbl = (L.match(/(.)\1/) || [])[1];
    const parts = w.en.split(' ');
    if (w.lvl === 0) return 'Petunjuk: diawali huruf ' + first + ' dan diakhiri huruf ' + L[L.length - 1] + '. Artinya "' + w.id + '".';
    if (w.lvl === 1) return 'Petunjuk: diawali huruf ' + first + ', ' + L.length + ' huruf' + (dbl ? ', ada huruf ' + dbl + ' ganda berdampingan' : '') + '. Huruf pengecoh tidak dipakai.';
    if (parts.length > 1) return 'Petunjuk: terdiri dari ' + parts.length + ' kata. Kata pertama diawali huruf ' + first + '.';
    return 'Petunjuk: diawali huruf ' + first + ' dan terdiri dari ' + L.length + ' huruf.';
  }
  function onHint() { const q = S.session.q; if (!q.hint) { q.hint = true; save(); } q.wrong = []; renderBoard(); sfx('tap'); }
  function placeAt(id, k) {
    const q = S.session.q; if (q.solved) return;
    if (q.placed.includes(id)) return;
    if (k == null) k = q.placed.indexOf(null);
    if (k < 0 || k >= q.placed.length) return;
    q.placed[k] = id; q.wrong = q.wrong.filter((x) => x !== k);
    sfx('place'); save(); renderBoard();
    const b = $('#boxes [data-i="' + k + '"]'); if (b && !reduced()) { b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 460); }
  }
  function removeAt(k) {
    const q = S.session.q; if (q.solved || q.placed[k] == null) return;
    q.placed[k] = null; q.wrong = q.wrong.filter((x) => x !== k); sfx('back'); save(); renderBoard();
  }
  let drag = null;
  function bindBoard(el) {
    const board = $('#board', el);
    board.addEventListener('click', (e) => {
      const b = e.target.closest('.box'); if (b) { removeAt(+b.dataset.i); return; }
      const t = e.target.closest('.tile'); if (t && e.detail === 0) placeAt(+t.dataset.id);
    });
    board.addEventListener('pointerdown', (e) => {
      const t = e.target.closest('.tile'); if (!t || t.disabled) return;
      e.preventDefault();
      drag = { id: +t.dataset.id, el: t, x0: e.clientX, y0: e.clientY, moved: false, ghost: null, over: null };
      try { t.setPointerCapture(e.pointerId); } catch (er) { }
    });
    board.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 8) {
        drag.moved = true; const g = drag.el.cloneNode(true); g.classList.add('dragghost'); g.style.width = drag.el.offsetWidth + 'px'; g.style.height = drag.el.offsetHeight + 'px';
        board.appendChild(g); drag.ghost = g; drag.el.classList.add('dragging');
      }
      if (drag.moved) {
        drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
        const under = document.elementFromPoint(e.clientX, e.clientY); const b = under && under.closest('.box');
        if (drag.over && drag.over !== b) drag.over.classList.remove('hover');
        if (b && !S.session.q.solved) { b.classList.add('hover'); drag.over = b; } else drag.over = null;
      }
    });
    const end = (e, cancel) => {
      if (!drag) return; const d = drag; drag = null;
      if (d.ghost) d.ghost.remove(); d.el.classList.remove('dragging'); if (d.over) d.over.classList.remove('hover');
      if (cancel) return;
      if (!d.moved) placeAt(d.id);
      else { const under = document.elementFromPoint(e.clientX, e.clientY); const b = under && under.closest('.box'); if (b) placeAt(d.id, +b.dataset.i); }
    };
    board.addEventListener('pointerup', (e) => end(e, false));
    board.addEventListener('pointercancel', (e) => end(e, true));
  }
  let checkLock = 0;
  function onCheck() {
    const now = Date.now(); if (now - checkLock < 400) return; checkLock = now;
    const ss = S.session, q = ss.q;
    if (q.solved) { closeSheet(); nextQ(); return; }
    if (q.placed.some((x) => x == null)) return;
    const w = WORDS[q.key], ans = w.en.replace(/ /g, '');
    const wrong = q.placed.map((id, i) => q.tiles[id].ch === ans[i] ? -1 : i).filter((i) => i >= 0);
    if (!wrong.length) { solve(false); return; }
    q.attempts++; q.wrong = wrong; save(); sfx('wrong');
    try { navigator.vibrate && navigator.vibrate(30); } catch (e) { }
    renderBoard();
    if (!reduced()) wrong.forEach((i) => { const b = $('#boxes [data-i="' + i + '"]'); b && b.classList.add('shake'); });
  }
  function revealAnswer() {
    const q = S.session.q, w = WORDS[q.key], ans = w.en.replace(/ /g, '');
    const used = new Set(); q.placed = ans.split('').map((ch) => { const t = q.tiles.find((t) => t.ch === ch && !used.has(t.id)); used.add(t.id); return t.id; });
    solve(true);
  }
  function solve(revealed) {
    const ss = S.session, q = ss.q, w = WORDS[q.key];
    q.solved = true; q.revealed = revealed; q.wrong = [];
    const first = !revealed && q.attempts === 0 && !q.hint;
    q.stars = revealed ? 0 : first ? 3 : (q.attempts <= 1 ? 2 : 1);
    const p = S.prog[w.key] || (S.prog[w.key] = { ok: 0, bad: 0, t: 0 });
    if (revealed) p.bad++; else p.ok++;
    p.t = Date.now();
    if (!first) { if (!S.review.includes(w.key)) S.review.push(w.key); }
    else S.review = S.review.filter((k) => k !== w.key);
    if (ss.kind !== 'kids') { S.recent.push(first); if (S.recent.length > 8) S.recent.shift(); }
    S.stars += q.stars; S.starsTotal += q.stars;
    ss.results.push({ key: w.key, stars: q.stars, first, revealed });
    save();
    renderBoard();
    if (revealed) { setTimeout(() => showResult(), 350); speak(w.en); return; }
    sfx('right'); confetti(36);
    const boxes = $$('#boxes .box');
    if (S.spell && !reduced()) {
      const letters = w.en.replace(/ /g, '').split('');
      speak(letters.join(', ') + '. ' + w.en.toLowerCase() + '!', { raw: true, rate: 0.85, max: 9000 });
      boxes.forEach((b, i) => setTimeout(() => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }, i * 330));
      setTimeout(showResult, boxes.length * 330 + 700);
    } else { speak(w.en); setTimeout(showResult, 700); }
  }
  function showResult() {
    const ss = S.session; if (!ss || cur !== 'game') return;
    const q = ss.q, w = WORDS[q.key], last = ss.idx >= ss.keys.length - 1;
    const title = q.revealed ? 'Ini jawabannya' : q.stars === 3 ? ['Tepat sekali!', 'Hebat!', 'Sempurna!', 'Luar biasa!'][Math.floor(Math.random() * 4)] : 'Benar!';
    const stars = [0, 1, 2].map((i) => '<span style="width:36px;height:36px;display:inline-block;color:' + (i < q.stars ? '#FFC53D' : 'color-mix(in srgb,var(--cardText) 25%,transparent)') + '">' + (i < q.stars ? I.star : I.starO) + '</span>').join('');
    openSheet('<div class="row"><div class="grow"><div class="t" style="font-size:24px;font-weight:700">' + title + '</div><div class="sub" style="color:inherit;opacity:.8">' + (q.revealed ? 'Kata ini masuk daftar Ulangi Kata Sulit.' : '+' + q.stars + ' ' + esc(TH.point) + (q.stars < 3 ? ' · kata ini akan diulang nanti' : '')) + '</div></div><div class="row" style="gap:2px">' + stars + '</div></div>' +
      '<div class="row"><div class="grow"><div class="enword" style="font-size:clamp(26px,7vw,38px);text-align:left">' + esc(w.en) + '</div><div class="idword">dibaca <b>' + esc(w.say) + '</b> · artinya <b>' + esc(w.id) + '</b></div></div><button class="spk" id="rSpk" aria-label="Dengar lagi">' + I.spk + '</button></div>' +
      '<button class="sent" id="rSen"><span class="en">' + esc(w.sen) + '</span><span class="id">' + esc(w.arti) + '</span></button>' +
      '<button class="btn primary big" id="rNext">' + (last ? 'Lihat Hasil' : 'Soal Berikutnya') + '</button>', (c) => {
        $('#rSpk', c).addEventListener('click', () => speak(w.en));
        $('#rSen', c).addEventListener('click', () => speak(w.sen, { raw: true }));
        $('#rNext', c).addEventListener('click', () => { closeSheet(); nextQ(); });
      });
  }
  function nextQ() {
    const ss = S.session; if (!ss) return;
    ss.idx++;
    if (ss.idx >= ss.keys.length) { finishSession(); return; }
    setupQ(); save();
    renderGame($('#s-game'));
    const m = $('#gMain'); if (m && m.animate && !reduced()) m.animate([{ transform: 'translateX(30px)', opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' });
    requestAnimationFrame(fitGame);
  }
  function finishSession() {
    const ss = S.session, res = ss.results;
    const firsts = res.filter((r) => r.first).length, earned = res.reduce((a, r) => a + r.stars, 0);
    let bonus = 0, lvMsg = '', dailyMsg = '';
    if (ss.kind === 'daily' && !(S.daily.date === today() && S.daily.done)) {
      bonus = 5; S.stars += 5; S.starsTotal += 5; S.daily = { date: today(), done: true };
      S.streak = { last: today(), count: S.streak.last === yesterday() ? S.streak.count + 1 : (S.streak.last === today() ? S.streak.count : 1) };
      dailyMsg = 'Tantangan harian selesai! +5 ' + TH.point + ' · ' + S.streak.count + ' hari beruntun';
    }
    if (S.autoLevel && ss.kind !== 'review' && ss.kind !== 'kids') {
      const r = S.recent;
      if (S.level < 2 && r.length >= 5 && r.slice(-5).every(Boolean)) { S.level++; S.recent = []; lvMsg = 'Kamu sering benar! Tingkat naik ke ' + LEVELS[S.level] + '.'; }
      else if (S.level > 0 && r.length >= 4 && r.slice(-4).filter((x) => !x).length >= 3) { S.level--; S.recent = []; lvMsg = 'Tingkat diturunkan ke ' + LEVELS[S.level] + ' supaya lebih nyaman. Nanti naik lagi!'; }
    }
    S.last = { kind: ss.kind, topic: ss.topic, name: sessionName(ss), res, firsts, earned, bonus, lvMsg, dailyMsg };
    S.session = null; save();
    go('summary');
  }

  /* ---------- Ringkasan ---------- */
  function renderSummary(el) {
    const L = S.last; if (!L) { go('home'); return; }
    const n = L.res.length;
    const head = L.firsts === n ? 'Sempurna!' : L.firsts >= n - 1 ? 'Hebat sekali!' : L.firsts >= 2 ? 'Kerja bagus!' : 'Terus berlatih!';
    el.innerHTML = '<div class="wrap"><div class="card mascot">' + OWL + '<div class="grow"><div class="t" style="font-size:26px;font-weight:700">' + head + '</div><div class="say" style="font-size:15px">Sesi ' + esc(L.name) + ' selesai. ' + L.firsts + ' dari ' + n + ' benar di percobaan pertama.</div></div></div>' +
      '<div class="row" style="justify-content:center"><span class="pill" style="font-size:18px;padding:8px 16px">' + pointIcon() + '+' + (L.earned + L.bonus) + ' ' + esc(TH.point) + '</span></div>' +
      (L.dailyMsg ? '<div class="card" style="font-weight:800">' + esc(L.dailyMsg) + '</div>' : '') +
      (L.lvMsg ? '<div class="card" style="font-weight:800;display:flex;gap:8px;align-items:center"><span style="width:22px;height:22px;color:var(--accent);flex:none">' + I.auto + '</span>' + esc(L.lvMsg) + '</div>' : '') +
      '<div class="card scroll" style="display:flex;flex-direction:column;gap:10px">' + L.res.map((r) => { const w = WORDS[r.key]; return '<button class="res" data-say="' + esc(r.key) + '"><span class="ok" style="background:' + (r.first ? 'var(--ok)' : r.revealed ? 'var(--bad)' : '#E0A800') + '">' + (r.revealed ? I.x : I.check) + '</span><span class="grow"><b class="t" style="font-size:17px">' + esc(w.en) + '</b> <span style="font-weight:700;opacity:.8">= ' + esc(w.id) + '</span></span><span style="display:flex;color:#FFC53D">' + [0, 1, 2].map((i) => '<span style="width:18px;height:18px;opacity:' + (i < r.stars ? 1 : .25) + '">' + I.star + '</span>').join('') + '</span></button>'; }).join('') + '</div>' +
      '<div class="row"><button class="btn second grow" id="sHome">Beranda</button><button class="btn primary grow" id="sAgain">' + (L.kind === 'daily' ? 'Pilih Topik' : 'Main Lagi') + '</button></div></div>';
    $$('[data-say]', el).forEach((b) => b.addEventListener('click', () => speak(WORDS[b.dataset.say].en)));
    $('#sHome', el).addEventListener('click', () => go('home'));
    $('#sAgain', el).addEventListener('click', () => {
      if (L.kind === 'topic' || L.kind === 'kids') newSession(L.kind, { topic: L.topic });
      else if (L.kind === 'review') { if (S.review.length) newSession('review'); else { showToast('Semua kata sulit sudah dikuasai!'); go('home'); } }
      else go('topics');
    });
    setTimeout(() => { sfx('win'); confetti(60); }, 200);
  }

  /* ---------- Kamusku ---------- */
  let kTab = 'known', kQuery = '';
  function renderKamus(el) {
    const kc = knownCount();
    el.innerHTML = '<div class="wrap"><div class="head"><div class="grow"><div class="ttl t">Kamusku</div><div class="sub">' + kc + ' dari ' + ALL.length + ' kata dikuasai</div></div></div>' +
      '<div class="seg" role="tablist"><button role="tab" data-k="known" class="' + (kTab === 'known' ? 'on' : '') + '">Dikuasai (' + kc + ')</button><button role="tab" data-k="review" class="' + (kTab === 'review' ? 'on' : '') + '">Kata Sulit (' + S.review.length + ')</button></div>' +
      '<input class="search" id="kSearch" type="search" placeholder="Cari kata Inggris atau artinya…" value="' + esc(kQuery) + '" aria-label="Cari kata">' +
      '<div class="scroll" id="kList"></div></div>';
    $$('[data-k]', el).forEach((b) => b.addEventListener('click', () => { kTab = b.dataset.k; renderKamus(el); }));
    $('#kSearch', el).addEventListener('input', (e) => { kQuery = e.target.value; fillKamus(); });
    fillKamus();
  }
  function fillKamus() {
    const box = $('#kList'); if (!box) return;
    let keys = kTab === 'known' ? ALL.filter(known) : S.review.slice();
    if (kTab === 'known') { const seen = new Set(); keys = keys.filter((k) => { const e = WORDS[k].en; if (seen.has(e)) return false; seen.add(e); return true; }); }
    const qy = kQuery.trim().toLowerCase();
    if (qy) keys = keys.filter((k) => WORDS[k].en.toLowerCase().includes(qy) || WORDS[k].id.toLowerCase().includes(qy));
    if (kTab === 'known') keys.sort((a, b) => WORDS[a].en.localeCompare(WORDS[b].en));
    if (!keys.length) {
      box.innerHTML = '<div class="empty">' + OWL.replace('<svg', '<svg width="80" height="80"') + '<div>' + (qy ? 'Tidak ada kata yang cocok.' : kTab === 'known' ? 'Belum ada kata. Main dulu, kata yang benar akan masuk ke sini.' : 'Belum ada kata sulit. Hebat!') + '</div></div>';
      return;
    }
    box.innerHTML = (kTab === 'review' ? '<button class="btn primary" id="kTrain" style="width:100%;margin-bottom:10px">Latih ' + Math.min(PER_SESSION, S.review.length) + ' kata sulit</button>' : '') +
      '<div class="wlist">' + keys.slice(0, 200).map((k) => { const w = WORDS[k]; return '<div class="card witem"><button class="icon-btn" data-ksay="' + esc(k) + '" aria-label="Dengar ' + esc(w.en) + '" style="color:var(--accent)">' + I.spk + '</button><div class="grow"><div class="w">' + esc(w.en) + '</div><div class="m">' + esc(w.id) + ' · <i>' + esc(w.say) + '</i> · ' + esc(topicOf(w.topic).name) + '</div><div class="x">' + esc(w.sen) + '</div></div></div>'; }).join('') + '</div>';
    $$('[data-ksay]', box).forEach((b) => b.addEventListener('click', () => speak(WORDS[b.dataset.ksay].en)));
    const tr = $('#kTrain', box); tr && tr.addEventListener('click', () => confirmReplace(() => newSession('review')));
  }

  /* ---------- Tema ---------- */
  let previewOld = null, previewT = null;
  const previewOpen = () => $('#preview').classList.contains('on');
  function themeCard(t) {
    const c = palette(t), locked = S.starsTotal < t.unlock, curT = S.theme === t.id;
    let parts = '';
    if (!t.still) for (let i = 0; i < 7; i++) { const p = (t.parts && t.parts[0]) || { s: 'star', col: ['#fff'] }; parts += '<i style="position:absolute;left:' + (8 + i * 13) + '%;top:' + (10 + (i * 37 % 60)) + '%;width:' + (8 + i % 3 * 3) + 'px;height:' + (8 + i % 3 * 3) + 'px;color:' + p.col[i % p.col.length] + ';animation:tw ' + (1.5 + i % 3) + 's ease-in-out ' + (-i * .4) + 's infinite">' + shapeSvg(p.s || 'circle') + '</i>'; }
    return '<button class="tcard' + (curT ? ' cur' : '') + '" data-th="' + t.id + '" aria-label="Tema ' + esc(t.name) + (locked ? ', terkunci' : '') + '"><span class="tbg" style="background:' + c.bg + '"></span><span class="tp">' + parts + '</span>' +
      (t.deco ? '<span class="tdeco' + (t.decoPos === 'bottom' ? ' bottom' : '') + '">' + DECO[t.deco] + '</span>' : '') +
      '<span class="tinfo"><span class="tn" style="display:block;font-family:\'' + t.font + '\',Fredoka,sans-serif">' + esc(t.name) + '</span><span class="tf">' + esc(t.feats[0]) + '</span></span>' +
      (curT ? '<span class="now">Dipakai</span>' : '') +
      (locked ? '<span class="lock">' + I.lock + 'Butuh ' + t.unlock + ' poin</span>' : '') + '</button>';
  }
  function renderTema(el) {
    el.innerHTML = '<div class="wrap"><div class="head"><div class="grow"><div class="ttl t">Tema Hidup</div><div class="sub">' + window.THEMES.length + ' tema · ketuk untuk pratinjau · poin terkumpul: ' + S.starsTotal + '</div></div></div>' +
      '<div class="scroll"><div class="tgrid">' + window.THEMES.map(themeCard).join('') + '</div></div></div>';
    $$('[data-th]', el).forEach((b) => b.addEventListener('click', (e) => {
      const t = themeById(b.dataset.th);
      if (S.starsTotal < t.unlock) { showToast('Kumpulkan ' + (t.unlock - S.starsTotal) + ' poin lagi untuk membuka ' + t.name + '.'); return; }
      openPreview(t, e.clientX, e.clientY);
    }));
  }
  function openPreview(t, x, y) {
    previewOld = TH; previewT = t;
    const pv = $('#preview');
    pv.innerHTML = '<div class="card"><div class="row"><div class="grow"><div class="t" style="font-size:22px;font-weight:700">' + esc(t.name) + '</div><div class="sub" style="color:inherit;opacity:.8">Pratinjau · ' + (t.dark ? 'tema gelap' : 'tema terang') + '</div></div></div><ul>' + t.feats.map((f) => '<li>' + esc(f) + '</li>').join('') + '<li>Poin bernama "' + esc(t.point) + '"</li></ul><div class="row"><button class="btn second grow" id="pvNo">Batal</button><button class="btn primary grow" id="pvYes">Pakai tema</button></div></div>';
    pv.classList.add('on');
    wipeTo(t, x, y, () => { const h = $('#s-home'); $$('.screen').forEach((sc) => sc.classList.remove('on', 'enter')); renderHome(h); h.classList.add('on'); });
    $('#pvNo', pv).addEventListener('click', (e) => cancelPreview(e.clientX, e.clientY));
    $('#pvYes', pv).addEventListener('click', () => { S.theme = t.id; save(); pv.classList.remove('on'); previewOld = null; go('tema', { noAnim: true }); showToast('Tema ' + t.name + ' dipakai'); sfx('right'); });
  }
  function cancelPreview(x, y) {
    const pv = $('#preview'); pv.classList.remove('on');
    if (previewOld) { const o = previewOld; previewOld = null; wipeTo(o, x, y, () => go('tema', { noAnim: true })); }
  }

  /* ---------- Pengaturan ---------- */
  function renderAtur(el) {
    const sw = (k, label, desc) => '<div class="set"><div class="l"><b>' + label + '</b><span>' + desc + '</span></div><button class="sw' + (S[k] ? ' on' : '') + '" role="switch" aria-checked="' + !!S[k] + '" aria-label="' + label + '" data-sw="' + k + '"></button></div>';
    el.innerHTML = '<div class="wrap"><div class="head"><div class="grow"><div class="ttl t">Pengaturan</div><div class="sub">Atur suara, tampilan, dan tingkat</div></div></div><div class="scroll" style="display:flex;flex-direction:column;gap:12px;padding-bottom:8px">' +
      '<div class="card"><div class="set" style="flex-wrap:wrap"><div class="l"><b>Mode tampilan</b><span>Otomatis mengikuti pengaturan perangkat</span></div></div><div class="opt3">' + [['auto', 'Otomatis'], ['light', 'Terang'], ['dark', 'Gelap']].map((m) => '<button data-mode="' + m[0] + '" class="' + (S.mode === m[0] ? 'on' : '') + '">' + m[1] + '</button>').join('') + '</div></div>' +
      '<div class="card">' + sw('voice', 'Pengucapan bahasa Inggris', 'Speaker menyebutkan kata dalam bahasa Inggris') + sw('spell', 'Eja huruf saat benar', 'Suara mengeja "U-M-B-R-E-L-L-A… umbrella!"') + sw('slow', 'Suara lebih pelan', 'Cocok untuk latihan pengucapan') + sw('sfx', 'Suara efek', 'Bunyi ketukan dan perayaan sesuai tema') +
      '<button class="btn second" id="aTest" style="width:100%;margin-top:6px">' + I.spk.replace('<svg', '<svg width="20" height="20"') + 'Coba suara</button></div>' +
      '<div class="card">' + sw('autoLevel', 'Tingkat otomatis', 'Naik kalau sering benar, turun kalau sering salah') + sw('reduce', 'Kurangi gerakan', 'Matikan animasi latar dan efek') + '</div>' +
      '<div class="card"><div class="set"><div class="l"><b>Hapus progres</b><span>Poin, kata dikuasai, dan kata sulit dikosongkan. Tema dan pengaturan tetap.</span></div></div><button class="btn ghost" id="aReset" style="width:100%;color:var(--bad);border-color:var(--bad)">Hapus progres</button></div>' +
      '<div class="ver">Susun Kata · versi ' + VERSION + ' (' + VDATE + ')<br>' + ALL.length + ' kata · ' + TOPICS.length + ' topik × 3 tingkat · ' + KIDS.length + ' topik Anak SD</div></div></div>';
    $$('[data-sw]', el).forEach((b) => b.addEventListener('click', () => { const k = b.dataset.sw; S[k] = !S[k]; save(); b.classList.toggle('on', S[k]); b.setAttribute('aria-checked', S[k]); if (k === 'reduce') applyTheme(TH); }));
    $$('[data-mode]', el).forEach((b) => b.addEventListener('click', (e) => { S.mode = b.dataset.mode; save(); wipeTo(TH, e.clientX, e.clientY, () => renderAtur(el)); }));
    $('#aTest', el).addEventListener('click', () => { if (!S.voice) { showToast('Pengucapan sedang dimatikan'); return; } if (!('speechSynthesis' in window)) { showToast('Perangkat ini belum mendukung suara'); return; } speak('Hello! Let\'s learn English together.', { raw: true }); });
    $('#aReset', el).addEventListener('click', () => openModal({ title: 'Hapus semua progres?', text: 'Poin, kata yang dikuasai, kata sulit, dan hari beruntun akan dihapus. Ini tidak bisa dibatalkan.', buttons: [{ label: 'Batal' }, { label: 'Hapus', cls: 'primary', act: () => { Object.assign(S, { stars: 0, starsTotal: 0, prog: {}, review: [], recent: [], streak: { last: '', count: 0 }, daily: { date: '', done: false }, session: null, last: null, level: 1 }); save(); showToast('Progres dihapus'); renderAtur(el); } }] }));
  }

  const RENDER = { kids: renderKids, home: renderHome, topics: renderTopics, materi: renderMateri, game: renderGame, summary: renderSummary, kamus: renderKamus, tema: renderTema, atur: renderAtur };

  /* ---------- Keyboard di laptop ---------- */
  addEventListener('keydown', (e) => {
    if (cur !== 'game' || modalOpen() || previewOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
    const q = S.session && S.session.q; if (!q) return;
    if (sheetOpen()) { if (e.key === 'Enter') { e.preventDefault(); closeSheet(); nextQ(); } return; }
    if (/^[a-z]$/i.test(e.key)) { const ch = e.key.toUpperCase(); const id = q.order.find((i) => q.tiles[i].ch === ch && !q.placed.includes(i)); if (id != null) placeAt(id); }
    else if (e.key === 'Backspace') { e.preventDefault(); for (let i = q.placed.length - 1; i >= 0; i--) if (q.placed[i] != null) { removeAt(i); break; } }
    else if (e.key === 'Enter' && document.activeElement && !document.activeElement.closest('button')) { e.preventDefault(); onCheck(); }
  });

  /* ---------- Percikan saat mengetuk latar ---------- */
  document.addEventListener('pointerdown', (e) => {
    ac();
    if (e.target.closest('button,a,input,.card,.modal,.sheet,#nav,#preview,.tile,.box')) return;
    sparksAt(e.clientX, e.clientY);
  }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.classList.contains('tile') && !b.classList.contains('box') && !b.closest('#board')) sfx('tap'); }, true);

  /* ---------- Tombol kembali ---------- */
  function confirmExit() {
    openModal({ title: 'Keluar dari Susun Kata?', text: 'Progresmu sudah tersimpan otomatis.', buttons: [{ label: 'Batal' }, { label: 'Keluar', cls: 'primary', act: exitApp }] });
  }
  function confirmLeaveGame() {
    openModal({ title: 'Keluar dari permainan?', text: 'Progres soal ini tersimpan. Kamu bisa melanjutkannya dari Beranda.', buttons: [{ label: 'Batal' }, { label: 'Keluar', cls: 'primary', act: () => go('home') }] });
  }
  function onBack() {
    if (modalOpen()) { const cb = modalCancel; closeModal(); cb && cb(); return; }
    if (previewOpen()) { cancelPreview(); return; }
    if (sheetOpen()) { closeSheet(); return; }
    if (drag) { if (drag.ghost) drag.ghost.remove(); drag.el.classList.remove('dragging'); drag = null; return; }
    if (cur === 'home') confirmExit();
    else if (cur === 'game') confirmLeaveGame();
    else go('home');
  }
  const BACK_ID = Math.random().toString(36).slice(2);
  let cw = null, exiting = false, guardActive = false;
  const STANDALONE = (window.matchMedia && (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches)) || navigator.standalone === true;
  const USE_HISTORY = !('CloseWatcher' in window) || !STANDALONE;
  const guardN = () => history.state && history.state.guard === BACK_ID ? history.state.n : 0;
  function armWatcher() {
    if (exiting || cw || !('CloseWatcher' in window)) return;
    try { cw = new CloseWatcher(); cw.onclose = () => { cw = null; armWatcher(); onBack(); }; } catch (e) { cw = null; }
  }
  function armHistory(withAct) {
    if (exiting || !USE_HISTORY) return;
    if (!guardN()) { history.pushState({ guard: BACK_ID, n: 1 }, ''); guardActive = !!withAct; return; }
    if (withAct && !guardActive) { history.pushState({ guard: BACK_ID, n: guardN() + 1 }, ''); guardActive = true; }
  }
  function armBack(withAct) { armWatcher(); armHistory(withAct); }
  addEventListener('popstate', () => { if (exiting) return; guardActive = false; armBack(false); onBack(); });
  ['click', 'pointerup', 'touchend', 'keydown'].forEach((ev) => addEventListener(ev, () => { if (!exiting) armBack(true); }, true));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); onBack(); } });
  armBack(false);
  function exitApp() {
    exiting = true;
    if (cw) { cw.destroy(); cw = null; }
    const n = guardN();
    try { window.close(); } catch (e) { }
    setTimeout(() => { if (!document.hidden && n) history.go(-(n + 1)); }, 150);
    setTimeout(() => {
      if (document.hidden) return;
      if (guardN()) history.go(-guardN());
      showToast('Tekan tombol kembali sekali lagi untuk keluar', 3800);
      setTimeout(() => { exiting = false; armBack(false); }, 4000);
    }, 700);
  }

  /* ---------- Ukuran layar ---------- */
  let rzT = 0;
  addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { if (cur === 'game') fitGame(); document.documentElement.style.setProperty('--navH', $('#nav').classList.contains('on') ? $('#nav').offsetHeight + 'px' : '0px'); }, 120); });
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('touchstart', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  let lastTouch = 0;
  document.addEventListener('touchend', (e) => { const n = Date.now(); if (n - lastTouch < 300 && !e.target.closest('input')) e.preventDefault(); lastTouch = n; }, { passive: false });
  if (window.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: dark)'); const f = () => { if (S.mode === 'auto') applyTheme(TH); };
    mq.addEventListener ? mq.addEventListener('change', f) : mq.addListener && mq.addListener(f);
  }

  /* ---------- PWA ---------- */
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    const hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => { reg.update().catch(() => { }); setInterval(() => reg.update().catch(() => { }), 3600e3); }).catch(() => { });
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadCtrl || refreshing) return;
      if (cur === 'home' && !modalOpen()) { refreshing = true; location.reload(); } else pendingReload = true;
    });
  }

  /* ---------- Mulai ---------- */
  applyTheme(themeById(S.theme));
  go('home', { noAnim: true });
  window.__SK = { S: () => S, go, WORDS, TOPICS, save, applyTheme, themeById };
})();
