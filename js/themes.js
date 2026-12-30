// Alle thema's: map onder themes/ -> naam in de keuzelijst. Het eerste is de standaard.
const THEMAS = {
  kerst: 'Kerstmis',
  verjaardag: 'Verjaardag',
  getallen: 'Getallen',
  pasen: 'Pasen',
  halloween: 'Halloween'
};

// Kies het thema: ?thema=... in het adres, anders het laatst gekozen, anders het eerste.
const THEMA_ID = (() => {
  let id = new URLSearchParams(location.search).get('thema');
  try {
    if (Object.hasOwn(THEMAS, id)) localStorage.setItem('bingo-thema', id);
    else id = localStorage.getItem('bingo-thema');
  } catch (e) {}
  return Object.hasOwn(THEMAS, id) ? id : Object.keys(THEMAS)[0];
})();

// Gewone script-tag (geen fetch), zodat het ook werkt door index.html te dubbelklikken.
document.write(`<script src="themes/${THEMA_ID}/theme.js"><\/script>`);
