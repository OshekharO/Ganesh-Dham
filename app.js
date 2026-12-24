const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Web Audio context for synthesized sounds (no external audio dependency)
let audioCtx = null;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function playTone(freq, dur, type = 'sine', gain = 0.3) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}
function playChant() {
  const ctx = getCtx();
  const now = ctx.currentTime;
  // Richer Om drone: multiple harmonics with slow attack, vibrato, and long sustain
  [65.41, 130.81, 196.0, 261.63, 392.0].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    osc.type = idx === 0 ? 'sine' : 'triangle';
    osc.frequency.value = f;
    lfo.frequency.value = 3.5 + idx * 0.3;
    lfoGain.gain.value = 2.0;
    lfo.connect(lfoGain).connect(osc.frequency);
    const vol = 0.10 - idx * 0.015;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.8);
    g.gain.setValueAtTime(vol, now + 1.6);
    g.gain.exponentialRampToValueAtTime(0.001, now + 3.0);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + 3.0);
    lfo.stop(now + 3.0);
  });
  // Soft tanpura-like pluck
  setTimeout(() => playTone(523.25, 0.4, 'sine', 0.08), 100);
}
function playBell() {
  playTone(880, 1.2, 'sine', 0.4);
  setTimeout(() => playTone(1320, 0.9, 'sine', 0.2), 50);
  setTimeout(() => playTone(1760, 0.6, 'sine', 0.15), 100);
}

// Language toggle using data-en/data-hi attributes
let lang = 'en';
function applyLang() {
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = (lang === 'hi') ? el.getAttribute('data-hi') : el.getAttribute('data-en');
  });
  const t = lang === 'en' ? 'EN / हि' : 'हि / EN';
  $('#langToggle').textContent = t;
  const m = $('#langToggleMobile'); if (m) m.innerHTML = '<i class="fa-solid fa-language"></i> ' + t;
}
$('#langToggle').addEventListener('click', () => { lang = lang === 'en' ? 'hi' : 'en'; applyLang(); });
const ltm = $('#langToggleMobile');
if (ltm) ltm.addEventListener('click', () => { lang = lang === 'en' ? 'hi' : 'en'; applyLang(); });

// Ambient audio toggle (synthesized drone)
let ambientOn = false, ambientNodes = null;
function startAmbient() {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine'; osc.frequency.value = 196; g.gain.value = 0.05;
  osc.connect(g).connect(ctx.destination); osc.start();
  ambientNodes = { osc, g };
}
function stopAmbient() { if (ambientNodes) { ambientNodes.osc.stop(); ambientNodes = null; } }
$('#audioToggle').addEventListener('click', (e) => {
  ambientOn = !ambientOn;
  e.target.textContent = ambientOn ? '🔊' : '🔇';
  if (ambientOn) startAmbient(); else stopAmbient();
});

// Mobile menu
$('#hamburger').addEventListener('click', () => {
  const m = $('#mobileMenu');
  m.style.display = m.style.display === 'block' ? 'none' : 'block';
});
$$('#mobileMenu a').forEach(a => a.addEventListener('click', () => { $('#mobileMenu').style.display = 'none'; }));

// Particles
const particles = $('#particles');
for (let i = 0; i < 18; i++) {
  const p = document.createElement('div');
  p.className = 'marigold-particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.top = Math.random() * 100 + '%';
  p.style.width = (6 + Math.random() * 8) + 'px';
  p.style.height = p.style.width;
  p.style.background = i % 2 ? '#E86F1C' : '#D4AF37';
  p.style.animationDelay = (Math.random() * 6) + 's';
  particles.appendChild(p);
}

// Panchang
async function loadPanchang() {
  const d = new Date();
  $('#panchangDate').textContent = d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  try {
    const res = await fetch('https://api.vedika.io/v1/panchang?lat=19.076&lng=72.8777&date=' + d.toISOString().slice(0,10));
    if (res.ok) {
      const data = await res.json();
      $('#tithi').textContent = data.tithi || data.Tithi || 'Shukla Chaturthi';
      $('#nakshatra').textContent = data.nakshatra || data.Nakshatra || 'Rohini';
      $('#rahukaal').textContent = data.rahukaal || data.rahu_kaal || '12:00 – 13:30';
      $('#sun').textContent = (data.sunrise || '06:18') + ' / ' + (data.sunset || '18:42');
      return;
    }
  } catch (e) {}
  $('#tithi').textContent = 'Shukla Chaturthi';
  $('#nakshatra').textContent = 'Rohini';
  $('#rahukaal').textContent = '12:00 – 13:30';
  $('#sun').textContent = '06:18 / 18:42';
}
loadPanchang();

(function () {
  const now = new Date();
  const next = new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000);
  $('#nextSankashti').textContent = next.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
})();

// Mantras
let mantras = [];
fetch('data/mantras.json').then(r => r.json()).then(d => { mantras = d; showMantra(0); }).catch(() => {
  mantras = [{ sanskrit: 'ॐ गं गणपतये नमः', transliteration: 'Om Gam Ganapataye Namah', meaning: 'Salutations to the Lord of Ganas' }];
  showMantra(0);
});
let mantraIdx = 0;
function showMantra(i) {
  if (!mantras.length) return;
  const m = mantras[i % mantras.length];
  $('#mantraSanskrit').textContent = m.sanskrit;
  $('#mantraTranslit').textContent = m.transliteration;
  $('#mantraMeaning').textContent = m.meaning + (m.benefit ? ' — ' + m.benefit : '');
}
$('#nextMantra').addEventListener('click', () => { mantraIdx = (mantraIdx + 1) % mantras.length; showMantra(mantraIdx); });

let chanting = false, chantTimer = null;
function startChanting() {
  chanting = true;
  $('#playMantra').innerHTML = '<i class="fa-solid fa-pause"></i> <span data-en="Pause Chant" data-hi="जाप रोकें">Pause Chant</span>';
  playChant(); chantTimer = setInterval(playChant, 3200);
}
function stopChanting() {
  chanting = false;
  clearInterval(chantTimer);
  $('#playMantra').innerHTML = '<i class="fa-solid fa-play"></i> <span data-en="Play Chant" data-hi="जाप चलाएँ">Play Chant</span>';
}
$('#playMantra').addEventListener('click', () => { if (chanting) stopChanting(); else startChanting(); });
$('#playAarti').addEventListener('click', () => { if (!chanting) startChanting(); playChant(); });

// Jaap counter
let count = parseInt(localStorage.getItem('jaapCount') || '0', 10);
function updateJaap() {
  $('#jaapCount').textContent = count;
  $('#jaapBar').style.width = Math.min(100, (count / 108) * 100) + '%';
  localStorage.setItem('jaapCount', count);
  if (count >= 108) {
    count = 0; localStorage.setItem('jaapCount', 0);
    alert('108 Jaap complete! 🙏 Vighnaharta blesses you.');
  }
}
updateJaap();
$('#jaapBtn').addEventListener('click', () => {
  count++;
  if (navigator.vibrate) navigator.vibrate(40);
  playTone(660, 0.15, 'sine', 0.2);
  updateJaap();
});

// Temple list
fetch('data/ashtavinayak.json').then(r => r.json()).then(list => {
  const el = $('#templeList');
  list.forEach(t => {
    const div = document.createElement('div');
    div.className = 'bg-[#faf6f0] rounded p-2';
    div.innerHTML = `<b>${t.name}</b> <span class="text-[#8a6a5a]">— ${t.location}</span>`;
    el.appendChild(div);
  });
});

// 108 names
let names = [];
fetch('data/names108.json').then(r => r.json()).then(d => { names = d; renderNames(''); });
function renderNames(q) {
  const grid = $('#namesGrid');
  grid.innerHTML = '';
  const filtered = names.filter(n => n.name.toLowerCase().includes(q.toLowerCase()) || n.meaning.toLowerCase().includes(q.toLowerCase()));
  filtered.forEach(n => {
    const div = document.createElement('div');
    div.className = 'bg-[#faf6f0] rounded-lg p-2 text-sm flex gap-2';
    div.innerHTML = `<span class="font-bold text-maroon w-8">${n.no}.</span><div><span class="font-semibold">${n.name}</span><br><span class="text-xs text-[#8a6a5a]">${n.meaning}</span></div>`;
    grid.appendChild(div);
  });
}
$('#nameSearch').addEventListener('input', (e) => renderNames(e.target.value));

// Virtual puja
const offerings = $('#offerings');
function spawnEmoji(emoji) {
  const el = document.createElement('div');
  el.className = 'petal';
  el.innerHTML = emoji;
  el.style.left = (20 + Math.random() * 60) + '%';
  el.style.top = '10%';
  el.style.fontSize = (24 + Math.random() * 16) + 'px';
  offerings.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}
window.offer = function (type) {
  const map = { diya: '<i class="fa-solid fa-fire-flame-curved"></i>', flower: '<i class="fa-solid fa-spa"></i>', durva: '<i class="fa-solid fa-leaf"></i>', modak: '<i class="fa-solid fa-candy-cane"></i>' };
  for (let i = 0; i < 6; i++) setTimeout(() => spawnEmoji(map[type]), i * 120);
  playTone(523, 0.2, 'sine', 0.2);
};
window.ringBell = function () {
  const btn = $('#bellBtn');
  btn.classList.add('ring');
  setTimeout(() => btn.classList.remove('ring'), 600);
  playBell();
  spawnEmoji('<i class="fa-solid fa-bell"></i>');
};

// Stotra modal
const stotras = {
  atharva: { title: 'Ganapati Atharvashirsha', body: 'ॐ नमस्ते गणपतये ।\nत्वमेव प्रत्यक्षं तत्त्वमसि ।\nत्वमेव केवलं कर्ताऽसि ।\nत्वमेव केवलं धर्ताऽसि ।\nत्वमेव केवलं हर्ताऽसि ।\nत्वमेव सर्वं खल्विदं ब्रह्मासि ॥\n\nYou alone are the visible Brahman. You alone are the creator, sustainer and destroyer. All this is indeed You.' },
  sankata: { title: 'Sankata Nashana Stotram', body: 'प्रणम्य शिरसा देवं गौरीपुत्रं विनायकम् ।\nभक्तावासं स्मरेन्नित्यमायुःकामार्थसिद्धये ॥\n\nBow to Vinayaka, son of Gauri, who dwells in devotees, for long life, desires and success.' },
  chalisa: { title: 'Ganesh Chalisa', body: 'जय गणपति सदगुण सदन, कविवर बदन कृपाल ।\nविघ्न हरण मंगल करण, जय जय गिरिजालाल ॥\n\nGlory to Ganapati, abode of virtues, merciful poet. Remover of obstacles, giver of auspiciousness — glory to Girija\'s son.' },
  vighna: { title: 'Vighnaharta Stotram', body: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥\n\nO Lord with curved trunk and mighty body, radiant as a million suns, make all my works free of obstacles always.' }
};
$$('[data-stotra]').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = stotras[btn.getAttribute('data-stotra')];
    $('#stotraTitle').textContent = s.title;
    $('#stotraBody').textContent = s.body;
    $('#stotraModal').style.display = 'flex';
  });
});
$('#closeModal').addEventListener('click', () => { $('#stotraModal').style.display = 'none'; });

// Newsletter
$('#newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#newsletterMsg').textContent = 'Thank you! You will receive Chaturthi reminders. 🙏';
  e.target.reset();
});
