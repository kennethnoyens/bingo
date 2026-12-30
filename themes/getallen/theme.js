const THEMA = {
  titel: 'Getallenbingo',
  groet: 'Veel geluk!',
  opslag: 'getallenbingo-noyens-v1',   // sleutel waaronder het lopende spel bewaard wordt; uniek per thema
  icoon: '🎱',                         // op de trekknop
  woord: ['getal', 'getallen'],        // in plaats van 'symbool' en 'symbolen'
  effect: null,
  kleuren: {
    'hoofd': '#1f5fa8', 'hoofd-donker': '#123c6e', 'hoofd-licht': '#eef5fd',
    'accent': '#c2185b', 'accent-licht': '#fdf0f5',
    'markeer': '#f6bd28',
    'achter-1': '#3d8bd4', 'achter-2': '#1f5fa8', 'achter-3': '#123c6e'
  },
  vakKleuren: ['#1f5fa8', '#c2185b', '#2a9d8f'],
  confetti: ['#d62839', '#f28c28', '#f6bd28', '#2d8a4e', '#1f5fa8', '#7b4bb3'],
  print: {rand: '●', hoeken: ['zeven', 'eenentwintig']},

  // De getallen 1 tot 36 als bingoballen; elke rij van het bord heeft een eigen kleur.
  // 6 en 9 zijn onderstreept, zodat je ze niet kan verwisselen.
  symbolen: [
    'één', 'twee', 'drie', 'vier', 'vijf', 'zes',
    'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf',
    'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien',
    'negentien', 'twintig', 'eenentwintig', 'tweeëntwintig', 'drieëntwintig', 'vierentwintig',
    'vijfentwintig', 'zesentwintig', 'zevenentwintig', 'achtentwintig', 'negenentwintig', 'dertig',
    'eenendertig', 'tweeëndertig', 'drieëndertig', 'vierendertig', 'vijfendertig', 'zesendertig'
  ].map((name, i) => {
    const kleur = ['#d62839', '#f28c28', '#f6bd28', '#2d8a4e', '#3d8bd4', '#7b4bb3'][Math.floor(i / 6)];
    const streep = i === 5 || i === 8 ? '<path d="M42,69 L58,69" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>' : '';
    return {name, svg: `<circle cx="50" cy="50" r="42" fill="${kleur}" stroke="#2b2b2b" stroke-width="2.4"/><path d="M20,36 Q26,22 39,16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="50" cy="50" r="28" fill="#fff" stroke="#2b2b2b" stroke-width="2"/><text x="50" y="63" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="37" fill="#2b2b2b">${i + 1}</text>${streep}`};
  }),

  // kaartnummer, dan 16 getallen (rij per rij)
  kaarten: `
1;één;achttien;negen;negenentwintig;eenentwintig;zeven;zesendertig;vijftien;twee;tweeëndertig;zeventien;vijf;vierendertig;zesentwintig;zes;acht
2;dertien;zes;eenendertig;achttien;twaalf;tweeëndertig;zeventien;zeven;vijftien;negenentwintig;negentien;vijfentwintig;vierendertig;vijf;eenentwintig;drie
3;zeven;negenentwintig;negen;vier;drie;zeventien;vijf;dertig;zesendertig;zes;vijftien;achtentwintig;veertien;zevenentwintig;tien;negentien
4;zesentwintig;dertien;drieëntwintig;negenentwintig;drie;drieëndertig;elf;vierentwintig;eenentwintig;twaalf;zestien;twee;vierendertig;eenendertig;vijf;tweeëntwintig
5;dertig;twee;vierentwintig;zesendertig;zestien;tweeëntwintig;tien;drieëntwintig;elf;één;zesentwintig;acht;achtentwintig;drieëndertig;drie;twaalf
6;veertien;tien;zeven;vijftien;negenentwintig;dertien;twintig;twee;elf;drieëndertig;vijf;drie;achttien;tweeëndertig;zeventien;negentien
7;twee;eenendertig;vijfendertig;dertig;elf;drie;achttien;zes;zeven;vijftien;negen;vierendertig;achtentwintig;tien;drieëndertig;eenentwintig
8;twaalf;vierentwintig;negentien;vijfentwintig;tweeëndertig;drieëntwintig;twintig;vier;zesentwintig;vijfendertig;dertien;acht;één;zes;zeven;negenentwintig
9;tweeëntwintig;veertien;eenendertig;negentien;zestien;twaalf;drieëntwintig;achtentwintig;dertig;tien;elf;vijfentwintig;vierentwintig;drieëndertig;dertien;zevenentwintig
10;twaalf;vierendertig;drie;vijfendertig;dertien;twintig;eenendertig;vier;acht;zeventien;vijftien;één;zestien;negen;zesendertig;achttien
11;zeventien;eenentwintig;vierentwintig;tien;veertien;vierendertig;zevenentwintig;dertien;tweeëntwintig;drieëntwintig;achtentwintig;drieëndertig;negenentwintig;acht;elf;vijf
12;negentien;elf;acht;drie;twintig;één;zestien;vijfentwintig;vier;dertig;achttien;drieëndertig;achtentwintig;zevenentwintig;zesentwintig;vierendertig
13;drieëntwintig;dertig;achtentwintig;drie;negen;tweeëntwintig;eenendertig;zestien;zes;dertien;vierentwintig;twee;zesentwintig;zevenentwintig;zeventien;één
14;vierendertig;zes;twintig;achttien;vijfendertig;veertien;zevenentwintig;twaalf;dertig;drieëntwintig;vier;achtentwintig;zestien;negen;tien;vierentwintig
15;tweeëntwintig;zeventien;twintig;zesendertig;vijfentwintig;zestien;veertien;tweeëndertig;achttien;acht;één;vijf;vijfendertig;vier;eenendertig;zevenentwintig
16;zeventien;zevenentwintig;zes;negentien;negen;eenentwintig;vijfentwintig;negenentwintig;eenendertig;vierendertig;tien;vijftien;achtentwintig;zesendertig;dertien;acht
17;zeven;twaalf;zesendertig;vierendertig;tien;negentien;twintig;vijftien;vijf;veertien;achttien;negenentwintig;elf;vijfentwintig;vier;vijfendertig
18;dertig;twintig;vijfendertig;vijf;drieëntwintig;veertien;drieëndertig;vier;zeven;tweeëndertig;achttien;één;elf;zesentwintig;tweeëntwintig;twee
19;veertien;vijftien;tien;dertig;dertien;vier;zesendertig;twintig;vijfentwintig;eenentwintig;negen;zeventien;zeven;zestien;twee;vierentwintig
20;zestien;zevenentwintig;twaalf;vijfendertig;vier;vierentwintig;vierendertig;zesendertig;zes;dertig;zesentwintig;eenendertig;eenentwintig;negen;tweeëntwintig;acht
21;zes;één;acht;vierentwintig;tien;vijfendertig;zesentwintig;eenentwintig;achtentwintig;twintig;veertien;drie;drieëntwintig;vijf;dertig;zeven
22;eenendertig;zestien;negentien;drie;vijfendertig;zesendertig;vijfentwintig;drieëndertig;zeven;elf;één;veertien;vierentwintig;twee;zevenentwintig;zesentwintig
23;negenentwintig;zevenentwintig;zesendertig;vijfendertig;twaalf;zestien;eenentwintig;acht;negentien;tien;drieëndertig;vijfentwintig;tweeëndertig;veertien;vierendertig;elf
24;zesendertig;vijfentwintig;twintig;twaalf;zestien;twee;achttien;tweeëndertig;dertig;negen;negentien;één;drie;zesentwintig;vijftien;eenendertig
25;vier;vijftien;zeventien;achttien;eenendertig;twee;zes;achtentwintig;dertig;tweeëntwintig;negen;eenentwintig;tweeëndertig;drieëndertig;vijf;dertien
26;zes;achtentwintig;zesentwintig;drieëntwintig;tweeëntwintig;vierendertig;één;achttien;negentien;twaalf;elf;zevenentwintig;acht;drieëndertig;vijfendertig;tweeëndertig
27;drieëntwintig;zesendertig;eenendertig;zes;vierentwintig;tweeëntwintig;negen;tien;tweeëndertig;negenentwintig;vijftien;vijfendertig;eenentwintig;zeven;veertien;twee
28;tweeëndertig;vier;zevenentwintig;eenendertig;dertig;vijf;twaalf;tien;dertien;vierentwintig;acht;zeven;drie;achtentwintig;zeventien;twintig
29;drie;twintig;elf;zevenentwintig;zeven;negentien;drieëntwintig;zesentwintig;tweeëndertig;vierentwintig;drieëndertig;tweeëntwintig;negenentwintig;vijfentwintig;vier;twee
30;acht;vijfentwintig;negenentwintig;vijf;dertien;één;drieëntwintig;tweeëndertig;tweeëntwintig;zeventien;eenentwintig;vijftien;vier;achtentwintig;twintig;negen
`
};
