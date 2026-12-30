// Maakt nieuwe willekeurige kaarten voor een thema en schrijft ze in themes/<id>/theme.js.
// LET OP: vervangt de bestaande kaarten; al afgedrukte kaarten kloppen dan niet meer.
// Met --aanvullen blijven de bestaande kaarten ongewijzigd en komen er enkel nieuwe bij, tot het gevraagde aantal.
// Gebruik: node tools/maak-kaarten.js <thema> [aantal, standaard 200] [--aanvullen]
const fs = require('fs'), path = require('path');
const {randomInt} = require('crypto');

const aanvullen = process.argv.includes('--aanvullen');
const [id, aantalTxt = '200'] = process.argv.slice(2).filter(a => a !== '--aanvullen');
const aantal = Number(aantalTxt);
if (!id || !Number.isInteger(aantal) || aantal < 1) {
  console.error('Gebruik: node tools/maak-kaarten.js <thema> [aantal] [--aanvullen]');
  process.exit(1);
}
const bestand = path.join(__dirname, '..', 'themes', id, 'theme.js');
const bron = fs.readFileSync(bestand, 'utf8');
const thema = new Function(bron + '; return THEMA;')();
const namen = thema.symbolen.map(s => s.name);
if (namen.length <= 16 || new Set(namen).size !== namen.length) throw new Error('Minstens 17 symbolen met unieke namen nodig');

function schud(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const bestaand = aanvullen ? thema.kaarten.trim().split(/\r?\n/).map(l => l.split(';').map(x => x.trim())) : [];
bestaand.forEach(([nr, ...kaart], i) => {
  if (Number(nr) !== i + 1 || kaart.length !== 16 || kaart.some(n => !namen.includes(n))) throw new Error('Ongeldige bestaande kaart: ' + nr);
});
if (aanvullen && bestaand.length >= aantal) throw new Error(`Er zijn al ${bestaand.length} kaarten`);

const keer = new Map(namen.map(n => [n, 0]));
const kaarten = [], sets = [];
let hoogste = 0;
const overlap = kaart => sets.reduce((max, s) => Math.max(max, kaart.filter(n => s.has(n)).length), 0);
function voegToe(kaart) {
  hoogste = Math.max(hoogste, overlap(kaart));
  kaart.forEach(n => keer.set(n, keer.get(n) + 1));
  kaarten.push(kaart); sets.push(new Set(kaart));
}
bestaand.forEach(([, ...kaart]) => voegToe(kaart));
// Neem voor elke nieuwe kaart uit veel pogingen degene die het minst op de andere kaarten lijkt.
// Elke poging neemt de 16 minst gebruikte symbolen (met wat speling), zodat alles ongeveer even vaak voorkomt.
while (kaarten.length < aantal) {
  let beste, laagste = Infinity;
  for (let p = 0; p < 500; p++) {
    const gewicht = new Map(namen.map(n => [n, keer.get(n) + randomInt(4)]));
    const kaart = schud([...namen]).sort((a, b) => gewicht.get(a) - gewicht.get(b)).slice(0, 16);
    const m = overlap(kaart);
    if (m < laagste) { beste = kaart; laagste = m; }
  }
  if (laagste === 16) throw new Error('Geen reeks gevonden met allemaal verschillende kaarten; gebruik meer symbolen of minder kaarten');
  voegToe(schud(beste));
}

const tekst = kaarten.map((k, i) => [i + 1, ...k].join(';')).join('\n');
const patroon = /(kaarten: `)[^`]*(`)/;
if (!patroon.test(bron)) throw new Error('Geen kaarten: `...` gevonden in ' + bestand);
const einde = bron.includes('\r\n') ? '\r\n' : '\n';
fs.writeFileSync(bestand, bron.replace(patroon, (_, a, b) => `${a}\n${tekst}\n${b}`).replace(/\r?\n/g, einde));
console.log(`${id}: ${kaarten.length} kaarten (${kaarten.length - bestaand.length} nieuw) uit ${namen.length} symbolen. Elk symbool staat op ${Math.min(...keer.values())} tot ${Math.max(...keer.values())} kaarten; twee kaarten delen hoogstens ${hoogste} van de 16 symbolen.`);
