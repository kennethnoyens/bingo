// Maakt nieuwe willekeurige kaarten voor een thema en schrijft ze in themes/<id>/theme.js.
// LET OP: vervangt de bestaande kaarten; al afgedrukte kaarten kloppen dan niet meer.
// Gebruik: node tools/maak-kaarten.js <thema> [aantal, standaard 30]
const fs = require('fs'), path = require('path');
const {randomInt} = require('crypto');

const [id, aantalTxt = '30'] = process.argv.slice(2);
const aantal = Number(aantalTxt);
if (!id || !Number.isInteger(aantal) || aantal < 1) {
  console.error('Gebruik: node tools/maak-kaarten.js <thema> [aantal]');
  process.exit(1);
}
const bestand = path.join(__dirname, '..', 'themes', id, 'theme.js');
const bron = fs.readFileSync(bestand, 'utf8');
const namen = new Function(bron + '; return THEMA;')().symbolen.map(s => s.name);
if (namen.length <= 16 || new Set(namen).size !== namen.length) throw new Error('Minstens 17 symbolen met unieke namen nodig');

function schud(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Elke kaart krijgt de 16 minst gebruikte symbolen, zodat alles even vaak voorkomt.
function maakReeks() {
  const keer = new Map(namen.map(n => [n, 0]));
  const reeks = [];
  for (let k = 0; k < aantal; k++) {
    const kaart = schud([...namen]).sort((a, b) => keer.get(a) - keer.get(b)).slice(0, 16);
    kaart.forEach(n => keer.set(n, keer.get(n) + 1));
    reeks.push(schud(kaart));
  }
  return {reeks: schud(reeks), keer: [...keer.values()]};
}
function maxOverlap(reeks) {
  const sets = reeks.map(k => new Set(k));
  let max = 0;
  for (let i = 0; i < reeks.length; i++) for (let j = 0; j < i; j++) max = Math.max(max, reeks[i].filter(n => sets[j].has(n)).length);
  return max;
}
// Neem uit veel pogingen de reeks waarvan de kaarten het minst op elkaar lijken.
let beste, laagste = Infinity;
for (let p = 0; p < 2000; p++) {
  const r = maakReeks(), m = maxOverlap(r.reeks);
  if (m < laagste) { beste = r; laagste = m; }
}
if (laagste === 16 && aantal > 1) throw new Error('Geen reeks gevonden met allemaal verschillende kaarten; gebruik meer symbolen of minder kaarten');

const tekst = beste.reeks.map((k, i) => [i + 1, ...k].join(';')).join('\n');
const patroon = /(kaarten: `)[^`]*(`)/;
if (!patroon.test(bron)) throw new Error('Geen kaarten: `...` gevonden in ' + bestand);
fs.writeFileSync(bestand, bron.replace(patroon, (_, a, b) => `${a}\n${tekst}\n${b}`));
console.log(`${aantal} kaarten gemaakt uit ${namen.length} symbolen. Elk symbool staat op ${Math.min(...beste.keer)} tot ${Math.max(...beste.keer)} kaarten; twee kaarten delen hoogstens ${laagste} van de 16 symbolen.`);
