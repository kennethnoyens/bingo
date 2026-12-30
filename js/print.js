// Twee kaarten per liggend A4-blad.
// Lange titels kleiner, zodat ze tussen de twee hoektekeningen passen.
const titelMaat = THEMA.titel.length > 10 ? 118 / THEMA.titel.length : 12.5;
const hoek = naam => kaartSvgVan(NAMEN.indexOf(naam));

function rand() {
  let h = '';
  const zet = (x, y) => h += `<i class="rand" style="left:${x};top:${y};font-style:normal">${THEMA.print.rand}\uFE0E</i>`;
  for (let i = 0; i < 11; i++) { const p = 5 + i * 9 + '%'; zet(p, '3mm'); zet(p, 'calc(100% - 3mm)'); }
  for (let i = 1; i < 16; i++) { const p = 2 + i * 6 + '%'; zet('3mm', p); zet('calc(100% - 3mm)', p); }
  return h;
}

function kaartHtml([nr, vakken]) {
  const cellen = vakken.map((naam, k) => {
    const kleur = KLEUREN[(Math.floor(k / 4) + k % 4) % 3];
    const maat = naam.length > 15 ? 'xl' : naam.length > 12 ? 'lang' : '';
    const i = NAMEN.indexOf(naam);
    // Bij een eigen kaarttekening zou de naam het antwoord verklappen.
    const tekst = SYMBOLS[i].kaartSvg ? '' : `<span class="${maat}">${naam}</span>`;
    return `<div class="vak" style="border-color:${kleur}">${kaartSvgVan(i)}${tekst}</div>`;
  }).join('');
  const [links, rechts] = THEMA.print.hoeken;
  return `<div class="helft"><div class="kaart">${rand()}<div class="binnen">
    <div class="titel">${hoek(links)}<h1 style="font-size:${titelMaat}mm">${THEMA.titel.toUpperCase()}</h1>${hoek(rechts)}</div>
    <div class="nr">Kaart nr. ${nr}</div>
    <div class="vakken">${cellen}</div>
    <div class="groet">${THEMA.groet}</div>
  </div></div></div>`;
}

// ?kaarten=3,7,12 toont enkel die kaartnummers; zonder (geldige) nummers komen alle kaarten.
const gevraagd = (new URLSearchParams(location.search).get('kaarten') || '').split(',');
const alleKaarten = Object.entries(KAARTEN);
const gekozen = alleKaarten.filter(([nr]) => gevraagd.includes(nr));
const kaarten = gekozen.length ? gekozen : alleKaarten;
let bladen = '';
for (let i = 0; i < kaarten.length; i += 2) bladen += `<section class="blad">${kaarten.slice(i, i + 2).map(kaartHtml).join('')}</section>`;
document.getElementById('bladen').innerHTML = bladen;
