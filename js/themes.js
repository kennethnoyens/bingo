// Alle thema's: map onder themes/ -> naam in de keuzelijst. Het eerste is de standaard.
const THEMAS = {
  kerst: 'Kerstmis',
  verjaardag: 'Verjaardag',
  getallen: 'Getallen',
  dobbelsteen: 'Dobbelsteen',
  pasen: 'Pasen',
  halloween: 'Halloween'
};

function onthoudThema(id) {
  sessionStorage.setItem('bingo-thema', id);
  localStorage.setItem('bingo-thema', id);
}

// Nieuw tabblad zonder ?thema=...: dan toont het spel eerst de themakiezer.
const NIEUW_TABBLAD = (() => {
  try { return !sessionStorage.getItem('bingo-thema') && !new URLSearchParams(location.search).has('thema'); }
  catch (e) { return false; }
})();

// Kies het thema: ?thema=... in het adres, anders het thema van dit tabblad, anders het laatst gekozen, anders het eerste.
const THEMA_ID = (() => {
  let id = new URLSearchParams(location.search).get('thema');
  try {
    if (Object.hasOwn(THEMAS, id)) onthoudThema(id);
    else id = sessionStorage.getItem('bingo-thema') || localStorage.getItem('bingo-thema');
  } catch (e) {}
  return Object.hasOwn(THEMAS, id) ? id : Object.keys(THEMAS)[0];
})();

// Gewone script-tag (geen fetch), zodat het ook werkt door index.html te dubbelklikken.
document.write(`<script src="themes/${THEMA_ID}/theme.js"><\/script>`);
