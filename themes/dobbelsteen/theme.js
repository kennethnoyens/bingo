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
31;negen;vierentwintig;veertien;vier;tweeëntwintig;drieëntwintig;twee;één;twaalf;zeven;tien;twintig;vijftien;zeventien;drie;negentien
32;elf;vijf;twaalf;dertien;drie;tweeëntwintig;twee;achttien;acht;zes;tien;zestien;één;eenentwintig;vijftien;zeventien
33;twee;drie;acht;zeventien;twaalf;zeven;negentien;zes;tweeëntwintig;vier;eenentwintig;twintig;dertien;negen;veertien;vierentwintig
34;drieëntwintig;achttien;zes;dertien;negen;vierentwintig;veertien;zeven;tien;drie;acht;elf;tweeëntwintig;zestien;vijftien;twintig
35;achttien;zes;tien;negen;twintig;vijftien;veertien;eenentwintig;zestien;vijf;vierentwintig;twee;drieëntwintig;één;negentien;elf
36;drie;vierentwintig;eenentwintig;één;elf;acht;vijf;zeven;negentien;twintig;vier;veertien;twaalf;achttien;drieëntwintig;dertien
37;zes;tien;negentien;twaalf;twintig;vijftien;drieëntwintig;twee;zeven;één;vier;acht;zeventien;vijf;tweeëntwintig;zestien
38;dertien;veertien;drie;vijf;acht;achttien;vijftien;negentien;zeven;negen;vierentwintig;zes;zeventien;zestien;één;eenentwintig
39;eenentwintig;twee;dertien;negen;acht;elf;twaalf;zestien;vier;vierentwintig;negentien;zes;drieëntwintig;vijf;drie;tien
40;zestien;achttien;drieëntwintig;eenentwintig;elf;zes;dertien;vierentwintig;vijf;zeven;tweeëntwintig;één;zeventien;veertien;tien;drie
41;tien;twaalf;vijftien;zeven;twintig;achttien;negentien;vijf;drieëntwintig;eenentwintig;vier;dertien;één;elf;negen;twee
42;vier;zestien;twaalf;tweeëntwintig;twee;drie;zeventien;twintig;vijftien;veertien;elf;eenentwintig;achttien;negentien;vierentwintig;dertien
43;twintig;tweeëntwintig;elf;vier;negen;achttien;veertien;zes;zeventien;drie;één;zestien;acht;zeven;vijf;drieëntwintig
44;tien;elf;zes;twaalf;acht;negentien;twintig;achttien;zestien;vijf;één;negen;vier;tweeëntwintig;vierentwintig;drieëntwintig
45;vijf;zeven;vijftien;twaalf;dertien;vier;zestien;drieëntwintig;twintig;twee;zeventien;achttien;negen;elf;vierentwintig;tweeëntwintig
46;één;veertien;negen;twee;dertien;eenentwintig;drie;negentien;vijftien;twaalf;acht;zeven;twintig;tweeëntwintig;zestien;tien
47;achttien;vierentwintig;vier;drieëntwintig;één;zestien;zeven;vijftien;zes;twaalf;elf;zeventien;acht;eenentwintig;vijf;tien
48;zeventien;achttien;zestien;vierentwintig;veertien;twaalf;tien;negentien;dertien;zeven;tweeëntwintig;vijftien;drieëntwintig;zes;twee;één
49;vijf;elf;zes;eenentwintig;twee;vijftien;negen;acht;tweeëntwintig;vierentwintig;tien;drie;veertien;negentien;vier;zeventien
50;negen;zeventien;twee;zeven;zes;vijf;drieëntwintig;eenentwintig;elf;dertien;twaalf;acht;twintig;veertien;tweeëntwintig;één
51;twee;negen;twintig;dertien;zes;tien;zeven;vier;acht;vijf;vierentwintig;drie;één;achttien;negentien;elf
52;elf;tien;vijftien;eenentwintig;acht;negentien;zeventien;veertien;drie;twee;zeven;drieëntwintig;vier;zestien;dertien;achttien
53;eenentwintig;twintig;twaalf;vijftien;acht;negentien;drie;elf;tien;achttien;veertien;één;zestien;vier;tweeëntwintig;zes
54;twee;vierentwintig;drieëntwintig;vier;twaalf;drie;negentien;twintig;dertien;zeventien;negen;elf;zes;vijf;veertien;achttien
55;één;vier;vijf;vierentwintig;acht;tweeëntwintig;veertien;eenentwintig;negen;twaalf;zestien;negentien;twintig;vijftien;drieëntwintig;dertien
56;tien;zeventien;zes;vierentwintig;negen;zeven;vier;drie;twintig;achttien;eenentwintig;elf;twaalf;veertien;één;acht
57;eenentwintig;negen;dertien;vijftien;vierentwintig;vier;drieëntwintig;tweeëntwintig;zeventien;zeven;vijf;drie;twintig;zes;tien;twee
58;vierentwintig;drieëntwintig;veertien;negentien;zestien;drie;tweeëntwintig;twaalf;vijftien;zeventien;twee;eenentwintig;achttien;tien;vijf;negen
59;zeven;tien;één;acht;veertien;negen;zestien;vier;elf;negentien;twee;eenentwintig;vierentwintig;dertien;vijf;tweeëntwintig
60;negen;achttien;vijftien;drie;twintig;één;negentien;acht;twee;tweeëntwintig;tien;zestien;elf;zeventien;zes;drieëntwintig
61;tweeëntwintig;zestien;zeven;vijftien;eenentwintig;zes;één;drie;vier;vijf;twaalf;twintig;zeventien;veertien;tien;dertien
62;twaalf;vijf;dertien;acht;achttien;vierentwintig;negen;drie;drieëntwintig;twee;eenentwintig;zeventien;vijftien;elf;zeven;negentien
63;zeventien;negen;twaalf;achttien;zestien;vierentwintig;vier;elf;vijftien;vijf;twee;acht;zes;veertien;eenentwintig;twintig
64;tweeëntwintig;zeven;achttien;zeventien;veertien;zes;één;drieëntwintig;dertien;negen;negentien;vijftien;drie;vierentwintig;vier;elf
65;vierentwintig;drieëntwintig;zeven;twee;twaalf;eenentwintig;zes;vijf;achttien;tien;acht;zestien;tweeëntwintig;dertien;twintig;één
66;negentien;veertien;vijf;negen;één;eenentwintig;drieëntwintig;twee;twintig;drie;zes;vijftien;dertien;tweeëntwintig;zeventien;zestien
67;drieëntwintig;vijf;zeven;tweeëntwintig;vierentwintig;twaalf;veertien;twee;achttien;tien;vier;negentien;elf;acht;negen;zeventien
68;negentien;vier;twaalf;vierentwintig;zestien;acht;elf;zeven;één;zeventien;vijftien;tien;drie;drieëntwintig;twintig;dertien
69;vijftien;één;achttien;dertien;eenentwintig;tien;negen;twintig;twaalf;veertien;acht;vier;zeventien;drie;vijf;twee
70;zes;dertien;twee;twintig;zeven;zestien;tweeëntwintig;negentien;drie;vier;elf;drieëntwintig;tien;één;achttien;twaalf
71;twee;eenentwintig;negentien;vijftien;twaalf;twintig;zestien;elf;veertien;negen;zes;zeven;vier;drieëntwintig;zeventien;drie
72;dertien;acht;drieëntwintig;tien;drie;vijftien;vijf;achttien;tweeëntwintig;veertien;negentien;twintig;vierentwintig;zes;één;vier
73;zeventien;veertien;achttien;tien;drieëntwintig;dertien;negen;tweeëntwintig;één;zes;vier;eenentwintig;acht;vijf;twee;vierentwintig
74;één;zeventien;twee;veertien;tien;zestien;zeven;vijftien;vijf;drieëntwintig;twintig;dertien;acht;achttien;twaalf;elf
75;vierentwintig;zestien;tien;zeven;achttien;elf;dertien;tweeëntwintig;eenentwintig;twee;vijftien;drie;acht;twaalf;negen;vier
76;acht;drieëntwintig;eenentwintig;achttien;negentien;vier;vijftien;dertien;zestien;tweeëntwintig;vierentwintig;zeventien;twaalf;drie;zes;zeven
77;drie;elf;twaalf;zestien;twintig;tweeëntwintig;negentien;negen;één;zes;drieëntwintig;vijf;eenentwintig;veertien;vierentwintig;zeven
78;vijf;negentien;vierentwintig;zestien;negen;acht;zeventien;vier;veertien;vijftien;tien;twee;achttien;tweeëntwintig;één;twintig
79;twee;eenentwintig;acht;elf;negentien;twintig;drie;dertien;zes;achttien;twaalf;zestien;één;zeven;vierentwintig;zeventien
80;zes;veertien;tweeëntwintig;drieëntwintig;drie;twintig;zeventien;tien;vier;achttien;zestien;twee;vijf;elf;eenentwintig;vijftien
81;zes;tweeëntwintig;vijftien;twintig;drie;twaalf;negen;dertien;acht;één;drieëntwintig;elf;zeven;vijf;vierentwintig;vier
82;vijftien;eenentwintig;tweeëntwintig;achttien;twintig;zeven;acht;één;veertien;zes;zeventien;tien;vijf;negen;twaalf;negentien
83;vierentwintig;negentien;zeventien;zestien;veertien;tweeëntwintig;twaalf;tien;drieëntwintig;eenentwintig;twee;elf;zes;negen;één;vier
84;zeven;twaalf;achttien;tien;negen;vijf;dertien;tweeëntwintig;zes;drie;negentien;veertien;twee;zestien;acht;elf
85;vijftien;negen;zeven;twaalf;vierentwintig;drie;eenentwintig;twee;zes;acht;negentien;zestien;veertien;tien;elf;dertien
86;twee;negen;vier;drieëntwintig;zestien;acht;zeven;dertien;zeventien;vijf;vijftien;twintig;één;eenentwintig;achttien;zes
87;dertien;tien;eenentwintig;vier;twaalf;zeventien;drie;negentien;vijftien;zeven;tweeëntwintig;drieëntwintig;vijf;elf;veertien;vierentwintig
88;negentien;vierentwintig;zeventien;acht;tweeëntwintig;tien;twee;vier;zestien;dertien;elf;twintig;zeven;zes;negen;drieëntwintig
89;vierentwintig;drieëntwintig;tweeëntwintig;twintig;twee;één;drie;veertien;achttien;zestien;twaalf;vijftien;elf;vijf;eenentwintig;vier
90;twintig;achttien;één;eenentwintig;zeventien;negentien;tweeëntwintig;tien;zes;drie;twee;vijftien;zeven;vier;acht;dertien
91;vijf;zes;drie;twaalf;negen;twee;zeventien;achttien;negentien;zestien;drieëntwintig;acht;veertien;eenentwintig;één;elf
92;één;dertien;achttien;negentien;zeventien;drie;negen;twintig;elf;zeven;vijf;veertien;vijftien;tien;zestien;tweeëntwintig
93;dertien;twaalf;twintig;vierentwintig;veertien;drieëntwintig;zeven;twee;tien;vier;negen;eenentwintig;acht;zeventien;vijftien;één
94;achttien;negen;tien;tweeëntwintig;vijf;zestien;veertien;één;drieëntwintig;twee;zes;zeven;vier;negentien;drie;vierentwintig
95;vijf;eenentwintig;veertien;elf;drie;vierentwintig;acht;zestien;negentien;één;twintig;tweeëntwintig;vijftien;dertien;tien;achttien
96;eenentwintig;drieëntwintig;twintig;zestien;twaalf;zes;tweeëntwintig;acht;zeven;vijftien;twee;drie;elf;vijf;tien;negen
97;vier;dertien;achttien;twee;negentien;zestien;vijftien;eenentwintig;twaalf;twintig;vijf;zeven;zes;veertien;één;vierentwintig
98;vier;zeven;negentien;twintig;veertien;zeventien;zestien;vierentwintig;elf;eenentwintig;dertien;tweeëntwintig;vijftien;negen;drieëntwintig;één
99;vijf;dertien;vijftien;elf;tien;vierentwintig;eenentwintig;zeventien;drie;negentien;vier;acht;achttien;zes;twintig;twaalf
100;veertien;zestien;elf;drieëntwintig;vijftien;achttien;negentien;negen;tweeëntwintig;drie;dertien;vijf;zeventien;vier;vierentwintig;twaalf
101;zeven;drieëntwintig;vijftien;negen;vierentwintig;achttien;acht;tien;dertien;zes;elf;vier;twintig;twee;zeventien;één
102;tweeëntwintig;zes;vierentwintig;achttien;negentien;negen;één;vijftien;twintig;acht;veertien;twee;elf;dertien;vijf;twaalf
103;zeven;zeventien;vierentwintig;vier;zes;acht;twee;eenentwintig;veertien;tweeëntwintig;drie;tien;achttien;vijf;zestien;twaalf
104;negen;acht;elf;eenentwintig;zes;dertien;veertien;drie;één;tien;zeven;drieëntwintig;negentien;zeventien;vijf;vier
105;zeventien;twaalf;zeven;twee;tweeëntwintig;elf;twintig;achttien;eenentwintig;vier;drieëntwintig;vierentwintig;één;negen;zestien;drie
106;negentien;achttien;drieëntwintig;dertien;negen;eenentwintig;veertien;elf;vierentwintig;acht;zeventien;twee;zestien;twaalf;twintig;tien
107;vijftien;zes;eenentwintig;twaalf;één;vijf;tien;veertien;twee;zeventien;drieëntwintig;dertien;twintig;vierentwintig;zestien;tweeëntwintig
108;dertien;zes;achttien;twaalf;negentien;twee;zeven;acht;vijftien;elf;drie;tweeëntwintig;drieëntwintig;vijf;veertien;vier
109;negen;vijf;één;vijftien;tien;zes;twee;twaalf;drieëntwintig;twintig;negentien;eenentwintig;zestien;acht;zeventien;drie
110;zes;achttien;vijf;één;zestien;drie;acht;vier;veertien;drieëntwintig;tien;dertien;zeven;vijftien;tweeëntwintig;twaalf
111;één;negen;eenentwintig;tweeëntwintig;vierentwintig;zeven;vier;twaalf;zes;tien;vijftien;drie;negentien;twee;acht;zeventien
112;elf;dertien;veertien;achttien;twaalf;acht;drieëntwintig;zeven;zestien;twee;tweeëntwintig;zeventien;negen;twintig;eenentwintig;vijftien
113;dertien;vijf;twee;tweeëntwintig;zeventien;vierentwintig;zeven;negen;vier;eenentwintig;veertien;elf;zestien;drie;twintig;drieëntwintig
114;elf;negen;zestien;zeventien;eenentwintig;één;twintig;zes;drie;dertien;negentien;vierentwintig;tien;vier;zeven;veertien
115;achttien;zes;elf;zeven;drieëntwintig;twee;tien;vijf;vier;acht;eenentwintig;vierentwintig;negentien;drie;één;zeventien
116;zeventien;vijftien;vierentwintig;één;twaalf;acht;zeven;tien;zestien;achttien;negen;negentien;tweeëntwintig;drieëntwintig;twintig;vier
117;drie;dertien;vijf;tweeëntwintig;achttien;vier;eenentwintig;één;zeventien;vierentwintig;zeven;twaalf;veertien;acht;elf;negen
118;dertien;tweeëntwintig;veertien;tien;twaalf;twintig;vijftien;drie;vier;negen;twee;zes;één;negentien;zestien;vijf
119;tien;zes;vijftien;twaalf;elf;drie;negentien;twintig;vijf;zeventien;tweeëntwintig;zeven;twee;vierentwintig;achttien;drieëntwintig
120;vijftien;tweeëntwintig;vier;één;veertien;achttien;drieëntwintig;negen;elf;zeventien;zes;twintig;negentien;vierentwintig;acht;zestien
121;negentien;eenentwintig;twaalf;zestien;vijftien;zeven;twee;veertien;vijf;tien;dertien;achttien;vier;drieëntwintig;twintig;acht
122;elf;zestien;drie;negentien;één;dertien;zes;veertien;zeven;tien;vijf;twintig;drieëntwintig;tweeëntwintig;zeventien;twee
123;twaalf;één;achttien;elf;vijftien;acht;vijf;vierentwintig;negen;tien;drieëntwintig;drie;eenentwintig;vier;dertien;zes
124;eenentwintig;achttien;zestien;dertien;tweeëntwintig;acht;twee;drie;twintig;elf;twaalf;vijftien;vierentwintig;negen;vijf;één
125;eenentwintig;twintig;zes;negen;elf;achttien;zeven;vier;negentien;veertien;zestien;tweeëntwintig;acht;vijf;tien;één
126;zeventien;twee;achttien;zeven;negen;zes;tweeëntwintig;vijftien;drie;eenentwintig;negentien;vierentwintig;vijf;veertien;één;tien
127;drieëntwintig;tweeëntwintig;acht;twaalf;dertien;twintig;tien;negentien;zeventien;negen;zestien;veertien;zeven;vierentwintig;vier;eenentwintig
128;één;dertien;zes;twintig;twaalf;vierentwintig;zestien;achttien;twee;veertien;drieëntwintig;zeventien;elf;vier;drie;zeven
129;vijf;negen;vierentwintig;tweeëntwintig;acht;drie;tien;vijftien;twintig;twee;twaalf;dertien;achttien;zeven;veertien;vier
130;negentien;zestien;zeven;elf;vijf;zes;twaalf;acht;achttien;vijftien;drieëntwintig;negen;zeventien;één;dertien;eenentwintig
131;vijf;zes;één;tweeëntwintig;vier;eenentwintig;zestien;acht;negentien;dertien;twintig;drie;tien;vijftien;drieëntwintig;twee
132;zeventien;zestien;achttien;twaalf;zes;vierentwintig;acht;drieëntwintig;drie;tweeëntwintig;elf;vijftien;tien;veertien;negen;vier
133;eenentwintig;drieëntwintig;veertien;vijftien;tien;twintig;negen;negentien;twee;vierentwintig;drie;acht;elf;twaalf;vier;dertien
134;negen;twintig;zeven;acht;tien;twee;één;tweeëntwintig;zestien;vierentwintig;vijf;negentien;elf;drie;twaalf;veertien
135;dertien;twintig;vijftien;achttien;één;drieëntwintig;zestien;tien;zes;zeven;drie;zeventien;eenentwintig;negentien;acht;vijf
136;dertien;zeventien;twintig;elf;vijftien;zes;acht;veertien;achttien;vijf;vier;één;twee;eenentwintig;zeven;vierentwintig
137;vijf;vierentwintig;tien;vier;achttien;zeventien;negen;negentien;eenentwintig;drie;zes;twee;tweeëntwintig;twintig;één;drieëntwintig
138;negen;twee;zes;negentien;zeven;elf;dertien;tweeëntwintig;vijftien;acht;vier;zeventien;twaalf;tien;veertien;twintig
139;drieëntwintig;zes;eenentwintig;twaalf;negen;zestien;tweeëntwintig;vierentwintig;veertien;achttien;drie;zeven;twee;vijftien;elf;negentien
140;tien;vijf;veertien;twaalf;zeven;achttien;vier;twee;negentien;eenentwintig;zeventien;drieëntwintig;één;vijftien;elf;zestien
141;vijf;vier;veertien;één;zestien;drieëntwintig;zes;acht;negen;tweeëntwintig;drie;twaalf;zeven;dertien;zeventien;twee
142;acht;achttien;vijftien;vijf;eenentwintig;dertien;elf;veertien;drieëntwintig;zes;negentien;één;zeven;zestien;vierentwintig;tweeëntwintig
143;vijftien;twee;drieëntwintig;acht;twaalf;drie;eenentwintig;tweeëntwintig;elf;vierentwintig;tien;zeventien;dertien;één;twintig;zestien
144;zes;twintig;eenentwintig;dertien;vijf;zestien;vier;veertien;zeven;negen;drieëntwintig;drie;vierentwintig;zeventien;negentien;vijftien
145;negen;zeven;één;tien;achttien;acht;dertien;zestien;zeventien;eenentwintig;twaalf;vijf;tweeëntwintig;vierentwintig;veertien;twintig
146;achttien;negentien;drie;één;vier;eenentwintig;tien;twintig;zestien;negen;drieëntwintig;zes;tweeëntwintig;elf;twaalf;zeventien
147;vier;tweeëntwintig;vijftien;vierentwintig;drieëntwintig;acht;vijf;zestien;elf;twee;twintig;twaalf;één;achttien;tien;dertien
148;twee;vier;één;negentien;eenentwintig;zes;drie;vijftien;twintig;veertien;achttien;zeven;zeventien;acht;elf;negen
149;vierentwintig;zeventien;tweeëntwintig;zes;vijf;twee;dertien;tien;achttien;zeven;negentien;eenentwintig;drieëntwintig;elf;negen;zestien
150;vier;veertien;één;twee;vijftien;twaalf;eenentwintig;zes;acht;tien;drie;zeven;zestien;negentien;dertien;vijf
151;elf;zes;twee;vijf;twaalf;acht;vijftien;tweeëntwintig;tien;twintig;negentien;zeventien;achttien;eenentwintig;drieëntwintig;negen
152;twee;één;eenentwintig;vierentwintig;acht;achttien;dertien;elf;negentien;twintig;tien;zeventien;negen;vijftien;drie;veertien
153;zeven;negen;veertien;tweeëntwintig;zestien;zeventien;negentien;drie;vijftien;twaalf;vierentwintig;twee;vier;zes;vijf;drieëntwintig
154;zeventien;twaalf;dertien;tien;negentien;zeven;drie;vierentwintig;zestien;vier;veertien;twintig;elf;acht;vijf;tweeëntwintig
155;tien;drieëntwintig;twintig;negen;tweeëntwintig;zeventien;twaalf;zeven;zestien;elf;achttien;drie;zes;vier;vierentwintig;dertien
156;één;eenentwintig;dertien;twee;achttien;zeventien;vijftien;vierentwintig;tien;vier;tweeëntwintig;acht;zestien;veertien;zes;drie
157;vijftien;elf;veertien;twaalf;twee;twintig;acht;vierentwintig;zeven;drieëntwintig;tien;één;negen;achttien;drie;vijf
158;negen;dertien;twintig;negentien;twee;vijftien;eenentwintig;drieëntwintig;vierentwintig;achttien;één;zeventien;twaalf;vier;vijf;drie
159;vier;elf;vijf;vierentwintig;twaalf;zes;twee;tien;achttien;drie;negen;drieëntwintig;zeven;eenentwintig;tweeëntwintig;dertien
160;zeventien;zestien;dertien;drieëntwintig;elf;vijf;veertien;negentien;twintig;twaalf;zeven;eenentwintig;tweeëntwintig;drie;acht;zes
161;veertien;acht;zestien;twee;zeventien;vijftien;tien;drieëntwintig;zeven;vijf;vier;negen;één;elf;zes;vierentwintig
162;twee;drieëntwintig;één;vier;twintig;tweeëntwintig;tien;drie;zes;dertien;twaalf;negen;acht;eenentwintig;negentien;zeven
163;vierentwintig;vier;achttien;één;zestien;elf;drie;veertien;twee;eenentwintig;zeventien;dertien;acht;negen;vijftien;vijf
164;achttien;negentien;tien;vijftien;zes;tweeëntwintig;acht;vijf;zestien;veertien;twaalf;drieëntwintig;elf;negen;zeven;twintig
165;vijf;twintig;eenentwintig;acht;vierentwintig;tweeëntwintig;drie;veertien;vijftien;negentien;twee;zes;elf;achttien;één;vier
166;drie;zes;eenentwintig;negen;drieëntwintig;vijftien;achttien;negentien;dertien;twee;één;twaalf;veertien;acht;vierentwintig;tien
167;drie;eenentwintig;zes;negen;acht;één;dertien;elf;zestien;twaalf;veertien;tweeëntwintig;zeven;twintig;negentien;vier
168;zeven;negen;acht;zestien;één;twintig;twaalf;zes;vijftien;vier;zeventien;dertien;negentien;elf;tweeëntwintig;drieëntwintig
169;vijf;twintig;vierentwintig;drieëntwintig;één;vier;tweeëntwintig;drie;dertien;zeventien;twee;elf;zeven;eenentwintig;tien;achttien
170;elf;twintig;achttien;veertien;negentien;zeventien;vijf;tien;één;zeven;dertien;zes;twee;tweeëntwintig;vijftien;twaalf
171;negen;tweeëntwintig;drie;vierentwintig;negentien;dertien;zeventien;zes;vier;tien;vijftien;elf;zestien;drieëntwintig;twintig;eenentwintig
172;zes;dertien;tien;zeventien;twee;veertien;twaalf;drieëntwintig;zestien;drie;achttien;één;negentien;vierentwintig;vijf;negen
173;vijf;veertien;vijftien;twee;drie;twaalf;eenentwintig;tien;drieëntwintig;zestien;acht;vier;vierentwintig;achttien;elf;negen
174;negentien;achttien;negen;drieëntwintig;twee;dertien;één;tweeëntwintig;tien;zeven;veertien;twintig;vijf;vierentwintig;zeventien;elf
175;zestien;eenentwintig;twintig;drie;vier;één;achttien;zeventien;negentien;vijftien;zes;vierentwintig;twaalf;vijf;acht;zeven
176;vier;twee;negentien;zestien;achttien;elf;eenentwintig;drieëntwintig;vierentwintig;acht;drie;tweeëntwintig;twintig;vijftien;twaalf;zeven
177;vijftien;zes;dertien;negen;zeventien;veertien;drieëntwintig;eenentwintig;één;elf;vijf;twaalf;achttien;vierentwintig;acht;twintig
178;vijftien;dertien;tien;zeventien;één;eenentwintig;drieëntwintig;veertien;tweeëntwintig;vier;zestien;zes;zeven;twee;negen;twaalf
179;zestien;tien;achttien;één;zes;zeventien;zeven;negentien;twee;twaalf;eenentwintig;tweeëntwintig;vijf;drie;drieëntwintig;vijftien
180;elf;tien;zes;veertien;negentien;zestien;drie;vijftien;vier;twintig;acht;vijf;vierentwintig;twaalf;tweeëntwintig;twee
181;twintig;drieëntwintig;negentien;eenentwintig;tien;één;achttien;zeven;negen;zeventien;acht;vierentwintig;elf;veertien;vier;dertien
182;zeventien;elf;veertien;acht;vijftien;drie;negentien;vier;negen;eenentwintig;vijf;dertien;tweeëntwintig;zeven;twaalf;twee
183;elf;één;zestien;eenentwintig;twaalf;negentien;achttien;vijf;drieëntwintig;tweeëntwintig;dertien;vier;twintig;veertien;vierentwintig;zes
184;vierentwintig;vijf;zeventien;vijftien;zes;negen;eenentwintig;elf;twintig;vier;tweeëntwintig;achttien;acht;zestien;tien;één
185;twaalf;negen;dertien;zestien;drie;achttien;elf;vijf;tien;één;veertien;acht;twintig;twee;vier;zeven
186;vijf;twaalf;zes;drieëntwintig;achttien;zestien;twintig;dertien;tweeëntwintig;vierentwintig;negentien;zeven;twee;één;negen;veertien
187;vijftien;twaalf;dertien;vierentwintig;zes;zestien;zeventien;tweeëntwintig;zeven;tien;drieëntwintig;negen;drie;negentien;acht;veertien
188;negen;zeven;zeventien;negentien;tien;achttien;drie;twee;twintig;vier;vijftien;vierentwintig;eenentwintig;vijf;dertien;elf
189;twintig;eenentwintig;twee;elf;tien;zes;één;zeven;drie;vier;vijf;tweeëntwintig;vijftien;veertien;drieëntwintig;acht
190;twaalf;tweeëntwintig;eenentwintig;zestien;negentien;achttien;acht;vijf;één;zeventien;elf;tien;drieëntwintig;veertien;dertien;twee
191;zeven;vier;negen;twintig;veertien;twee;vijf;één;eenentwintig;zeventien;vijftien;vierentwintig;drie;tweeëntwintig;dertien;negentien
192;twaalf;acht;twee;zeven;vier;negen;zes;zestien;drieëntwintig;zeventien;drie;dertien;tien;vierentwintig;vijftien;één
193;vijftien;acht;zestien;drie;drieëntwintig;veertien;negen;twintig;negentien;dertien;elf;vierentwintig;zes;één;vijf;achttien
194;zeven;acht;vier;twaalf;eenentwintig;zeventien;drie;zes;één;tien;tweeëntwintig;drieëntwintig;vijf;elf;twee;zestien
195;zes;zestien;vijf;twintig;tien;drieëntwintig;dertien;tweeëntwintig;zeven;vierentwintig;achttien;elf;eenentwintig;vier;twaalf;vijftien
196;zeven;tien;negentien;twaalf;zestien;achttien;eenentwintig;twintig;drie;vier;veertien;acht;zes;negen;vierentwintig;tweeëntwintig
197;tien;eenentwintig;negentien;drie;acht;twintig;achttien;elf;zeventien;zestien;vier;twee;negen;drieëntwintig;twaalf;vijftien
198;zeventien;tweeëntwintig;dertien;veertien;vier;vierentwintig;vijftien;zestien;één;drie;zeven;twee;acht;twintig;elf;drieëntwintig
199;één;zeven;vierentwintig;negentien;twaalf;twee;vijf;veertien;zeventien;dertien;drieëntwintig;acht;negen;zes;eenentwintig;achttien
200;veertien;eenentwintig;tweeëntwintig;drieëntwintig;vier;vijf;dertien;zeven;achttien;zestien;negen;vijftien;zeventien;negentien;één;zes
`
};
