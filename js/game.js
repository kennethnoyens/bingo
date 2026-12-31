const WINVORMEN = [
  {id: 'hor', naam: 'Horizontaal', uitleg: 'een volledige rij'},
  {id: 'ver', naam: 'Verticaal', uitleg: 'een volledige kolom'},
  {id: 'dia', naam: 'Diagonaal', uitleg: 'een volledige diagonaal'},
  {id: 'vol', naam: 'Volle kaart', uitleg: 'alle 16 vakjes'}
];

// ---- staat (bewaard in browser, zodat herladen het spel niet wist) ----
const SLEUTEL = THEMA.opslag;
function nieuweStaat() {
  return {getrokken: [], actief: {hor: true, ver: true, dia: true, vol: true}, eenmaal: true, winnaars: []};
}
function leesStaat(sleutel) {
  try { return JSON.parse(localStorage.getItem(sleutel)) || nieuweStaat(); } catch (e) { return nieuweStaat(); }
}
function schrijfStaat(sleutel, s) { try { localStorage.setItem(sleutel, JSON.stringify(s)); } catch (e) {} }
// Nieuw spel, maar met dezelfde instellingen.
function gewist(s) { return Object.assign(nieuweStaat(), {actief: s.actief, eenmaal: s.eenmaal}); }
const isBegonnen = s => s.getrokken.length > 0 || s.winnaars.length > 0;
let state = leesStaat(SLEUTEL);
function bewaar() { schrijfStaat(SLEUTEL, state); }

// ---- weergave ----
const [WOORD, WOORDEN] = THEMA.woord || ['symbool', 'symbolen'];
function render() {
  const n = state.getrokken.length;
  document.getElementById('teller').textContent = `Getrokken: ${n} van ${SYMBOLS.length}`;
  const kader = document.getElementById('kader'), naam = document.getElementById('naam');
  if (n) { kader.innerHTML = svgVan(state.getrokken[n - 1]); naam.textContent = NAMEN[state.getrokken[n - 1]]; }
  else { kader.innerHTML = `<div class="leeg">Druk op <b>Trek ${WOORD}</b><br>om te beginnen</div>`; naam.textContent = ''; }
  document.getElementById('trekBtn').disabled = n >= SYMBOLS.length;
  document.getElementById('trekBtn').textContent = n >= SYMBOLS.length ? `Alle ${WOORDEN} getrokken` : `${THEMA.icoon} Trek ${WOORD}`;
  document.getElementById('undoBtn').disabled = n === 0;
  // bord
  let h = '';
  SYMBOLS.forEach((s, i) => {
    const pos = state.getrokken.indexOf(i);
    const cls = pos < 0 ? '' : (pos === n - 1 ? 'ja laatst' : 'ja');
    h += `<div class="vak ${cls}">${pos >= 0 ? `<div class="nr">${pos + 1}</div>` : ''}${svgVan(i)}<span style="--letters:${s.name.length}">${s.name}</span></div>`;
  });
  document.getElementById('raster').innerHTML = h;
  // winvormen overzicht
  let w = '';
  for (const v of WINVORMEN) {
    const wn = state.winnaars.filter(x => x.vorm === v.id);
    const cls = !state.actief[v.id] ? 'uit' : (wn.length ? 'gewonnen' : '');
    const txt = !state.actief[v.id] ? 'speelt niet mee' :
      (wn.length ? '🏆 ' + wn.map(x => 'kaart ' + x.kaart).join(', ') : 'nog niet gewonnen');
    w += `<div class="wv ${cls}"><b>${v.naam}</b>${txt}</div>`;
  }
  document.getElementById('winnaars').innerHTML = w;
  // instellingen
  document.getElementById('eenmaal').checked = state.eenmaal;
  document.getElementById('wvKeuze').innerHTML = WINVORMEN.map(v =>
    `<label><input type="checkbox" ${state.actief[v.id] ? 'checked' : ''} onchange="state.actief['${v.id}']=this.checked;bewaar();render()"> ${v.naam} <span class="toon" style="margin:0">(${v.uitleg})</span></label>`).join('');
}

// ---- trekken ----
let bezig = false;
function trek() {
  if (bezig) return;
  const over = SYMBOLS.map((_, i) => i).filter(i => !state.getrokken.includes(i));
  if (!over.length) return;
  const buf = new Uint32Array(1); crypto.getRandomValues(buf);
  const keuze = over[buf[0] % over.length];
  bezig = true;
  const kader = document.getElementById('kader'), naam = document.getElementById('naam');
  let t = 0;
  const iv = setInterval(() => {
    const r = over[Math.floor(Math.random() * over.length)];
    kader.innerHTML = svgVan(r); naam.textContent = '…';
    if (++t > 14) {
      clearInterval(iv);
      state.getrokken.push(keuze); bewaar(); render();
      kader.classList.remove('pop'); void kader.offsetWidth; kader.classList.add('pop');
      bezig = false;
    }
  }, 70);
}
function ongedaan() {
  if (bezig || !state.getrokken.length) return;
  const laatste = NAMEN[state.getrokken[state.getrokken.length - 1]];
  if (!confirm(`Laatste trekking (${laatste}) ongedaan maken?`)) return;
  state.getrokken.pop();
  // Een winvorm die door deze stap niet meer volledig is, is ook niet meer gewonnen.
  const vervallen = state.winnaars.filter(w => !lijnenVan(KAARTEN[w.kaart]).res[w.vorm].length);
  state.winnaars = state.winnaars.filter(w => !vervallen.includes(w));
  bewaar(); render();
  if (vervallen.length) toast(`Niet meer gewonnen: ${vervallen.map(w => `${WINVORMEN.find(v => v.id === w.vorm).naam} (kaart ${w.kaart})`).join(', ')}`);
}
function nieuwSpel() {
  if (bezig) return;
  if (!confirm(`Nieuw spel starten? Alle getrokken ${WOORDEN} en winnaars worden gewist.`)) return;
  state = gewist(state); bewaar(); render();
}

// ---- controle ----
function lijnenVan(kaart) {
  const g = new Set(state.getrokken.map(i => NAMEN[i]));
  const ok = idx => idx.every(k => g.has(kaart[k]));
  const res = {hor: [], ver: [], dia: [], vol: []};
  for (let r = 0; r < 4; r++) { const idx = [0, 1, 2, 3].map(c => r * 4 + c); if (ok(idx)) res.hor.push({label: 'rij ' + (r + 1), idx}); }
  for (let c = 0; c < 4; c++) { const idx = [0, 1, 2, 3].map(r => r * 4 + c); if (ok(idx)) res.ver.push({label: 'kolom ' + (c + 1), idx}); }
  const d1 = [0, 5, 10, 15], d2 = [3, 6, 9, 12];
  if (ok(d1)) res.dia.push({label: 'diagonaal ↘', idx: d1});
  if (ok(d2)) res.dia.push({label: 'diagonaal ↙', idx: d2});
  const alle = [...Array(16).keys()];
  if (ok(alle)) res.vol.push({label: 'alle vakjes', idx: alle});
  return {res, g};
}
function controleer() {
  const nr = parseInt(document.getElementById('kaartnr').value, 10);
  const kaart = KAARTEN[nr];
  const doos = document.getElementById('checkInhoud');
  if (!kaart) { toast(`Kaart ${isNaN(nr) ? '' : nr} bestaat niet (1 t/m ${AANTAL}).`); return; }
  const {res, g} = lijnenVan(kaart);
  const lijnIdx = new Set();
  let rijen = '', kanWinnen = false;
  for (const v of WINVORMEN) {
    const gevonden = res[v.id];
    if (state.actief[v.id]) gevonden.forEach(l => l.idx.forEach(i => lijnIdx.add(i)));
    let rechts;
    const al = state.winnaars.filter(x => x.vorm === v.id);
    const zelf = al.find(x => x.kaart === nr);
    if (!state.actief[v.id]) rechts = '<span class="nok">speelt niet mee</span>';
    else if (!gevonden.length) rechts = '<span class="nok">✗ nee</span>';
    else {
      let knop;
      if (zelf) knop = '<span class="ok">🏆 al toegekend</span>';
      else if (state.eenmaal && al.length) knop = `<span class="nok">al gewonnen door kaart ${al.map(x => x.kaart).join(', ')}</span>`;
      else { knop = `<button class="klein groen" onclick="ken('${v.id}',${nr})">🏆 Toekennen</button>`; kanWinnen = true; }
      rechts = `<span class="ok">✓ ${gevonden.map(l => l.label).join(', ')}</span> ${knop}`;
    }
    rijen += `<div class="r"><span>${v.naam}</span><span>${rechts}</span></div>`;
  }
  const isBingo = WINVORMEN.some(v => state.actief[v.id] && res[v.id].length);
  let mini = '';
  kaart.forEach((naam, k) => {
    const i = NAMEN.indexOf(naam), r = Math.floor(k / 4), c = k % 4;
    mini += `<div class="mc ${g.has(naam) ? 'ja' : 'nee'} ${lijnIdx.has(k) ? 'lijn' : ''}" style="border-color:${KLEUREN[(r + c) % 3]}">${i >= 0 ? kaartSvgVan(i) : '?'}<span>${naam}</span></div>`;
  });
  const verdict = isBingo
    ? (kanWinnen ? '<div class="verdict win">🎉 BINGO! Klopt!</div>' : '<div class="verdict win">✓ Bingo klopt, maar deze winvorm is al gewonnen</div>')
    : '<div class="verdict geen">✗ Nog geen bingo</div>';
  doos.innerHTML = `<h3>Kaart nr. ${nr}</h3><div class="check"><div class="mini">${mini}</div>
    <div class="uitslag">${verdict}${rijen}<div class="toon" style="margin-top:1.5vh">Rood omcirkeld = getrokken. Geel = vakjes van een volledige lijn.</div>
    <button class="klein" onclick="sluit('check')">Sluiten</button></div></div>`;
  openModal('check');
  if (isBingo && kanWinnen) confetti();
}
function ken(vorm, nr) {
  if (state.eenmaal && state.winnaars.some(x => x.vorm === vorm)) return;
  state.winnaars.push({vorm, kaart: nr, trekking: state.getrokken.length});
  bewaar(); render(); controleer(); confetti();
  const v = WINVORMEN.find(x => x.id === vorm).naam;
  toast(`🏆 ${v} gewonnen door kaart ${nr}!`);
  if (state.eenmaal && WINVORMEN.filter(x => state.actief[x.id]).every(x => state.winnaars.some(w => w.vorm === x.id)))
    setTimeout(() => toast('Alle winvormen zijn gewonnen! Je kan gerust verder spelen.'), 2600);
}

// ---- afdrukken ----
function kiesAfdruk() {
  const veld = document.getElementById('afdrukAantal');
  veld.max = AANTAL;
  if (!veld.value) veld.value = Math.min(30, AANTAL);
  document.getElementById('afdrukUitleg').textContent = `Willekeurig gekozen uit de ${AANTAL} kaarten van dit thema. Er passen twee kaarten op een blad.`;
  openModal('afdruk');
  veld.select();
}
// Kiest enkel uit de bestaande kaarten, zodat elk afgedrukt nummer gecontroleerd kan worden.
// De nummers staan in het adres: herladen van de afdrukpagina geeft dezelfde kaarten.
function drukAf() {
  const over = Object.keys(KAARTEN), gekozen = [];
  const aantal = Math.min(parseInt(document.getElementById('afdrukAantal').value, 10), over.length);
  while (gekozen.length < aantal) gekozen.push(...over.splice(Math.floor(Math.random() * over.length), 1));
  gekozen.sort((a, b) => a - b);
  window.open(`print.html?thema=${THEMA_ID}&kaarten=${gekozen.join(',')}`);
  sluit('afdruk');
}

// ---- hulpjes ----
function openModal(id) { document.getElementById('m-' + id).classList.add('open'); }
// Laat ook het invulveld los, anders werken de sneltoetsen (spatie = trekken) niet meer.
function sluit(id) { document.getElementById('m-' + id).classList.remove('open'); document.activeElement?.blur(); }
function fullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  else document.exitFullscreen();
}
let toastT;
function toast(t) { const e = document.getElementById('toast'); e.textContent = t; e.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => e.style.display = 'none', 2500); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { sluit('check'); sluit('instel'); sluit('thema'); sluit('afdruk'); return; }
  if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (document.querySelector('.modal.open')) return;
  if (e.code === 'Space') { e.preventDefault(); trek(); }
  else if (e.key === 'f' || e.key === 'F') fullscreen();
  else if (e.key === 'c' || e.key === 'C') { e.preventDefault(); document.getElementById('kaartnr').select(); }
});

// ---- achtergrondeffect ----
const sc = document.getElementById('snow'), sx = sc.getContext('2d');
let vlokken = [];
function maatSneeuw() { sc.width = innerWidth; sc.height = innerHeight; vlokken = Array.from({length: 90}, () => ({x: Math.random() * sc.width, y: Math.random() * sc.height, r: 1 + Math.random() * 3, v: .3 + Math.random() * .9, d: Math.random() * 6})); }
function sneeuw() {
  sx.clearRect(0, 0, sc.width, sc.height); sx.fillStyle = 'rgba(255,255,255,.8)';
  for (const f of vlokken) { f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .4; if (f.y > sc.height) { f.y = -5; f.x = Math.random() * sc.width; } sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 7); sx.fill(); }
  requestAnimationFrame(sneeuw);
}
// Drijvende tekens, bv. {tekens: ['🎈'], omhoog: true}
let zwevers = [];
function maatZwevers() { sc.width = innerWidth; sc.height = innerHeight; zwevers = Array.from({length: 28}, (_, i) => ({x: Math.random() * sc.width, y: Math.random() * sc.height, r: 18 + Math.random() * 20, v: .3 + Math.random() * .7, d: Math.random() * 6, t: THEMA.effect.tekens[i % THEMA.effect.tekens.length]})); }
function zweef() {
  sx.clearRect(0, 0, sc.width, sc.height); sx.fillStyle = '#fff'; sx.textAlign = 'center';
  for (const f of zwevers) {
    f.y += THEMA.effect.omhoog ? -f.v : f.v; f.d += .01; f.x += Math.sin(f.d) * .4;
    if (f.y > sc.height + 45) { f.y = -5; f.x = Math.random() * sc.width; }
    if (f.y < -5) { f.y = sc.height + 45; f.x = Math.random() * sc.width; }
    sx.font = f.r + 'px sans-serif'; sx.fillText(f.t, f.x, f.y);
  }
  requestAnimationFrame(zweef);
}
if (THEMA.effect?.tekens) { addEventListener('resize', maatZwevers); maatZwevers(); zweef(); }
if (THEMA.effect === 'sneeuw') { addEventListener('resize', maatSneeuw); maatSneeuw(); sneeuw(); }

// ---- confetti ----
function confetti() {
  const c = document.getElementById('confetti'), x = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const kl = THEMA.confetti;
  const p = Array.from({length: 160}, () => ({x: c.width / 2, y: c.height / 3, vx: (Math.random() - .5) * 18, vy: -Math.random() * 16 - 4, s: 6 + Math.random() * 8, k: kl[Math.floor(Math.random() * kl.length)], a: Math.random() * 6}));
  let t = 0;
  (function f() {
    x.clearRect(0, 0, c.width, c.height);
    for (const q of p) { q.vy += .45; q.x += q.vx; q.y += q.vy; q.a += .2; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.k; x.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2); x.restore(); }
    if (++t < 140) requestAnimationFrame(f); else x.clearRect(0, 0, c.width, c.height);
  })();
}

// ---- themakeuze (alleen zichtbaar als er meer dan één thema is) ----
document.getElementById('kop').textContent = THEMA.titel.toUpperCase();
document.getElementById('bordKop').textContent = `Getrokken ${WOORDEN}`;
document.getElementById('themaBtn').hidden = Object.keys(THEMAS).length < 2;

function toonVoorbeeld(knop, id, thema) {
  knop.onclick = () => zetThema(id, thema);
  const k = thema.kleuren;
  knop.style.backgroundImage = `linear-gradient(${k['achter-1']}, ${k['achter-2']})`;
  knop.querySelector('.voorbeeld').innerHTML = thema.symbolen.map(s => `<svg viewBox="0 0 100 100">${s.kaartSvg || s.svg}</svg>`).join('');
}
// De andere thema's worden pas geladen als de kiezer voor het eerst opengaat.
function kiesThema() {
  const lijst = document.getElementById('themas');
  if (!lijst.children.length) {
    const huidig = THEMA;
    for (const [id, naam] of Object.entries(THEMAS)) {
      const knop = document.createElement('button');
      knop.className = 'thema' + (id === THEMA_ID ? ' actief' : '');
      knop.innerHTML = `<b>${naam}</b><div class="voorbeeld"></div>`;
      lijst.append(knop);
      if (id === THEMA_ID) { toonVoorbeeld(knop, id, huidig); continue; }
      const script = document.createElement('script');
      script.src = `themes/${id}/theme.js`;
      // Elk themabestand overschrijft THEMA: zet meteen het thema van dit spel terug.
      script.onload = () => { const geladen = THEMA; THEMA = huidig; toonVoorbeeld(knop, id, geladen); };
      document.head.append(script);
    }
  }
  openModal('thema');
  lijst.querySelector('.actief').focus();
}
// Een ander thema begint altijd met een nieuw spel; ook een oud spel van dat thema wordt gewist.
function zetThema(id, thema) {
  if (id === THEMA_ID) { sluit('thema'); return; }
  if (bezig) return;
  const ander = leesStaat(thema.opslag);
  const lopend = [[THEMA_ID, state], [id, ander]].filter(([, s]) => isBegonnen(s)).map(([t]) => THEMAS[t]);
  if (lopend.length && !confirm(`Let op: er is nog een spel bezig (${lopend.join(' en ')}).\n\nAls je naar ${THEMAS[id]} overschakelt, begint een nieuw spel. Alle getrokken symbolen en winnaars worden gewist.`)) return;
  state = gewist(state); bewaar();
  schrijfStaat(thema.opslag, gewist(ander));
  try { onthoudThema(id); location.href = location.pathname; }
  catch (e) { location.search = '?thema=' + id; }
}

render();
if (NIEUW_TABBLAD && Object.keys(THEMAS).length > 1) {
  onthoudThema(THEMA_ID);  // één keer per tabblad, niet bij elke herlading
  kiesThema();
}
