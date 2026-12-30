// Gedeeld door het spel (index.html) en de afdrukpagina (print.html).
const SYMBOLS = THEMA.symbolen;
const NAMEN = SYMBOLS.map(s => s.name);
const KLEUREN = THEMA.vakKleuren;

document.title = THEMA.titel;
for (const [naam, kleur] of Object.entries(THEMA.kleuren)) document.documentElement.style.setProperty('--' + naam, kleur);

function svgVan(i) { return `<svg viewBox="0 0 100 100">${SYMBOLS[i].svg}</svg>`; }
// Op de kaarten kan een thema een andere tekening tonen dan in het spel, bv. stippen in plaats van een getal.
function kaartSvgVan(i) { return `<svg viewBox="0 0 100 100">${SYMBOLS[i].kaartSvg || SYMBOLS[i].svg}</svg>`; }

function leesKaarten(txt) {
  const kaarten = {};
  for (const l of txt.trim().split(/\r?\n/)) {
    const v = l.split(';').map(x => x.trim());
    const vakken = v.slice(1);
    if (vakken.length !== 16 || vakken.some(n => !NAMEN.includes(n))) console.error('Ongeldige kaart in thema:', l);
    kaarten[parseInt(v[0], 10)] = vakken;
  }
  return kaarten;
}
const KAARTEN = leesKaarten(THEMA.kaarten);
const AANTAL = Object.keys(KAARTEN).length;
