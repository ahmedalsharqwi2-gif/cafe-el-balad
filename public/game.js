/* قهوة البلد — Cafe El Balad
   A small Egyptian-dialect browser game: one shift, eight customers, build and serve. */

const DRINKS = {
  turki:   { ar:'قهوة تركي', en:'Turkish coffee', color:'#3a2118' },
  sada:    { ar:'قهوة سادة', en:'Black coffee',   color:'#5b3320' },
  nescafe: { ar:'نسكافيه',   en:'Nescafé',        color:'#a97c50' },
  tea:     { ar:'شاي',       en:'Tea',            color:'#8f3b1e' },
  yansoon: { ar:'ينسون',     en:'Anise tea',      color:'#c9a227' }
};
const SUGARS = {
  mazboot: { ar:'مظبوط',       en:'Medium' },
  zeyada:  { ar:'زيادة سكر',   en:'Extra sugar' },
  nosugar: { ar:'من غير سكر',  en:'No sugar' }
};
const EXTRAS = {
  water: { ar:'مياه', en:'Water', icon:'💧' },
  milk:  { ar:'لبن',  en:'Milk',  icon:'🥛' },
  mint:  { ar:'نعناع',en:'Mint',  icon:'🌿' }
};

const CUSTOMERS = [
  { id:'ragab', nameAr:'عم رجب', nameEn:'Uncle Ragab', roleAr:'عامل بناء', roleEn:'Builder',
    look:{ skin:'#c98a5b', shirt:'#3f5f8a', head:'cap', cap:'#c9a227', beard:'stubble', build:'wide' },
    order:{ drink:'turki', sugar:'mazboot', extras:[] },
    lineAr:'قهوة تركي مظبوط، لو سمحت.', lineEn:'Turkish coffee, medium, please.', voice:'m', audio:'c1' },

  { id:'amina', nameAr:'أمينة', nameEn:'Amina', roleAr:'طالبة', roleEn:'Student',
    look:{ skin:'#e0b48c', shirt:'#8e5f9e', head:'hijab', hijab:'#d1638a', build:'slim' },
    order:{ drink:'tea', sugar:'zeyada', extras:['mint'] },
    lineAr:'شاي بالنعناع زيادة سكر.', lineEn:'Tea with mint, extra sugar.', voice:'f', audio:'c2' },

  { id:'mahmoud', nameAr:'محمود', nameEn:'Mahmoud', roleAr:'سواق ميكروباص', roleEn:'Minibus driver',
    look:{ skin:'#b8794e', shirt:'#4a6b4a', head:'hair', hair:'#1d1512', beard:'full', build:'wide' },
    order:{ drink:'nescafe', sugar:'nosugar', extras:['milk'] },
    lineAr:'نسكافيه باللبن من غير سكر.', lineEn:'Nescafé with milk, no sugar.', voice:'m', audio:'c3' },

  { id:'zaynab', nameAr:'الحاجة زينب', nameEn:'Hagga Zaynab', roleAr:'جارتنا', roleEn:'Neighbour',
    look:{ skin:'#d9a877', shirt:'#6b4a7a', head:'hijab', hijab:'#f0e6d2', build:'slim' },
    order:{ drink:'yansoon', sugar:'zeyada', extras:[] },
    lineAr:'ينسون سخن زيادة سكر.', lineEn:'Hot anise tea, extra sugar.', voice:'f', audio:'c4' },

  { id:'karim', nameAr:'كريم', nameEn:'Karim', roleAr:'شاب بسماعات', roleEn:'Headphones guy',
    look:{ skin:'#cf9160', shirt:'#c4552f', head:'hair', hair:'#241a14', beard:'none', build:'slim' },
    order:{ drink:'sada', sugar:'mazboot', extras:['water'] },
    lineAr:'قهوة سادة مظبوط وواحد مياه.', lineEn:'Black coffee, medium, and a water.', voice:'m', audio:'c5' },

  { id:'salma', nameAr:'سلمى', nameEn:'Salma', roleAr:'مدرّسة', roleEn:'Teacher',
    look:{ skin:'#e6bd97', shirt:'#3d7f7a', head:'hair', hair:'#3b2418', build:'slim' },
    order:{ drink:'turki', sugar:'nosugar', extras:[] },
    lineAr:'قهوة تركي من غير سكر.', lineEn:'Turkish coffee, no sugar.', voice:'f', audio:'c6' },

  { id:'saber', nameAr:'عم صابر', nameEn:'Uncle Saber', roleAr:'بواب العمارة', roleEn:'Doorman',
    look:{ skin:'#bd8155', shirt:'#5a5f6b', head:'cap', cap:'#2f3a45', beard:'stubble', build:'wide' },
    order:{ drink:'tea', sugar:'mazboot', extras:['milk'] },
    lineAr:'شاي باللبن مظبوط.', lineEn:'Tea with milk, medium.', voice:'m', audio:'c7' },

  { id:'noha', nameAr:'نهى', nameEn:'Noha', roleAr:'ممرضة بعد الوردية', roleEn:'Nurse off shift',
    look:{ skin:'#e8c39e', shirt:'#4c6fa8', head:'hijab', hijab:'#3f7d6b', build:'slim' },
    order:{ drink:'nescafe', sugar:'mazboot', extras:['water'] },
    lineAr:'نسكافيه مظبوط وواحد مياه.', lineEn:'Nescafé, medium, and a water.', voice:'f', audio:'c8' }
];

const SFX = {
  click:'', correct:'', wrong:'', coin:'', bell:'', leave:''
};

const state = {
  lang:'ar',
  sound:true,
  money:0, correct:0, streak:0, bestStreak:0,
  index:0, queue:[], current:null,
  drink:null, sugar:null, extras:new Set(),
  patience:1, patienceMs:0, timer:null, raf:null,
  busy:false, started:false
};

const $ = (s) => document.querySelector(s);
const el = {};

/* ---------- tiny audio engine (no files needed) ---------- */
let actx = null;
function audioCtx(){
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ actx = null; } }
  return actx;
}
function tone(freq, dur, type='sine', gain=0.12, delay=0){
  if (!state.sound) return;
  const ctx = audioCtx(); if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}
function sfx(kind){
  switch(kind){
    case 'click': tone(520, 0.06, 'triangle', 0.06); break;
    case 'correct': tone(660,0.12,'sine',0.10); tone(880,0.14,'sine',0.10,0.10); tone(1180,0.18,'sine',0.08,0.20); break;
    case 'coin': tone(1320,0.08,'square',0.05); tone(1760,0.10,'square',0.04,0.06); break;
    case 'wrong': tone(220,0.18,'sawtooth',0.09); tone(160,0.24,'sawtooth',0.08,0.12); break;
    case 'bell': tone(1046,0.18,'sine',0.07); tone(1568,0.22,'sine',0.05,0.12); break;
    case 'leave': tone(300,0.16,'triangle',0.07); tone(200,0.22,'triangle',0.06,0.14); break;
  }
}
let voiceAudio = null;
function playVoice(name){
  if (!state.sound) return;
  try {
    if (voiceAudio) { voiceAudio.pause(); }
    voiceAudio = new Audio('audio/' + name + '.mp3');
    voiceAudio.volume = 0.95;
    voiceAudio.play().catch(()=>{});
  } catch(e){}
}

/* ---------- avatars ---------- */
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

/* ---------- i18n ---------- */
const T = {
  ar:{ cash:'الفلوس', served:'الزباين', streak:'متتالية', drink:'الطلب', sugar:'السكر', extras:'معاه',
       serve:'سلّم الطلب', serveHint:'اختار المشروب الأول', start:'ابدأ الوردية', again:'وردية تانية' },
  en:{ cash:'Cash', served:'Served', streak:'Streak', drink:'Drink', sugar:'Sugar', extras:'With',
       serve:'Serve order', serveHint:'Pick a drink first', start:'Start the shift', again:'One more shift' }
};
const tr = (k) => (T[state.lang] || T.ar)[k] || k;
const L = (obj) => state.lang === 'en' ? obj.en : obj.ar;

function applyLang(){
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = tr(n.dataset.i18n); });
  $('#langBtn').textContent = state.lang === 'en' ? 'ع' : 'EN';
  renderChips(); renderTray(); updateHud();
  if (state.current) {
    $('#bubbleAr').textContent = state.current.lineAr;
    $('#bubbleEn').textContent = state.current.lineEn;
    $('#nameTag').textContent = state.lang === 'en'
      ? state.current.nameEn + ' · ' + state.current.roleEn
      : state.current.nameAr + ' · ' + state.current.roleAr;
  }
}

/* ---------- chips + tray ---------- */
function renderChips(){
  const dr = $('#drinkRow'); dr.innerHTML = '';
  Object.entries(DRINKS).forEach(([key, d]) => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.drink === key ? ' selected' : '');
    b.innerHTML = `<span class="dot" style="background:${d.color};color:${d.color}"></span>${L(d)}`;
    b.onclick = () => { state.drink = key; sfx('click'); renderChips(); renderTray(); syncServe(); };
    dr.appendChild(b);
  });

  const sr = $('#sugarRow'); sr.innerHTML = '';
  Object.entries(SUGARS).forEach(([key, s]) => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.sugar === key ? ' selected' : '');
    b.textContent = L(s);
    b.onclick = () => { state.sugar = key; sfx('click'); renderChips(); syncServe(); };
    sr.appendChild(b);
  });

  const er = $('#extraRow'); er.innerHTML = '';
  Object.entries(EXTRAS).forEach(([key, x]) => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.extras.has(key) ? ' selected' : '');
    b.innerHTML = `<span>${x.icon}</span>${L(x)}`;
    b.onclick = () => {
      state.extras.has(key) ? state.extras.delete(key) : state.extras.add(key);
      sfx('click'); renderChips(); renderTray();
    };
    er.appendChild(b);
  });
}

function renderTray(){
  const cup = $('#cup'), badge = $('#cupBadge'), extrasBox = $('#trayExtras');
  if (state.drink){
    cup.classList.add('filled');
    cup.style.setProperty('--liquid', DRINKS[state.drink].color);
  } else {
    cup.classList.remove('filled');
  }
  const b = [];
  if (state.sugar) b.push(L(SUGARS[state.sugar]));
  badge.textContent = b.join(' · ');
  badge.classList.toggle('show', b.length > 0);
  extrasBox.innerHTML = '';
  state.extras.forEach(k => {
    const d = document.createElement('div');
    d.className = 'extra-chip'; d.textContent = EXTRAS[k].icon;
    d.title = L(EXTRAS[k]);
    extrasBox.appendChild(d);
  });
}

function updateHud(){
  $('#money').textContent = state.money;
  $('#served').textContent = state.correct + '/' + CUSTOMERS.length;
  $('#streak').textContent = state.streak;
  $('#streakBox').classList.toggle('hot', state.streak >= 3);
}

function syncServe(){
  const btn = $('#serveBtn');
  const ready = !!state.drink && !!state.sugar;
  btn.disabled = !ready || state.busy;
  $('#serveHint').textContent = ready ? '' : tr('serveHint');
  $('#serveHint').style.display = ready ? 'none' : '';
}

/* ---------- flow ---------- */
const PATIENCE_MS = 26000;

function shuffle(a){
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function startShift(){
  state.money = 0; state.correct = 0; state.streak = 0; state.bestStreak = 0;
  state.index = 0; state.queue = shuffle(CUSTOMERS);
  state.started = true; state.busy = false;
  $('#startScreen').classList.remove('show');
  $('#endScreen').classList.remove('show');
  updateHud();
  sfx('bell');
  nextCustomer();
}

function nextCustomer(){
  if (state.index >= state.queue.length) return endShift();
  const c = state.queue[state.index];
  state.current = c;
  state.drink = null; state.sugar = null; state.extras = new Set();
  renderChips(); renderTray(); syncServe();

  const wrap = $('#avatarWrap'), av = $('#avatar');
  const bubble = $('#bubble');
  bubble.classList.remove('show');
  $('#nameTag').classList.remove('show');
  $('#patience').classList.remove('show');

  av.innerHTML = avatarSVG(c.look);
  av.classList.remove('talking','happy','angry');
  wrap.classList.remove('in');
  void wrap.offsetWidth;
  wrap.classList.add('in');

  $('#nameTag').textContent = state.lang === 'en' ? c.nameEn + ' · ' + c.roleEn : c.nameAr + ' · ' + c.roleAr;

  setTimeout(() => {
    $('#nameTag').classList.add('show');
    playVoice(c.audio);
    av.classList.add('talking');
    setTimeout(() => av.classList.remove('talking'), 2600);
  }, 320);

  // Arabic bubble appears after 2.5s, with the English line under it
  setTimeout(() => {
    if (state.current !== c) return;
    $('#bubbleAr').textContent = c.lineAr;
    $('#bubbleEn').textContent = c.lineEn;
    bubble.classList.add('show');
    startPatience();
  }, 2500);
}

function startPatience(){
  stopPatience();
  state.patience = 1;
  state.patienceMs = performance.now();
  const bar = $('#patience'), fill = $('#patienceFill');
  bar.classList.add('show');
  const tick = (now) => {
    const left = 1 - (now - state.patienceMs) / PATIENCE_MS;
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
function toast(text, kind){
  const layer = $('#floatLayer');
  const d = document.createElement('div');
  d.className = 'toast ' + (kind || '');
  d.textContent = text;
  layer.appendChild(d);
  setTimeout(() => d.remove(), 1500);
}

function isCorrect(){
  const c = state.current; if (!c) return false;
  const want = new Set(c.order.extras);
  const have = state.extras;
  if (state.drink !== c.order.drink) return false;
  if (state.sugar !== c.order.sugar) return false;
  if (want.size !== have.size) return false;
  for (const k of want) if (!have.has(k)) return false;
  return true;
}

function serve(){
  if (state.busy || !state.current || !state.drink || !state.sugar) return;
  state.busy = true; syncServe();
  const av = $('#avatar');
  const cup = $('#cup');
  const c = state.current;

  if (isCorrect()){
    const speed = Math.round(state.patience * 8);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const streakBonus = state.streak >= 3 ? Math.min(6, state.streak) : 0;
    const gain = 10 + speed + streakBonus;
    state.money += gain; state.correct += 1;
    stopPatience();
    $('#patience').classList.remove('show');
    sfx('correct'); setTimeout(() => sfx('coin'), 120);
    av.classList.add('happy');
    cup.classList.add('filled');
    const rect = cup.getBoundingClientRect();
    floatText('+' + gain + ' ج', rect.left + rect.width / 2 - 20, rect.top - 10);
    toast(state.streak >= 3 ? 'متتالية ×' + state.streak + '!' : (state.lang === 'en' ? 'Served!' : 'تسلم إيدك!'), 'good');
    playVoice('thanks_' + c.voice);
    updateHud();
    setTimeout(() => { av.classList.remove('happy'); leaveCustomer(); }, 1100);
  } else {
    state.streak = 0;
    state.patience = Math.max(0.12, state.patience - 0.18);
    state.patienceMs = performance.now() - (1 - state.patience) * PATIENCE_MS;
    sfx('wrong');
    av.classList.add('angry');
    toast(state.lang === 'en' ? 'That is not my order!' : 'ده مش طلبي!', 'bad');
    playVoice('angry_' + c.voice);
    updateHud();
    setTimeout(() => av.classList.remove('angry'), 600);
    state.busy = false; syncServe();
  }
}

function leaveCustomer(){
  const wrap = $('#avatarWrap');
  wrap.classList.remove('in'); wrap.classList.add('out');
  $('#bubble').classList.remove('show');
  $('#nameTag').classList.remove('show');
  state.index += 1;
  state.busy = false;
  setTimeout(() => { if (state.started) nextCustomer(); }, 520);
}

function timeoutCustomer(){
  const c = state.current;
  if (!c) return;
  state.streak = 0; updateHud();
  state.busy = true; syncServe();
  sfx('leave');
  toast(state.lang === 'en' ? 'They gave up and left' : 'الزبون زهق ومشي', 'bad');
  playVoice('leave_' + c.voice);
  const av = $('#avatar'); av.classList.add('angry');
  $('#patience').classList.remove('show');
  setTimeout(() => { av.classList.remove('angry'); leaveCustomer(); }, 1000);
}

function endShift(){
  state.started = false;
  stopPatience();
  const maxMoney = CUSTOMERS.length * 18;
  const ratio = state.money / maxMoney;
  let stars = 1;
  if (ratio >= 0.92) stars = 5; else if (ratio >= 0.76) stars = 4; else if (ratio >= 0.56) stars = 3; else if (ratio >= 0.32) stars = 2;
  $('#starsResult').innerHTML = '★★★★★'.split('').map((s, i) =>
    `<span class="${i < stars ? '' : 'dim'}">★</span>`).join('');
  $('#endMoney').textContent = state.money;
  $('#endCorrect').textContent = state.correct;
  $('#endStreak').textContent = state.bestStreak;
  const titles = ['الكشك لسه محتاجك', 'مش وحش، جرّب تاني', 'وردية معقولة', 'إيدك حلوة يا معلم', 'معلم الكشك!'];
  const lines = [
    'الزبون اللي بعدك مستنيك على الناصية.',
    'الطلبات بتيجي أسرع في الوردية اللي بعدها.',
    'كده تمام — الوردية الجاية هتبقى أسهل.',
    'الناس بدأت تعرف اسمك يا معلم.',
    'الكشك كله بيتكلم عنك. وردية تانية؟'
  ];
  $('#endTitle').textContent = state.lang === 'en' ? 'Shift over' : 'خلصت الوردية';
  $('#endLine').textContent = state.lang === 'en' ? 'Eight customers, one shift. Ready for another?' : lines[stars - 1];
  $('#endHint').textContent = state.lang === 'en' ? 'The next customer is already waiting at the corner.' : 'الزبون اللي بعدك مستنيك على الناصية.';
  $('#againBtn').textContent = tr('again');
  $('#endScreen').classList.add('show');
  sfx('bell');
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
  renderChips(); renderTray(); updateHud(); syncServe();
  $('#startBtn').onclick = () => { audioCtx(); startShift(); };
  $('#againBtn').onclick = () => { startShift(); };
  $('#serveBtn').onclick = serve;
  $('#langBtn').onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; sfx('click'); applyLang(); };
  $('#soundBtn').onclick = () => {
    state.sound = !state.sound;
    $('#soundBtn').textContent = state.sound ? '🔊' : '🔇';
    $('#soundBtn').classList.toggle('off', !state.sound);
    if (!state.sound && voiceAudio) voiceAudio.pause();
  };
  document.addEventListener('keydown', (e) => {
    const keys = Object.keys(DRINKS);
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= keys.length){ state.drink = keys[n - 1]; sfx('click'); renderChips(); renderTray(); syncServe(); }
    if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); if (!$('#serveBtn').disabled) serve(); }
  });
}
window.__cafe = { state, DRINKS, SUGARS, EXTRAS, serve, startShift, endShift };
document.addEventListener('DOMContentLoaded', init);


