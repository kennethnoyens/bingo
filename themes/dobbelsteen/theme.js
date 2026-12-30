var THEMA = {
  titel: 'Dobbelbingo',
  groet: 'Veel geluk!',
  opslag: 'dobbelbingo-noyens-v1',     // sleutel waaronder het lopende spel bewaard wordt; uniek per thema
  icoon: '🎲',                         // op de trekknop
  woord: ['getal', 'getallen'],        // in plaats van 'symbool' en 'symbolen'
  effect: null,
  kleuren: {
    'hoofd': '#0f766e', 'hoofd-donker': '#0a4f4a', 'hoofd-licht': '#ecfaf8',
    'accent': '#c2410c', 'accent-licht': '#fff4ec',
    'markeer': '#f6bd28',
    'achter-1': '#2bb3a3', 'achter-2': '#0f766e', 'achter-3': '#0a4f4a'
  },
  vakKleuren: ['#0f766e', '#c2410c', '#e0a010'],
  confetti: ['#d62839', '#f28c28', '#f6bd28', '#2d8a4e', '#1f5fa8', '#7b4bb3'],
  print: {rand: '●', hoeken: ['vijf', 'zes']},

  // Het spel toont het getal (svg), de kaart enkel de stippen (kaartSvg): de kinderen zoeken zelf wat erbij hoort.
  // Tot 6 is dat één dobbelsteen; daarna komen er zessen bij, bv. 15 = 6 + 6 + 3.
  symbolen: [
    'één', 'twee', 'drie', 'vier', 'vijf', 'zes',
    'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf',
    'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien',
    'negentien', 'twintig', 'eenentwintig', 'tweeëntwintig', 'drieëntwintig', 'vierentwintig'
  ].map((name, i) => {
    const getal = i + 1;
    // Plaats van de stippen, gemeten vanuit het midden van de steen
    const ogen = {
      1: [[0, 0]],
      2: [[1, -1], [-1, 1]],
      3: [[1, -1], [0, 0], [-1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
    };
    const steen = (x, y, maat, n) => `<rect x="${x - maat / 2}" y="${y - maat / 2}" width="${maat}" height="${maat}" rx="${maat * .2}" fill="#fff" stroke="#2b2b2b" stroke-width="2.4"/>`
      + ogen[n].map(([dx, dy]) => `<circle cx="${x + dx * maat * .26}" cy="${y + dy * maat * .26}" r="${maat * .095}" fill="#2b2b2b"/>`).join('');
    const plaatsen = [
      [[50, 50]],
      [[26, 50], [74, 50]],
      [[26, 26], [74, 26], [50, 74]],
      [[26, 26], [74, 26], [26, 74], [74, 74]]
    ][Math.ceil(getal / 6) - 1];
    return {
      name,
      svg: `<text x="50" y="76" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="74" fill="#0f766e">${getal}</text>`,
      kaartSvg: plaatsen.map(([x, y], k) => steen(x, y, plaatsen.length === 1 ? 70 : 44, Math.min(6, getal - 6 * k))).join('')
    };
  }),

  // kaartnummer, dan 16 getallen (rij per rij)
  kaarten: `
1;één;drie;twee;twintig;elf;negen;vier;zeventien;acht;tien;dertien;twaalf;drieëntwintig;achttien;vierentwintig;tweeëntwintig
2;veertien;zeventien;twee;negentien;eenentwintig;twintig;vier;zes;vierentwintig;acht;vijftien;tien;achttien;twaalf;drieëntwintig;tweeëntwintig
3;zestien;elf;veertien;twee;vier;één;acht;zes;drie;negen;dertien;vierentwintig;drieëntwintig;vijftien;tweeëntwintig;eenentwintig
4;vierentwintig;negen;drieëntwintig;twaalf;twee;vijftien;twintig;zes;vier;achttien;drie;zestien;één;tien;eenentwintig;zeven
5;tweeëntwintig;elf;twee;één;acht;twintig;negentien;zes;vijftien;zestien;eenentwintig;zeven;veertien;vijf;zeventien;vierentwintig
6;zeven;vijftien;vijf;acht;drieëntwintig;negentien;vier;elf;één;achttien;dertien;negen;eenentwintig;drie;tweeëntwintig;zestien
7;achttien;vijf;negentien;vierentwintig;dertien;zestien;drie;twintig;tweeëntwintig;tien;zes;eenentwintig;zeven;negen;twaalf;vijftien
8;drie;zeven;eenentwintig;negen;acht;twaalf;vijftien;achttien;zestien;tien;twintig;zeventien;drieëntwintig;veertien;tweeëntwintig;vier
9;twaalf;drie;acht;zes;twintig;zeventien;zestien;veertien;negentien;één;vierentwintig;tien;drieëntwintig;vier;achttien;twee
10;vierentwintig;negen;vier;zestien;vijftien;één;zeventien;tien;achttien;elf;twaalf;drie;vijf;twee;zeven;veertien
11;tweeëntwintig;zeventien;negentien;zeven;één;veertien;acht;achttien;tien;eenentwintig;drieëntwintig;vierentwintig;zestien;twee;twintig;drie
12;één;zeventien;drieëntwintig;drie;dertien;vierentwintig;tien;zestien;twaalf;twintig;veertien;acht;eenentwintig;zes;vijf;negen
13;twintig;dertien;drieëntwintig;drie;één;twee;achttien;elf;vijftien;veertien;eenentwintig;vierentwintig;tweeëntwintig;zeven;negen;vijf
14;zeventien;twee;dertien;twintig;vijf;negen;drie;elf;veertien;zeven;zestien;tien;zes;twaalf;vierentwintig;één
15;zes;achttien;dertien;elf;negen;eenentwintig;acht;tien;twaalf;twintig;veertien;drieëntwintig;tweeëntwintig;vier;vijftien;vijf
16;zestien;dertien;veertien;eenentwintig;vijf;zes;tien;achttien;drie;vijftien;zeven;twaalf;negen;vier;negentien;drieëntwintig
17;twaalf;drieëntwintig;één;elf;veertien;dertien;negen;acht;tweeëntwintig;tien;vijf;twee;zeventien;drie;negentien;vijftien
18;vijftien;drieëntwintig;elf;twintig;zeven;vierentwintig;veertien;negentien;dertien;tien;eenentwintig;achttien;tweeëntwintig;twee;vier;zes
19;twee;drieëntwintig;dertien;negen;elf;twintig;zestien;vijf;vier;veertien;vierentwintig;één;acht;drie;tien;zeventien
20;veertien;zeven;dertien;twaalf;zes;vijftien;vijf;elf;één;twee;acht;vierentwintig;drie;tien;drieëntwintig;negentien
21;eenentwintig;zeven;veertien;dertien;negentien;zestien;achttien;zeventien;acht;vier;zes;tweeëntwintig;vijf;vierentwintig;twintig;elf
22;vierentwintig;vier;één;vijf;zestien;negentien;negen;vijftien;dertien;twaalf;zes;elf;zeventien;twee;zeven;drie
23;zes;dertien;negentien;vier;zestien;zeven;vijftien;zeventien;vijf;tien;twaalf;negen;tweeëntwintig;eenentwintig;elf;acht
24;drieëntwintig;tien;negen;twaalf;zeventien;acht;dertien;vierentwintig;twintig;zes;zeven;vijf;negentien;zestien;achttien;vijftien
25;één;negen;vijftien;negentien;vijf;twaalf;acht;elf;zeventien;zeven;vier;achttien;twee;drie;tweeëntwintig;zestien
26;zes;elf;eenentwintig;vijftien;negen;één;drieëntwintig;tweeëntwintig;negentien;acht;twintig;tien;zeventien;twaalf;dertien;vierentwintig
27;zes;negentien;negen;vierentwintig;twee;vijf;dertien;tweeëntwintig;elf;achttien;eenentwintig;vier;één;zestien;twintig;zeventien
28;veertien;zeventien;drieëntwintig;acht;twee;tweeëntwintig;achttien;eenentwintig;negentien;vier;vijftien;twaalf;zes;elf;zeven;één
29;zeventien;drie;tweeëntwintig;één;twee;eenentwintig;twaalf;veertien;vijf;elf;zeven;negentien;achttien;vier;tien;twintig
30;eenentwintig;tweeëntwintig;twintig;acht;drie;vijf;zes;veertien;negentien;zeven;dertien;vier;twee;achttien;zestien;drieëntwintig
`
};
