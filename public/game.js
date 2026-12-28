/* قهوة البلد — Cafe El Balad
   Egyptian coffee-kiosk game. v2: shifts, queue, composite orders, juice, tutorial, PWA. */

const DRINKS = {
  turki:   { ar:'قهوة تركي',   en:'Turkish coffee', color:'#3a2118' },
  sada:    { ar:'قهوة سادة',   en:'Black coffee',   color:'#5b3320' },
  nescafe: { ar:'نسكافيه',     en:'Nescafé',        color:'#a97c50' },
  tea:     { ar:'شاي',         en:'Tea',            color:'#8f3b1e' },
  yansoon: { ar:'ينسون',       en:'Anise tea',      color:'#c9a227' },
  sahlab:  { ar:'سحلب',        en:'Sahlab',         color:'#efe0c4' },
  erfa:    { ar:'قرفة',        en:'Cinnamon milk',  color:'#b06a2c' },
  french:  { ar:'قهوة فرنساوي',en:'French coffee',  color:'#6d4526' },
  fatla:   { ar:'شاي فتلة',    en:'Loose-leaf tea', color:'#a8451f' }
};
const SUGARS = {
  mazboot: { ar:'مظبوط',      en:'Medium' },
  zeyada:  { ar:'زيادة سكر',  en:'Extra sugar' },
  nosugar: { ar:'من غير سكر', en:'No sugar' }
};
const EXTRAS = {
  water: { ar:'مياه', en:'Water', icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c3.4 4.2 6 7.6 6 10.6A6 6 0 0 1 6 12.6C6 9.6 8.6 6.2 12 2z"/></svg>' },
  milk:  { ar:'لبن',  en:'Milk',  icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 2h6v3l2 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-3V2z"/></svg>' },
  mint:  { ar:'نعناع',en:'Mint',  icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c4 2.4 6 5.6 6 9.6a6 6 0 0 1-12 0C6 7.6 8 4.4 12 2zm0 3.4c-2.6 1.8-4 4-4 6.2a4 4 0 0 0 8 0c0-2.2-1.4-4.4-4-6.2z"/></svg>' }
};

/* the eight regulars: shift one keeps their recorded voice lines */
const CUSTOMERS = [
  { id:'ragab', nameAr:'عم رجب', nameEn:'Uncle Ragab', roleAr:'عامل بناء', roleEn:'Builder',
    look:{ skin:'#c98a5b', shirt:'#3f5f8a', head:'cap', cap:'#c9a227', beard:'stubble', build:'wide' },
    order:{ items:[{drink:'turki',sugar:'mazboot'}], extras:[] },
    lineAr:'قهوة تركي مظبوط، لو سمحت.', lineEn:'Turkish coffee, medium, please.', voice:'m', audio:'c1' },

  { id:'amina', nameAr:'أمينة', nameEn:'Amina', roleAr:'طالبة', roleEn:'Student',
    look:{ skin:'#e0b48c', shirt:'#8e5f9e', head:'hijab', hijab:'#d1638a', build:'slim' },
    order:{ items:[{drink:'tea',sugar:'zeyada'}], extras:['mint'] },
    lineAr:'شاي بالنعناع زيادة سكر.', lineEn:'Tea with mint, extra sugar.', voice:'f', audio:'c2' },

  { id:'mahmoud', nameAr:'محمود', nameEn:'Mahmoud', roleAr:'سواق ميكروباص', roleEn:'Minibus driver',
    look:{ skin:'#b8794e', shirt:'#4a6b4a', head:'hair', hair:'#1d1512', beard:'full', build:'wide' },
    order:{ items:[{drink:'nescafe',sugar:'nosugar'}], extras:['milk'] },
    lineAr:'نسكافيه باللبن من غير سكر.', lineEn:'Nescafé with milk, no sugar.', voice:'m', audio:'c3' },

  { id:'zaynab', nameAr:'الحاجة زينب', nameEn:'Hagga Zaynab', roleAr:'جارتنا', roleEn:'Neighbour',
    look:{ skin:'#d9a877', shirt:'#6b4a7a', head:'hijab', hijab:'#f0e6d2', build:'slim' },
    order:{ items:[{drink:'yansoon',sugar:'zeyada'}], extras:[] },
    lineAr:'ينسون سخن زيادة سكر.', lineEn:'Hot anise tea, extra sugar.', voice:'f', audio:'c4' },

  { id:'karim', nameAr:'كريم', nameEn:'Karim', roleAr:'شاب بسماعات', roleEn:'Headphones guy',
    look:{ skin:'#cf9160', shirt:'#c4552f', head:'hair', hair:'#241a14', beard:'none', build:'slim' },
    order:{ items:[{drink:'sada',sugar:'mazboot'}], extras:['water'] },
    lineAr:'قهوة سادة مظبوط وواحد مياه.', lineEn:'Black coffee, medium, and a water.', voice:'m', audio:'c5' },

  { id:'salma', nameAr:'سلمى', nameEn:'Salma', roleAr:'مدرّسة', roleEn:'Teacher',
    look:{ skin:'#e6bd97', shirt:'#3d7f7a', head:'hair', hair:'#3b2418', build:'slim' },
    order:{ items:[{drink:'turki',sugar:'nosugar'}], extras:[] },
    lineAr:'قهوة تركي من غير سكر.', lineEn:'Turkish coffee, no sugar.', voice:'f', audio:'c6' },

  { id:'saber', nameAr:'عم صابر', nameEn:'Uncle Saber', roleAr:'بواب العمارة', roleEn:'Doorman',
    look:{ skin:'#bd8155', shirt:'#5a5f6b', head:'cap', cap:'#2f3a45', beard:'stubble', build:'wide' },
    order:{ items:[{drink:'tea',sugar:'mazboot'}], extras:['milk'] },
    lineAr:'شاي باللبن مظبوط.', lineEn:'Tea with milk, medium.', voice:'m', audio:'c7' },

  { id:'noha', nameAr:'نهى', nameEn:'Noha', roleAr:'ممرضة بعد الوردية', roleEn:'Nurse off shift',
    look:{ skin:'#e8c39e', shirt:'#4c6fa8', head:'hijab', hijab:'#3f7d6b', build:'slim' },
    order:{ items:[{drink:'nescafe',sugar:'mazboot'}], extras:['water'] },
    lineAr:'نسكافيه مظبوط وواحد مياه.', lineEn:'Nescafé, medium, and a water.', voice:'f', audio:'c8' }
];

let ORDERS = null;

const state = {
  lang:'ar',
  sound:true,
  money:0, correct:0, streak:0, bestStreak:0,
  shift:1, bestShift:1, bestMoney:0,
  index:0, queue:[], current:null,
  items:[{drink:null,sugar:null},{drink:null,sugar:null}],
  activeItem:0, neededItems:1,
  extras:new Set(),
  patience:1, patienceMs:0, patienceMs0:26000,
  timer:null, raf:null, changeTimer:null,
  busy:false, started:false, tutorial:false
};

const $ = (s) => document.querySelector(s);
const tr = (k) => (T[state.lang] || T.ar)[k] || k;
const L = (obj) => state.lang === 'en' ? obj.en : obj.ar;

const T = {
  ar:{ cash:'الفلوس', served:'الزباين', streak:'متتالية', drink:'الطلب', sugar:'السكر', extras:'معاه',
       serve:'سلّم الطلب', serveHint:'اختار المشروب الأول', start:'ابدأ الوردية', again:'وردية تانية',
       shift:'وردية', best:'أحسن وردية', queue:'مستنيين',
       startBtn:'ابدأ الوردية', startHint:'٨ زباين · ~٣ دقايق · من غير تسجيل',
       startSub:'كشك قهوة على الناصية، ووردية واحدة. اسمع الطلب، ركّبه، وسلّمه قبل ما الزبون يزهق.',
       how1:'الزبون بيقول طلبه بصوته — استنى الفقاعة تظهر.', how2:'اختار المشروب والسكر وأي حاجة معاه.', how3:'دوس «سلّم الطلب». كل ما تسرّع، البقشيش يزيد.',
       resumeAt:'واقف عند وردية', resumeNote:' — الصبر بيقل كل وردية.' },
  en:{ cash:'Cash', served:'Served', streak:'Streak', drink:'Drink', sugar:'Sugar', extras:'With',
       serve:'Serve order', serveHint:'Pick a drink first', start:'Start the shift', again:'One more shift',
       shift:'Shift', best:'Best shift', queue:'Waiting',
       startBtn:'Start the shift', startHint:'8 customers · ~3 minutes · no sign-up',
       startSub:'A coffee kiosk on the corner, one shift. Listen to the order, build it, serve it before the customer runs out of patience.',
       how1:'The customer says the order out loud — wait for the bubble.', how2:'Pick the drink, the sugar and any extras.', how3:'Press serve. The faster you are, the bigger the tip.',
       resumeAt:'You left off at shift', resumeNote:' — patience is shorter each shift.' }
};

/* ---------- audio ---------- */
let actx = null;
function audioCtx(){
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ actx = null; } }
  return actx;
}
function tone(freq, dur, type='sine', gain=0.12, delay=0){
  if (!state.sound) return;
  const ctx = audioCtx(); if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator(); const g = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}
function noiseBurst(dur=0.35, gain=0.05, freq=900){
  if (!state.sound) return;
  const ctx = audioCtx(); if (!ctx) return;
  const n = ctx.createBufferSource();
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  n.buffer = buf;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = gain;
  n.connect(bp).connect(g).connect(ctx.destination); n.start();
}
function sfx(kind){
  if (kind === 'step'){ if (!state.sound) return; noiseBurst(0.14, 0.045, 380); return; }
  if (!state.sound) return;
  switch(kind){
    case 'click': tone(520, 0.06, 'triangle', 0.06); break;
    case 'pour': noiseBurst(0.5, 0.05, 1100); tone(300,0.4,'sine',0.03); break;
    case 'clink': tone(1900,0.05,'square',0.03); tone(2600,0.04,'square',0.02,0.03); break;
    case 'correct': tone(660,0.12,'sine',0.10); tone(880,0.14,'sine',0.10,0.10); tone(1180,0.18,'sine',0.08,0.20); break;
    case 'coin': tone(1320,0.08,'square',0.05); tone(1760,0.10,'square',0.04,0.06); break;
    case 'wrong': tone(220,0.18,'sawtooth',0.09); tone(160,0.24,'sawtooth',0.08,0.12); break;
    case 'bell': tone(1046,0.18,'sine',0.07); tone(1568,0.22,'sine',0.05,0.12); break;
    case 'leave': tone(300,0.16,'triangle',0.07); tone(200,0.22,'triangle',0.06,0.14); break;
  }
}
let voiceAudio = null;
function duckAmb(on){
  const amb = $('#amb');
  if (!amb) return;
  try { amb.volume = on ? 0.028 : 0.1; } catch(e){}
}
function playClip(name){
  duckAmb(true);
  clearTimeout(duckAmb._t);
  duckAmb._t = setTimeout(() => duckAmb(false), 4200);
  if (!state.sound) return true;
  try {
    if (voiceAudio) voiceAudio.pause();
    voiceAudio = new Audio('audio/' + name + '.mp3');
    voiceAudio.volume = 0.95;
    voiceAudio.play().catch(()=>{});
    return true;
  } catch(e){ return false; }
}
function speak(text, clip){
  if (clip && playClip(clip)) return;
  if (!state.sound || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-EG'; u.rate = 0.95; u.pitch = 1.05;
    const v = (speechSynthesis.getVoices() || []).find(v => /ar/i.test(v.lang));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch(e){}
}

function avatarSVG(look){
  const skin  = look.skin  || '#c98a5b';
  const shirt = look.shirt || '#3f5f8a';
  const hair  = look.hair  || '#1d1512';
  const cap   = look.cap   || '#c9a227';
  const hijab = look.hijab || '#d1638a';
  const wide  = look.build === 'wide';

  const bodyTop = 152;
  const armW = wide ? 22 : 18;
  const body = `
    <path d="M100 ${bodyTop} c-${wide?36:30} 0 -${wide?58:52} 26 -${wide?58:52} 62 l0 58 l${wide?116:104} 0 l0 -58 c0 -36 -${wide?22:22} -62 -${wide?58:52} -62z" fill="${shirt}"/>
    <rect x="${wide?26:32}" y="${bodyTop+26}" width="${armW}" height="80" rx="${armW/2}" fill="rgba(0,0,0,.16)"/>
    <rect x="${wide?152:150}" y="${bodyTop+26}" width="${armW}" height="80" rx="${armW/2}" fill="rgba(0,0,0,.16)"/>
    <path d="M100 ${bodyTop} c-12 0 -20 6 -20 6 q10 8 20 8 q10 0 20 -8 q-8 -6 -20 -6z" fill="rgba(255,255,255,.16)"/>`;

  const neck = `<rect x="89" y="126" width="22" height="30" rx="10" fill="${skin}"/>`;
  const head = `<ellipse cx="100" cy="98" rx="38" ry="42" fill="${skin}"/>`;

  let headwear = '';
  if (look.head === 'hijab'){
    headwear = `
      <path d="M100 46 c-28 0 -47 21 -47 50 c0 18 5 32 13 42 c-3 -16 -2 -33 3 -44 c5 -11 16 -19 31 -19 c15 0 26 8 31 19 c5 11 6 28 3 44 c8 -10 13 -24 13 -42 c0 -29 -19 -50 -47 -50z" fill="${hijab}"/>
      <path d="M59 116 q-9 36 2 56 l20 0 q-12 -24 -10 -56z" fill="${hijab}"/>
      <path d="M141 116 q9 36 -2 56 l-20 0 q12 -24 10 -56z" fill="${hijab}"/>
      <path d="M100 46 c-28 0 -47 21 -47 50 c0 6 1 12 2 17 c7 -30 24 -46 45 -46 c21 0 38 16 45 46 c1 -5 2 -11 2 -17 c0 -29 -19 -50 -47 -50z" fill="rgba(0,0,0,.14)"/>`;
  } else if (look.head === 'cap'){
    headwear = `
      <path d="M62 92 c0 -22 17 -36 38 -36 c21 0 38 14 38 36 z" fill="${cap}"/>
      <rect x="52" y="86" width="96" height="10" rx="5" fill="${cap}"/>
      <path d="M62 92 c0 -22 17 -36 38 -36 c8 0 15 2 21 6 c-30 2 -46 14 -52 30z" fill="rgba(255,255,255,.16)"/>`;
  } else {
    headwear = `
      <path d="M61 100 c-2 -32 15 -50 39 -50 c24 0 41 18 39 50 c-6 -22 -18 -30 -39 -30 c-21 0 -33 8 -39 30z" fill="${hair}"/>
      <path d="M61 96 q-4 18 2 26 q4 -12 4 -24z" fill="${hair}"/>
      <path d="M139 96 q4 18 -2 26 q-4 -12 -4 -24z" fill="${hair}"/>`;
  }

  const face = `
    <ellipse class="eye" cx="86" cy="106" rx="4.4" ry="5.2" fill="#2a1c14"/>
    <ellipse class="eye" cx="114" cy="106" rx="4.4" ry="5.2" fill="#2a1c14"/>
    <path d="M79 95 q7 -4 14 -1" stroke="#2a1c14" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M107 94 q7 -3 14 1" stroke="#2a1c14" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M100 108 q3 9 -2 12" stroke="rgba(0,0,0,.20)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <ellipse class="mouth" cx="100" cy="132" rx="9" ry="5" fill="#8a4034"/>`;

  let beard = '';
  if (look.beard === 'full'){
    beard = `<path d="M63 104 q3 36 37 36 q34 0 37 -36 q-6 28 -37 28 q-31 0 -37 -28z" fill="${hair}"/>
             <path d="M86 122 q14 -6 28 0 q-6 7 -14 7 q-8 0 -14 -7z" fill="${hair}"/>`;
  } else if (look.beard === 'stubble'){
    beard = `<path d="M64 106 q4 34 36 34 q32 0 36 -34 q-6 24 -36 24 q-30 0 -36 -24z" fill="rgba(0,0,0,.13)"/>`;
  }

  return `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="272" rx="60" ry="8" fill="rgba(0,0,0,.32)"/>
    ${body}${neck}${head}${headwear}${face}${beard}
  </svg>`;
}



/* ---------- order generation + text ---------- */
function randOrder(shift){
  const dk = Object.keys(DRINKS), sk = Object.keys(SUGARS), xk = Object.keys(EXTRAS);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const count = shift >= 3 && Math.random() < 0.45 ? 2 : 1;
  const items = [];
  let guard = 0;
  while (items.length < count && guard++ < 40){
    const d = pick(dk), su = pick(sk);
    if (!items.some(i => i.drink === d && i.sugar === su)) items.push({ drink:d, sugar:su });
  }
  const extras = [];
  if (Math.random() < 0.55) extras.push(pick(xk));
  if (Math.random() < 0.18){ const e2 = pick(xk); if (!extras.includes(e2)) extras.push(e2); }
  return { items, extras };
}

function orderTextAr(order){
  const parts = order.items.map(it => DRINKS[it.drink].ar + ' ' + SUGARS[it.sugar].ar);
  let s = parts.join(' و');
  if (order.extras.includes('mint')) s += ' بالنعناع';
  if (order.extras.includes('milk')) s += ' باللبن';
  if (order.extras.includes('water')) s += ' وواحد مياه';
  return s + '.';
}
function orderTextEn(order){
  const parts = order.items.map(it => DRINKS[it.drink].en + ', ' + SUGARS[it.sugar].en.toLowerCase());
  let s = parts.join(' and ');
  if (order.extras.includes('mint')) s += ', with mint';
  if (order.extras.includes('milk')) s += ', with milk';
  if (order.extras.includes('water')) s += ', and a water';
  return s + '.';
}

/* a recorded clip exists only for the eight signature lines */
function clipFor(order){
  const t = orderTextAr(order);
  const hit = CUSTOMERS.find(c => c.lineAr === t && c.order);
  if (hit) return hit.audio;
  return null;
}

/* ---------- chips + tray ---------- */
function renderChips(){
  const dr = $('#drinkRow'); dr.innerHTML = '';
  Object.entries(DRINKS).forEach(([key, d]) => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.items[state.activeItem].drink === key ? ' selected' : '');
    b.innerHTML = `<span class="dot" style="background:${d.color};color:${d.color}"></span>${L(d)}`;
    b.onclick = () => { setItem({ drink:key }); };
    dr.appendChild(b);
  });
  const sr = $('#sugarRow'); sr.innerHTML = '';
  Object.entries(SUGARS).forEach(([key, s]) => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.items[state.activeItem].sugar === key ? ' selected' : '');
    b.textContent = L(s);
    b.onclick = () => { setItem({ sugar:key }); };
    sr.appendChild(b);
  });
  const er = $('#extraRow'); er.innerHTML = '';
  Object.entries(EXTRAS).forEach(([key, x]) => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.extras.has(key) ? ' selected' : '');
    b.innerHTML = `<span class="ico">${x.icon}</span>${L(x)}`;
    b.onclick = () => {
      state.extras.has(key) ? state.extras.delete(key) : state.extras.add(key);
      sfx('click'); renderChips(); renderTray();
    };
    er.appendChild(b);
  });
}

function setItem(patch){
  const it = state.items[state.activeItem];
  const before = it.drink;
  Object.assign(it, patch);
  if (patch.drink && patch.drink !== before){ sfx('pour'); pourCup(state.activeItem); }
  else sfx('click');
  renderChips(); renderTray(); syncServe();
}

function cupHTML(i, it){
  const color = it.drink ? DRINKS[it.drink].color : 'transparent';
  const badge = it.sugar ? L(SUGARS[it.sugar]) : '';
  return `<div class="cup ${it.drink ? 'filled' : ''} ${i === state.activeItem && state.neededItems > 1 ? 'active-cup' : ''}" data-cup="${i}">
    <svg viewBox="0 0 80 92" class="cup-svg">
      <defs><clipPath id="cupClip${i}"><path d="M14 18 h52 l-6 58 a10 10 0 0 1 -10 8 h-20 a10 10 0 0 1 -10 -8 z"/></clipPath></defs>
      <path class="cup-liquid" style="fill:${color}" d="M14 18 h52 l-6 58 a10 10 0 0 1 -10 8 h-20 a10 10 0 0 1 -10 -8 z" clip-path="url(#cupClip${i})"/>
      <path class="cup-glass" d="M14 18 h52 l-6 58 a10 10 0 0 1 -10 8 h-20 a10 10 0 0 1 -10 -8 z"/>
      <ellipse class="cup-rim" cx="40" cy="18" rx="26" ry="7"/>
      <g class="steam"><path d="M30 12 q6 -8 0 -14"/><path d="M40 10 q6 -8 0 -14"/><path d="M50 12 q6 -8 0 -14"/></g>
    </svg>
    <div class="cup-badge ${badge ? 'show' : ''}">${badge}</div>
    ${state.neededItems > 1 ? `<div class="cup-label">${i + 1}</div>` : ''}
  </div>`;
}

function renderTray(){
  const tray = $('#tray');
  const n = state.neededItems;
  let html = '<div class="tray-plate"></div><div class="cups">';
  for (let i = 0; i < n; i++) html += cupHTML(i, state.items[i]);
  html += '</div><div class="tray-extras" id="trayExtras"></div>';
  tray.innerHTML = html;
  tray.querySelectorAll('[data-cup]').forEach(el => {
    el.onclick = () => { state.activeItem = Number(el.dataset.cup); sfx('click'); renderChips(); renderTray(); };
  });
  const box = $('#trayExtras');
  state.extras.forEach(k => {
    const d = document.createElement('div');
    d.className = 'extra-chip'; d.innerHTML = EXTRAS[k].icon; d.title = L(EXTRAS[k]);
    box.appendChild(d);
  });
}

function pourCup(i){
  const el = document.querySelector(`[data-cup="${i}"] .cup-liquid`);
  if (!el) return;
  el.style.transition = 'none';
  el.style.transform = 'scaleY(0)'; el.style.transformOrigin = '50% 100%';
  requestAnimationFrame(() => {
    el.style.transition = 'transform .55s cubic-bezier(.2,.8,.3,1)';
    el.style.transform = 'scaleY(1)';
  });
}

function updateHud(){
  $('#money').textContent = state.money;
  $('#served').textContent = state.correct + '/' + CUSTOMERS.length;
  $('#streak').textContent = state.streak;
  $('#streakBox').classList.toggle('hot', state.streak >= 3);
  const sh = $('#shiftVal'); if (sh) sh.textContent = state.shift;
  const pb = $('#shiftBarFill');
  if (pb) pb.style.width = Math.min(100, Math.round((state.index / CUSTOMERS.length) * 100)) + '%';
}

function syncServe(){
  const btn = $('#serveBtn');
  const it = state.items[0];
  let ready = !!it.drink && !!it.sugar;
  for (let i = 1; i < state.neededItems; i++) ready = ready && !!state.items[i].drink && !!state.items[i].sugar;
  btn.disabled = !ready || state.busy || !!state.preparing;
  $('#serveHint').textContent = ready ? '' : tr('serveHint');
  $('#serveHint').style.display = ready ? 'none' : '';
}

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = state.lang;
  const setT = (id, key) => { const el = document.getElementById(id); if (el) el.textContent = tr(key); };
  setT('startSub', 'startSub'); setT('startHint', 'startHint');
  ['how1','how2','how3'].forEach((id, i) => { const el = document.getElementById(id); if (el) el.innerHTML = '<b>' + (state.lang === 'en' ? (i + 1) : ['١','٢','٣'][i]) + '</b> ' + tr(id); });
  const sb = document.getElementById('startBtn'); if (sb) sb.textContent = tr('startBtn');
  const sl = document.getElementById('startLang'); if (sl) sl.textContent = state.lang === 'en' ? 'العربية' : 'English';
  const se = document.getElementById('startSubEn'); if (se) se.style.display = state.lang === 'en' ? 'none' : '';
  const rn0 = document.getElementById('resumeNote');
  if (rn0 && state.shift > 1 && rn0.style.display !== 'none') rn0.textContent = tr('resumeAt') + ' ' + state.shift + tr('resumeNote');
  document.documentElement.dir = state.lang === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = tr(n.dataset.i18n); });
  $('#langBtn').textContent = state.lang === 'en' ? 'ع' : 'EN';
  renderChips(); renderTray(); updateHud(); renderQueue();
  if (state.current){
    $('#bubbleAr').textContent = state.current.lineAr;
    $('#bubbleEn').textContent = state.current.lineEn;
    $('#nameTag').textContent = state.lang === 'en'
      ? state.current.nameEn + ' · ' + state.current.roleEn
      : state.current.nameAr + ' · ' + state.current.roleAr;
  }
}

/* ---------- queue strip ---------- */
function ensureQueueStrip(){
  if ($('#queueStrip')) return;
  const strip = document.createElement('div');
  strip.id = 'queueStrip'; strip.className = 'queue-strip';
  $('#customerZone').appendChild(strip);
}

function renderQueue(){
  ensureQueueStrip();
  const strip = $('#queueStrip');
  const rest = state.queue.slice(state.index + 1, state.index + 3);
  strip.innerHTML = '';
  if (!rest.length || state.shift < 2) { strip.classList.remove('show'); return; }
  strip.classList.add('show');
  const lbl = document.createElement('span');
  lbl.className = 'queue-label'; lbl.textContent = tr('queue');
  strip.appendChild(lbl);
  rest.forEach(c => {
    const d = document.createElement('div');
    d.className = 'queue-dot';
    d.textContent = c.nameAr.slice(0, 2);
    d.title = c.nameAr;
    strip.appendChild(d);
  });
}

/* ---------- flow ---------- */
function patienceForShift(shift){
  return Math.max(13000, 26000 - (shift - 1) * 3000);
}

function shuffle(a){
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function startShift(next){
  if (next) state.shift += 1;
  try { localStorage.setItem('cafe_shift', String(state.shift)); } catch(e){}
  state.money = 0; state.correct = 0; state.streak = 0; state.bestStreak = 0;
  state.index = 0; state.queue = shuffle(CUSTOMERS);
  state.started = true; state.busy = false;
  state.patienceMs0 = patienceForShift(state.shift);
  $('#startScreen').classList.remove('show');
  $('#endScreen').classList.remove('show');
  $('#shiftVal').textContent = state.shift;
  updateHud();
  sfx('bell');
  nextCustomer();
}

function nextCustomer(){
  if (state.index >= state.queue.length) return endShift();
  const c = state.queue[state.index];
  state.current = c;
  let order = null, clip = null, textAr = null;
  const pool = ORDERS && ORDERS.customers && ORDERS.customers[c.id];
  if (pool && pool.length){
    const pick = pool[state.shift === 1 ? 0 : Math.floor(Math.random() * pool.length)];
    order = pick.order; clip = pick.audio; textAr = pick.lineAr;
  } else if (state.shift === 1 && c.order){
    order = c.order;
  } else {
    order = randOrder(state.shift);
  }
  state.currentOrder = order;
  c.lineAr = textAr || orderTextAr(order);
  c.lineEn = orderTextEn(order);

  state.neededItems = order.items.length;
  state.items = order.items.map(i => ({ drink:null, sugar:null }));
  state.activeItem = 0;
  state.extras = new Set();
  renderChips(); renderTray(); syncServe(); renderQueue();

  const wrap = $('#avatarWrap'), av = $('#avatar');
  const bubble = $('#bubble');
  bubble.classList.remove('show');
  $('#nameTag').classList.remove('show');
  $('#patience').classList.remove('show');
  if (state.changeTimer) { clearTimeout(state.changeTimer); state.changeTimer = null; }

  av.innerHTML = avatarSVG(c.look);
  av.classList.remove('talking','happy','angry');
  wrap.classList.remove('in','out','walk'); void wrap.offsetWidth; wrap.classList.add('in');
  $('#nameTag').textContent = state.lang === 'en' ? c.nameEn + ' · ' + c.roleEn : c.nameAr + ' · ' + c.roleAr;

  setTimeout(() => {
    $('#nameTag').classList.add('show');
    speak(c.lineAr, clip);
    av.classList.add('talking');
    setTimeout(() => av.classList.remove('talking'), 2600);
  }, 320);

  setTimeout(() => {
    if (state.current !== c) return;
    $('#bubbleAr').textContent = c.lineAr;
    $('#bubbleEn').textContent = c.lineEn;
    bubble.classList.add('show');
    startPatience();
    maybeChangeOrder(c);
  }, 2500);
}

/* from shift three, one customer per shift changes their mind mid-order */
function maybeChangeOrder(c){
  const isChanger = state.shift >= 3 && (state.index === 3 || (state.index === 5 && state.shift >= 4));
  if (!isChanger) return;
  state.changeTimer = setTimeout(() => {
    if (state.current !== c || state.busy) return;
    const o = state.currentOrder;
    const which = Math.random() < 0.5 ? 'sugar' : 'extras';
    if (which === 'sugar'){
      const keys = Object.keys(SUGARS);
      const it = o.items[0];
      it.sugar = keys[(keys.indexOf(it.sugar) + 1) % keys.length];
    } else {
      const keys = Object.keys(EXTRAS);
      o.extras = [keys[Math.floor(Math.random() * keys.length)]];
    }
    c.lineAr = orderTextAr(o); c.lineEn = orderTextEn(o);
    $('#bubbleAr').textContent = c.lineAr;
    $('#bubbleEn').textContent = c.lineEn;
    toast(state.lang === 'en' ? 'They changed the order!' : 'غيّر طلبه!', 'bad');
    sfx('bell');
    speak(c.lineAr, null);
  }, Math.round(state.patienceMs0 * 0.45));
}

function startPatience(){
  stopPatience();
  state.patience = 1;
  state.patienceMs = performance.now();
  const bar = $('#patience'), fill = $('#patienceFill');
  bar.classList.add('show');
  const tick = (now) => {
    const left = 1 - (now - state.patienceMs) / state.patienceMs0;
    state.patience = Math.max(0, left);
    fill.style.width = (state.patience * 100).toFixed(1) + '%';
    fill.classList.toggle('warn', state.patience <= 0.55 && state.patience > 0.28);
    fill.classList.toggle('danger', state.patience <= 0.28);
    if (left <= 0) { stopPatience(); timeoutCustomer(); return; }
    state.raf = requestAnimationFrame(tick);
  };
  state.raf = requestAnimationFrame(tick);
}
function stopPatience(){
  if (state.raf) cancelAnimationFrame(state.raf);
  state.raf = null;
}

function floatText(text, x, y, color){
  const layer = $('#floatLayer');
  const d = document.createElement('div');
  d.className = 'floaty'; d.textContent = text;
  if (color) d.style.color = color;
  d.style.left = x + 'px'; d.style.top = y + 'px';
  layer.appendChild(d);
  setTimeout(() => d.remove(), 1200);
}
function flyCoins(n){
  const layer = $('#floatLayer');
  const target = $('#money').getBoundingClientRect();
  for (let i = 0; i < n; i++){
    const c = document.createElement('div');
    c.className = 'coin';
    const tray = $('#tray').getBoundingClientRect();
    c.style.left = (tray.left + tray.width / 2 - 8 + (Math.random() * 40 - 20)) + 'px';
    c.style.top = (tray.top + 10) + 'px';
    layer.appendChild(c);
    requestAnimationFrame(() => {
      c.style.transform = `translate(${target.left - tray.left - 20}px, ${target.top - tray.top - 20}px) scale(.6)`;
      c.style.opacity = '0';
    });
    setTimeout(() => c.remove(), 900);
  }
}
function toast(text, kind){
  const layer = $('#floatLayer');
  const d = document.createElement('div');
  d.className = 'toast ' + (kind || '');
  d.textContent = text;
  layer.appendChild(d);
  setTimeout(() => d.remove(), 1500);
}

function flyCupToCustomer(){
  const cup = document.querySelector('[data-cup="0"]');
  const av = $('#avatarWrap');
  if (!cup || !av) return;
  const c = cup.getBoundingClientRect(), a = av.getBoundingClientRect();
  cup.style.setProperty('--fly-x', ((a.left + a.width / 2) - (c.left + c.width / 2)).toFixed(0) + 'px');
  cup.style.setProperty('--fly-y', ((a.top + a.height * 0.55) - (c.top + c.height / 2)).toFixed(0) + 'px');
  cup.classList.add('flying');
  setTimeout(() => cup.classList.remove('flying'), 680);
}

function showMismatch(){
  const o = state.currentOrder; if (!o) return;
  const nameD = (k) => (k && DRINKS[k]) ? L(DRINKS[k]) : '—';
  const nameS = (k) => (k && SUGARS[k]) ? L(SUGARS[k]) : '—';
  const nameE = (k) => (k && EXTRAS[k]) ? L(EXTRAS[k]) : (k || '—');
  const mine = state.items.slice(0, state.neededItems).map(i => ({ drink: i.drink, sugar: i.sugar }));
  const bits = [];
  for (let i = 0; i < Math.max(o.items.length, mine.length); i++){
    const w = o.items[i] || {}, m = mine[i] || {};
    if (w.drink !== m.drink || w.sugar !== m.sugar){
      bits.push((i + 1) + ': ' + nameD(w.drink) + ' ' + nameS(w.sugar) + ' / ' + nameD(m.drink) + ' ' + nameS(m.sugar));
    }
  }
  const wE = (o.extras || []).slice().sort().join(','), mE = Array.from(state.extras).sort().join(',');
  if (wE !== mE){
    bits.push(tr('extras') + ': ' + ((o.extras || []).map(nameE).join(' + ') || '—') + ' / ' + (Array.from(state.extras).map(nameE).join(' + ') || '—'));
  }
  if (!bits.length) return;
  const box = $('#mismatch');
  if (box){
    box.innerHTML = '<b>' + (state.lang === 'en' ? 'Asked for / you served' : 'طلبه / اللي سلمته') + '</b>' + bits.map(b => '<span>' + b + '</span>').join('');
    box.classList.add('show');
    clearTimeout(showMismatch._t);
    showMismatch._t = setTimeout(() => box.classList.remove('show'), 3400);
  }
  const keysD = Object.keys(DRINKS), keysS = Object.keys(SUGARS);
  const rowD = Array.from(document.querySelectorAll('#drinkRow .chip'));
  const rowS = Array.from(document.querySelectorAll('#sugarRow .chip'));
  for (let i = 0; i < o.items.length; i++){
    const w = o.items[i], m = mine[i] || {};
    if (w.drink !== m.drink && rowD[keysD.indexOf(w.drink)]) rowD[keysD.indexOf(w.drink)].classList.add('wrong');
    if (w.sugar !== m.sugar && rowS[keysS.indexOf(w.sugar)]) rowS[keysS.indexOf(w.sugar)].classList.add('wrong');
  }
  setTimeout(() => document.querySelectorAll('.chip.wrong').forEach(b => b.classList.remove('wrong')), 2800);
}

function isCorrect(){
  const o = state.currentOrder; if (!o) return false;
  if (state.neededItems !== o.items.length) return false;
  for (let i = 0; i < o.items.length; i++){
    if (state.items[i].drink !== o.items[i].drink) return false;
    if (state.items[i].sugar !== o.items[i].sugar) return false;
  }
  const want = new Set(o.extras), have = state.extras;
  if (want.size !== have.size) return false;
  for (const k of want) if (!have.has(k)) return false;
  return true;
}

function serve(){
  if (state.busy || state.preparing || !state.current) return;
  const it = state.items[0];
  if (!it.drink || !it.sugar) return;
  state.preparing = true;
  syncServe();
  startPrepare(820 + Math.round(Math.random() * 380));
}

/* the cup is actually made before it can be served */
function startPrepare(ms){
  const bar = $('#prepBar'), fill = $('#prepFill');
  const cup = document.querySelector('[data-cup="0"]');
  if (cup) cup.classList.add('brewing');
  if (bar){
    bar.classList.add('show');
    if (fill){
      fill.style.transition = 'none'; fill.style.width = '0%';
      requestAnimationFrame(() => { fill.style.transition = 'width ' + ms + 'ms linear'; fill.style.width = '100%'; });
    }
  }
  sfx('pour');
  setTimeout(() => {
    if (bar) bar.classList.remove('show');
    if (cup) cup.classList.remove('brewing');
    state.preparing = false;
    resolveServe();
  }, ms);
}

function resolveServe(){
  const it = state.items[0];
  if (!it.drink || !it.sugar) { syncServe(); return; }
  state.busy = true; syncServe();
  const av = $('#avatar');
  const c = state.current;
  sfx('clink');

  if (isCorrect()){
    const speed = Math.round(state.patience * 8);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const streakBonus = state.streak >= 3 ? Math.min(6, state.streak) : 0;
    const multi = state.neededItems > 1 ? 6 : 0;
    const gain = 10 + speed + streakBonus + multi;
    state.money += gain; state.correct += 1;
    stopPatience();
    $('#patience').classList.remove('show');
    sfx('correct'); setTimeout(() => sfx('coin'), 120);
    av.classList.add('happy');
    flyCupToCustomer();
    const rect = $('#tray').getBoundingClientRect();
    floatText('+' + gain + ' ج', rect.left + rect.width / 2 - 20, rect.top - 10);
    flyCoins(3);
    toast(state.streak >= 3 ? 'متتالية ×' + state.streak + '!' : (state.lang === 'en' ? 'Served!' : 'تسلم إيدك!'), 'good');
    speak(state.lang === 'en' ? 'Thanks, boss.' : 'تسلم إيدك يا معلم.', 'thanks_' + c.voice);
    updateHud();
    setTimeout(() => { av.classList.remove('happy'); leaveCustomer(); }, 1100);
  } else {
    state.streak = 0;
    state.patience = Math.max(0.12, state.patience - 0.18);
    state.patienceMs = performance.now() - (1 - state.patience) * state.patienceMs0;
    sfx('wrong');
    av.classList.add('angry');
    toast(state.lang === 'en' ? 'That is not my order!' : 'ده مش طلبي!', 'bad');
    speak(state.lang === 'en' ? 'That is not my order!' : 'ده مش طلبي!', 'angry_' + c.voice);
    showMismatch();
    updateHud();
    setTimeout(() => av.classList.remove('angry'), 600);
    state.busy = false; syncServe();
  }
}

function leaveCustomer(){
  const wrap = $('#avatarWrap');
  wrap.classList.remove('in'); wrap.classList.add('out','walk');
  $('#bubble').classList.remove('show');
  $('#nameTag').classList.remove('show');
  state.index += 1;
  state.busy = false;
  setTimeout(() => sfx('step'), 110);
  setTimeout(() => wrap.classList.remove('walk'), 640);
  setTimeout(() => { if (state.started) nextCustomer(); }, 1350);
}

function timeoutCustomer(){
  const c = state.current;
  if (!c) return;
  state.streak = 0; updateHud();
  state.busy = true; syncServe();
  sfx('leave');
  toast(state.lang === 'en' ? 'They gave up and left' : 'الزبون زهق ومشي', 'bad');
  speak(state.lang === 'en' ? 'I am off.' : 'أنا ماشي.', 'leave_' + c.voice);
  const av = $('#avatar'); av.classList.add('angry');
  $('#patience').classList.remove('show');
  setTimeout(() => { av.classList.remove('angry'); leaveCustomer(); }, 1000);
}

function endShift(){
  state.started = false;
  stopPatience();
  if (state.changeTimer) clearTimeout(state.changeTimer);
  const maxMoney = CUSTOMERS.length * 20;
  const ratio = state.money / maxMoney;
  let stars = 1;
  if (ratio >= 0.92) stars = 5; else if (ratio >= 0.76) stars = 4; else if (ratio >= 0.56) stars = 3; else if (ratio >= 0.32) stars = 2;

  let best = state.bestMoney;
  try {
    best = Number(localStorage.getItem('cafe_best_money') || 0);
    if (state.money > best){ best = state.money; localStorage.setItem('cafe_best_money', String(best)); }
    const bs = Number(localStorage.getItem('cafe_best_shift') || 1);
    if (state.shift > bs) localStorage.setItem('cafe_best_shift', String(state.shift));
    state.bestMoney = best;
  } catch(e){}

  $('#starsResult').innerHTML = '★★★★★'.split('').map((s, i) =>
    `<span class="${i < stars ? '' : 'dim'}">★</span>`).join('');
  $('#endMoney').textContent = state.money;
  $('#endCorrect').textContent = state.correct;
  $('#endStreak').textContent = state.bestStreak;
  const isRecord = state.money >= best && state.money > 0;
  const lines = ['الكشك لسه محتاجك', 'مش وحش، جرّب تاني', 'وردية معقولة', 'إيدك حلوة يا معلم', 'معلم الكشك!'];
  $('#endTitle').textContent = isRecord
    ? (state.lang === 'en' ? 'New best shift' : 'أحسن وردية لحد دلوقتي')
    : (state.lang === 'en' ? 'Shift over' : 'خلصت الوردية');
  $('#endLine').textContent = state.lang === 'en'
    ? 'Best so far: ' + best + ' EGP. Ready for another?'
    : lines[stars - 1] + ' — أحسن وردية: ' + best + ' ج.م';
  $('#endHint').textContent = state.lang === 'en'
    ? 'Next shift: shorter patience, more waiting customers.'
    : 'الوردية الجاية: صبر أقصر وزباين مستنيين.';
  $('#againBtn').textContent = (state.lang === 'en' ? 'Continue: shift ' : 'كمّل من وردية ') + (state.shift + 1);
  const rb = $('#restartBtn');
  if (rb) rb.textContent = state.lang === 'en' ? 'Start over' : 'ابدأ من الأول';
  $('#endScreen').classList.add('show');
  sfx('bell');
}

/* ---------- tutorial ---------- */
function buildTutorial(){
  const stepsAr = [
    { t:'١ · اسمع الطلب', d:'الزبون بيقول طلبه بصوته، وبعد ٢٫٥ ثانية تظهر الفقاعة العربي وتحتها الترجمة الإنجليزي.' },
    { t:'٢ · ركّب الطلب', d:'اختار المشروب، السكر، وأي حاجة معاه. لو الزبون طالب صنفين، دوس على الكوب التاني وكمّل.' },
    { t:'٣ · سلّم قبل ما يزهق', d:'دوس «سلّم الطلب». الغلط بيقلل صبر الزبون، ولو الصبر خلص بيمشي.' }
  ];
  const stepsEn = [
    { t:'1 · Hear the order', d:'The customer says it out loud; 2.5 seconds later the Arabic bubble appears with an English subtitle under it.' },
    { t:'2 · Build the order', d:'Pick the drink, the sugar and any extras. If they ask for two items, tap the second cup and keep going.' },
    { t:'3 · Serve before they give up', d:'Press serve. A wrong order costs patience, and when patience runs out they walk.' }
  ];
  const steps = state.lang === 'en' ? stepsEn : stepsAr;
  let i = 0;
  const box = $('#tutorialBox');
  const paint = () => {
    box.innerHTML = `<div class="tut-step" dir="ltr">${i + 1} / ${steps.length}</div>
      <h3>${steps[i].t}</h3><p>${steps[i].d}</p>
      <div class="tut-dots">${steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <button class="primary" id="tutNext">${i === steps.length - 1 ? (state.lang === 'en' ? "Let's play" : 'يلا نبدأ') : (state.lang === 'en' ? 'Next' : 'التالي')}</button>`;
    $('#tutNext').onclick = () => {
      sfx('click');
      if (i === steps.length - 1){ $('#tutorial').classList.remove('show'); startShift(false); }
      else { i++; paint(); }
    };
  };
  paint();
  $('#tutorial').classList.add('show');
}

/* ---------- boot ---------- */
function makeStars(){
  const box = $('#stars'); box.innerHTML = '';
  for (let i = 0; i < 46; i++){
    const s = document.createElement('i');
    s.className = 'star';
    const size = Math.random() * 2 + 1;
    s.style.width = s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 60 + '%';
    s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
    box.appendChild(s);
  }
}

function init(){
  makeStars();
  fetch('orders.json').then(r => r.ok ? r.json() : null).then(d => { ORDERS = d; }).catch(()=>{});
  try {
    state.shift = Math.max(1, Number(localStorage.getItem('cafe_shift') || 1));
    state.bestMoney = Number(localStorage.getItem('cafe_best_money') || 0);
  } catch(e){}
  $('#shiftVal').textContent = state.shift;
  renderChips(); renderTray(); updateHud(); syncServe();
  $('#startBtn').onclick = () => { audioCtx(); buildTutorial(); };
  $('#againBtn').onclick = () => { startShift(true); };
  const rb0 = $('#restartBtn');
  if (rb0) rb0.onclick = () => { try { localStorage.setItem('cafe_shift', '1'); } catch(e){} state.shift = 1; startShift(false); };
  const rn = $('#resumeNote');
  if (rn && state.shift > 1){
    rn.textContent = (state.lang === 'en' ? 'You left off at shift ' : 'واقف عند وردية ') + state.shift + (state.lang === 'en' ? ' — patience is shorter each shift.' : ' — الصبر بيقل كل وردية.');
    rn.style.display = '';
  }
  const amb = $('#amb');
  if (amb){ amb.volume = 0.1; amb.play().catch(()=>{}); }
  $('#serveBtn').onclick = serve;
  $('#langBtn').onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; sfx('click'); applyLang(); };
  const slb = $('#startLang');
  if (slb) slb.onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; sfx('click'); applyLang(); };
  applyLang();
  $('#soundBtn').onclick = () => {
    state.sound = !state.sound;
    $('#soundBtn').classList.toggle('off', !state.sound);
    if (!state.sound){ if (voiceAudio) voiceAudio.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  };
  document.addEventListener('keydown', (e) => {
    const keys = Object.keys(DRINKS);
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9 && keys[n - 1]){ setItem({ drink: keys[n - 1] }); }
    if (e.key === 'Tab' && state.neededItems > 1){ e.preventDefault(); state.activeItem = (state.activeItem + 1) % state.neededItems; renderChips(); renderTray(); }
    if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); if (!$('#serveBtn').disabled) serve(); }
  });
  if ('serviceWorker' in navigator){
    navigator.serviceWorker.register('/sw.js').catch(()=>{});
  }
}
window.__cafe = { state, DRINKS, SUGARS, EXTRAS, serve, startShift, endShift, randOrder };
document.addEventListener('DOMContentLoaded', init);


