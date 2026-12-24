// Ganpat site interactions
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Language toggle
let lang = 'en';
$('#langToggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'hi' : 'en';
  document.body.classList.toggle('lang-hi', lang === 'hi');
  document.body.classList.toggle('lang-en', lang === 'en');
});

// Ambient audio toggle
let audioOn = false;
const ambient = new Audio();
$('#audioToggle').addEventListener('click', (e) => {
  audioOn = !audioOn;
  e.target.textContent = audioOn ? '🔊' : '🔇';
});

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
    // Vedika sandbox (no key) — may fail due to CORS; fallback below
    const res = await fetch('https://api.vedika.io/v1/panchang?lat=19.076&lng=72.8777&date=' + d.toISOString().slice(0,10), { mode: 'cors' });
    if (res.ok) {
      const data = await res.json();
      $('#tithi').textContent = data.tithi || data.Tithi || '—';
      $('#nakshatra').textContent = data.nakshatra || data.Nakshatra || '—';
      $('#rahukaal').textContent = data.rahukaal || data.rahu_kaal || '—';
      $('#sun').textContent = (data.sunrise || '—') + ' / ' + (data.sunset || '—');
      return;
    }
  } catch (e) {}
  // Fallback: simple local placeholders
  $('#tithi').textContent = 'Shukla Chaturthi';
  $('#nakshatra').textContent = 'Rohini';
  $('#rahukaal').textContent = '12:00 – 13:30';
  $('#sun').textContent = '06:18 / 18:42';
}
loadPanchang();

// Next Sankashti (approx: 4th day after full moon). Show a sample date.
(function () {
  const now = new Date();
  // Approx next sankashti a few days ahead for demo
  const next = new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000);
  $('#nextSankashti').textContent = next.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
})();

// Mantras rotation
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

$('#playMantra').addEventListener('click', () => {
  const a = $('#mantraAudio');
  if (a.paused) { a.play().catch(() => {}); $('#playMantra').textContent = '⏸ Pause'; }
  else { a.pause(); $('#playMantra').textContent = '▶ Play'; }
});

// 108x Jaap counter
let count = parseInt(localStorage.getItem('jaapCount') || '0', 10);
function updateJaap() {
  $('#jaapCount').textContent = count;
  $('#jaapBar').style.width = Math.min(100, (count / 108) * 100) + '%';
  localStorage.setItem('jaapCount', count);
  if (count >= 108) {
    count = 0;
    localStorage.setItem('jaapCount', 0);
    alert('108 Jaap complete! 🙏 Vighnaharta blesses you.');
  }
}
updateJaap();
$('#jaapBtn').addEventListener('click', () => {
  count++;
  if (navigator.vibrate) navigator.vibrate(40);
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

// Virtual puja offerings
const offerings = $('#offerings');
function spawnEmoji(emoji) {
  const el = document.createElement('div');
  el.className = 'petal';
  el.textContent = emoji;
  el.style.left = (20 + Math.random() * 60) + '%';
  el.style.top = '10%';
  el.style.fontSize = (24 + Math.random() * 16) + 'px';
  offerings.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}
function offer(type) {
  const map = { diya: '🪔', flower: '🌺', durva: '🌿', modak: '🍬' };
  for (let i = 0; i < 6; i++) setTimeout(() => spawnEmoji(map[type]), i * 120);
}
function ringBell() {
  const btn = $('#bellBtn');
  btn.classList.add('ring');
  setTimeout(() => btn.classList.remove('ring'), 600);
  const a = $('#bellAudio');
  a.currentTime = 0;
  a.play().catch(() => {});
  spawnEmoji('🔔');
}

// Newsletter
$('#newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#newsletterMsg').textContent = 'Thank you! You will receive Chaturthi reminders. 🙏';
  e.target.reset();
});
