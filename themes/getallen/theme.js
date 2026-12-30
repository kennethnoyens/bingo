var THEMA = {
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
31;één;drie;elf;eenentwintig;veertien;dertig;dertien;drieëntwintig;vijftien;zeventien;vijfendertig;vierendertig;zesentwintig;tweeëntwintig;negentien;zesendertig
32;zes;veertien;tweeëntwintig;twaalf;zestien;tweeëndertig;dertien;vierendertig;achtentwintig;elf;negen;zeven;vijf;zesendertig;twee;vijfentwintig
33;eenendertig;zesendertig;achtentwintig;één;drieëndertig;drieëntwintig;twee;vijfentwintig;achttien;eenentwintig;twaalf;drie;vier;negenentwintig;acht;negen
34;zesentwintig;vijfendertig;veertien;vijftien;zestien;twee;eenendertig;dertig;vijfentwintig;vijf;twintig;achttien;zeventien;zes;negenentwintig;vierentwintig
35;achtentwintig;drieëntwintig;vijfendertig;negen;eenendertig;vier;vijftien;drieëndertig;acht;zeventien;zesentwintig;zestien;tien;elf;vijf;negentien
36;tweeëndertig;eenentwintig;drieëndertig;achttien;zes;dertien;zevenentwintig;zestien;vierentwintig;acht;twintig;tweeëntwintig;zesendertig;vijftien;zeven;drie
37;tweeëndertig;twee;eenentwintig;vijfendertig;negenentwintig;vijfentwintig;negen;elf;twaalf;zes;negentien;zeventien;dertig;zevenentwintig;vierentwintig;één
38;vijf;negentien;zesendertig;vier;één;eenentwintig;tien;achttien;vijfentwintig;zevenentwintig;dertien;drieëntwintig;veertien;negenentwintig;drieëndertig;dertig
39;zeven;tweeëntwintig;tien;dertig;zesentwintig;twintig;drieëntwintig;veertien;eenendertig;negen;vier;negenentwintig;vierendertig;zesendertig;één;zevenentwintig
40;vijfendertig;zeven;vijftien;twaalf;dertien;zes;vierentwintig;zestien;vijfentwintig;zesentwintig;vierendertig;tweeëntwintig;negentien;achttien;twee;tien
41;één;achtentwintig;zestien;drieëntwintig;tweeëntwintig;zeven;negenentwintig;twee;negen;vierentwintig;vierendertig;acht;drie;vijfendertig;twintig;vier
42;twaalf;veertien;negentien;negen;zes;zestien;drie;tweeëndertig;twintig;dertien;zeventien;tweeëntwintig;dertig;acht;vier;drieëntwintig
43;eenentwintig;veertien;vijftien;achtentwintig;zesentwintig;twaalf;drieëndertig;tweeëntwintig;zeven;één;vijf;zeventien;tien;eenendertig;zesendertig;elf
44;vijfentwintig;vierendertig;vierentwintig;tien;twintig;zestien;elf;drieëndertig;vijf;achtentwintig;veertien;drie;eenendertig;achttien;tweeëndertig;eenentwintig
45;vierendertig;zeven;acht;vierentwintig;zevenentwintig;zes;dertig;elf;twaalf;tien;één;vier;drieëndertig;vijftien;zesentwintig;zeventien
46;dertig;dertien;vierendertig;vijf;zesendertig;zevenentwintig;vijfentwintig;zesentwintig;tweeëndertig;vijfendertig;achtentwintig;negen;drieëndertig;zeventien;tweeëntwintig;negenentwintig
47;twee;negentien;tweeëndertig;zeven;zestien;één;vierentwintig;veertien;eenendertig;zeventien;drieëndertig;drieëntwintig;twaalf;achttien;vijf;acht
48;eenentwintig;zesentwintig;vierendertig;vier;drieëntwintig;achtentwintig;elf;negenentwintig;vijftien;tweeëntwintig;vijfentwintig;achttien;vijfendertig;zes;zeven;zeventien
49;één;negenentwintig;dertien;acht;eenendertig;twee;drie;vierentwintig;vijfendertig;elf;zesendertig;eenentwintig;vijftien;zevenentwintig;tien;achttien
50;vierendertig;negentien;drieëndertig;negenentwintig;één;drie;twaalf;vijf;negen;twee;twintig;achttien;veertien;zes;zesentwintig;zevenentwintig
51;eenendertig;tien;zeventien;twaalf;vijfendertig;zevenentwintig;vijftien;zesentwintig;vierentwintig;twintig;tweeëndertig;vijfentwintig;achttien;vier;negentien;eenentwintig
52;vijf;negentien;eenendertig;acht;negen;drie;negenentwintig;elf;drieëntwintig;twee;dertig;tweeëndertig;tien;zesendertig;zestien;dertien
53;zestien;vijfentwintig;vierendertig;vier;twee;zevenentwintig;vijftien;drie;vijf;dertig;tweeëntwintig;drieëntwintig;eenentwintig;tweeëndertig;zesendertig;vierentwintig
54;negentien;zevenentwintig;drieëndertig;negen;dertien;negenentwintig;twintig;achtentwintig;acht;zesentwintig;eenendertig;zeven;twaalf;veertien;vier;elf
55;vijftien;achttien;vijfendertig;zesendertig;tien;drieëntwintig;zeventien;één;vijfentwintig;zes;drieëndertig;dertig;achtentwintig;tweeëntwintig;twintig;acht
56;vijf;drieëndertig;achtentwintig;acht;vierendertig;twaalf;zes;vijfentwintig;tien;twee;eenentwintig;drie;zesentwintig;vijftien;vier;negentien
57;veertien;vijfendertig;achttien;twaalf;dertien;eenendertig;dertig;zestien;vijf;zeven;achtentwintig;eenentwintig;één;negen;twee;negenentwintig
58;negenentwintig;veertien;eenendertig;zevenentwintig;drieëntwintig;dertien;twintig;vijfendertig;zeventien;tweeëndertig;vierendertig;elf;zes;tweeëntwintig;negentien;twee
59;eenendertig;dertien;dertig;negen;negentien;twintig;vijfentwintig;eenentwintig;vierentwintig;drie;vijf;vierendertig;tweeëntwintig;vijfendertig;zeven;achtentwintig
60;zevenentwintig;tien;negen;acht;vijftien;drie;zeventien;zesentwintig;achttien;tweeëndertig;veertien;zestien;tweeëntwintig;elf;vier;zeven
61;negen;twaalf;vier;elf;zeven;drie;vierentwintig;één;vijftien;zestien;tweeëndertig;zesendertig;negenentwintig;vijf;twintig;zes
62;negenentwintig;vierendertig;drieëntwintig;één;tien;zesentwintig;drie;zestien;vijfentwintig;eenentwintig;zes;veertien;twintig;twee;dertien;zesendertig
63;achtentwintig;drieëndertig;twaalf;achttien;zestien;zeventien;zevenentwintig;negen;twee;zesendertig;dertien;eenendertig;vijfendertig;tweeëndertig;vierentwintig;elf
64;tien;twintig;zesendertig;drieëndertig;dertien;vierentwintig;vijftien;tweeëndertig;eenentwintig;zesentwintig;vijfendertig;twaalf;vijf;negen;zes;dertig
65;vijfentwintig;achttien;zesendertig;zeventien;zesentwintig;drieëntwintig;drie;negenentwintig;dertig;vierendertig;eenentwintig;zevenentwintig;vierentwintig;zeven;twintig;acht
66;twaalf;één;zeventien;acht;vier;negentien;vijftien;zes;tien;tweeëndertig;achtentwintig;tweeëntwintig;negenentwintig;vijfendertig;twee;veertien
67;zes;negentien;vijftien;drieëntwintig;zevenentwintig;zestien;eenentwintig;twee;tweeëntwintig;drieëndertig;twintig;eenendertig;vijf;één;elf;achttien
68;één;eenendertig;tweeëntwintig;drie;drieëndertig;elf;veertien;acht;vier;achttien;negenentwintig;zeventien;zeven;dertig;zesendertig;zes
69;acht;veertien;tweeëndertig;vijftien;dertien;drie;achtentwintig;vijfentwintig;drieëndertig;drieëntwintig;elf;vier;twaalf;vierendertig;zeven;vijfendertig
70;zevenentwintig;achttien;negen;zestien;tweeëndertig;negenentwintig;vijf;veertien;zesentwintig;negentien;drieëntwintig;vijfentwintig;eenendertig;achtentwintig;twee;tweeëntwintig
71;twee;tweeëndertig;zevenentwintig;vier;achtentwintig;elf;eenentwintig;drieëndertig;zes;zesentwintig;twintig;veertien;vierentwintig;dertien;dertig;vierendertig
72;vijfendertig;drieëntwintig;vijf;dertien;vierendertig;één;zeventien;vijfentwintig;vijftien;eenendertig;tien;dertig;acht;vierentwintig;zestien;zevenentwintig
73;zestien;drieëndertig;achtentwintig;vijftien;negenentwintig;zesentwintig;zevenentwintig;dertig;negen;vierentwintig;vijfendertig;achttien;negentien;zeven;zesendertig;acht
74;zesentwintig;twaalf;drieëntwintig;zeventien;dertig;zesendertig;dertien;drie;zeven;drieëndertig;vier;eenentwintig;zestien;negentien;tien;eenendertig
75;vier;twee;elf;tweeëntwintig;vierendertig;vijfentwintig;eenendertig;acht;tien;één;negenentwintig;tweeëndertig;twaalf;vijf;achttien;dertig
76;tweeëndertig;tien;drieëntwintig;vierentwintig;vijf;twaalf;elf;dertien;zes;drie;één;negentien;achtentwintig;vierendertig;twee;zeventien
77;twaalf;veertien;vijfendertig;twintig;drieëntwintig;negen;elf;zes;vier;drieëndertig;zesendertig;vijf;zevenentwintig;drie;vijfentwintig;eenendertig
78;twaalf;vierendertig;eenentwintig;één;drieëntwintig;zeven;zevenentwintig;tweeëntwintig;negen;zeventien;twintig;negentien;tien;vijfentwintig;twee;acht
79;negen;vierendertig;elf;tweeëntwintig;achttien;dertien;zeven;tien;drieëndertig;vierentwintig;vijf;zesentwintig;vijfendertig;zesendertig;drie;acht
80;één;dertien;twintig;veertien;tien;vier;zestien;eenendertig;eenentwintig;acht;tweeëndertig;vijf;negentien;vijftien;zeven;zes
81;achttien;zesentwintig;zeventien;zestien;vier;achtentwintig;negenentwintig;vierentwintig;veertien;twintig;zesendertig;elf;tweeëntwintig;één;negen;dertien
82;vijftien;zes;negentien;achttien;elf;vijfendertig;zeven;achtentwintig;twaalf;veertien;vierentwintig;dertig;vijfentwintig;twintig;zevenentwintig;drie
83;drieëndertig;tweeëndertig;twee;negentien;zestien;tweeëntwintig;dertig;dertien;één;zesentwintig;zesendertig;acht;zes;negenentwintig;vijfendertig;eenentwintig
84;veertien;twaalf;zesendertig;vierendertig;vijftien;negentien;twintig;drie;drieëndertig;vijf;zeventien;drieëntwintig;tweeëndertig;eenentwintig;achtentwintig;negen
85;veertien;vijfentwintig;drie;achttien;negenentwintig;drieëntwintig;twee;zeventien;dertig;zes;twaalf;drieëndertig;zesendertig;vierentwintig;dertien;tweeëndertig
86;tweeëntwintig;tien;achttien;zes;eenentwintig;vier;dertig;negentien;vijfendertig;twee;acht;drieëntwintig;vijfentwintig;vijf;zestien;negen
87;twee;vijf;één;tweeëntwintig;eenendertig;zesendertig;vijfentwintig;drie;zesentwintig;vijftien;achtentwintig;zevenentwintig;negenentwintig;twintig;zeven;zes
88;negentien;vier;zeventien;negenentwintig;zestien;zesentwintig;tien;vierendertig;vijfentwintig;tweeëntwintig;vijfendertig;vierentwintig;veertien;negen;eenendertig;drie
89;zevenentwintig;vierendertig;eenentwintig;twaalf;vijfendertig;zesentwintig;zeven;zesendertig;negen;dertien;eenendertig;elf;achtentwintig;vijfentwintig;één;drieëntwintig
90;drieëntwintig;zestien;achttien;vierentwintig;negenentwintig;vierendertig;tweeëntwintig;drieëndertig;vijftien;twintig;eenentwintig;dertien;zeven;dertig;één;zeventien
91;achtentwintig;zevenentwintig;tweeëndertig;vierendertig;zesentwintig;eenendertig;vier;dertien;eenentwintig;negenentwintig;twee;zestien;vijftien;zeven;drieëntwintig;tien
92;zes;negen;eenendertig;achttien;tien;elf;tweeëntwintig;vierentwintig;dertig;acht;twaalf;veertien;vijf;zesentwintig;negentien;zeventien
93;zestien;vijftien;zevenentwintig;tweeëndertig;tien;vierentwintig;vier;vierendertig;zeventien;elf;twee;drieëndertig;achtentwintig;zesendertig;drie;zeven
94;vijfendertig;zevenentwintig;achttien;drieëntwintig;acht;negentien;dertien;vijf;negenentwintig;elf;negen;achtentwintig;één;tweeëndertig;vijftien;zesendertig
95;veertien;achtentwintig;dertig;twintig;vierentwintig;vijfendertig;zeventien;vijf;één;twaalf;vier;eenendertig;drieëndertig;zevenentwintig;eenentwintig;zes
96;zesendertig;zesentwintig;tien;acht;elf;vijftien;tweeëndertig;zes;vijfendertig;eenendertig;negen;twaalf;achtentwintig;één;drie;negentien
97;zes;acht;vijfentwintig;vijftien;elf;drieëndertig;zeventien;vier;twintig;tweeëntwintig;vierentwintig;negen;twee;veertien;drieëntwintig;vierendertig
98;twaalf;zesentwintig;drie;vierendertig;zeven;twintig;veertien;vier;dertig;eenentwintig;dertien;acht;twee;drieëndertig;zestien;achttien
99;dertig;zesentwintig;achtentwintig;twaalf;vijfendertig;eenentwintig;zevenentwintig;zestien;veertien;één;tweeëntwintig;twintig;vijfentwintig;vijftien;negenentwintig;tien
100;vier;vijfentwintig;drieëndertig;negentien;drieëntwintig;zeven;tweeëndertig;negen;vierendertig;één;zeventien;elf;negenentwintig;zesendertig;zestien;dertig
101;twintig;negentien;zesentwintig;dertig;elf;tweeëndertig;negenentwintig;vijf;tweeëntwintig;acht;zeventien;zes;achttien;eenentwintig;vijfentwintig;achtentwintig
102;zesentwintig;zevenentwintig;vierentwintig;dertien;zeven;zesendertig;tweeëndertig;tweeëntwintig;veertien;twintig;tien;acht;vijfendertig;twee;achtentwintig;vijfentwintig
103;zevenentwintig;achttien;twintig;acht;drieëntwintig;zes;eenendertig;tweeëndertig;vierentwintig;tien;vijftien;vijf;negenentwintig;negen;vierendertig;drie
104;negenentwintig;drieëndertig;vier;zestien;veertien;eenendertig;negentien;zes;tien;vierentwintig;achttien;zesentwintig;vierendertig;één;vijf;dertig
105;negentien;één;vijfentwintig;drieëndertig;twee;zeven;eenentwintig;dertien;twaalf;eenendertig;vierendertig;vijftien;vierentwintig;drieëntwintig;dertig;vijfendertig
106;één;tweeëntwintig;zeven;zestien;acht;eenentwintig;drie;zevenentwintig;achtentwintig;zeventien;vijfendertig;drieëndertig;vijfentwintig;twee;vijf;dertien
107;zevenentwintig;twaalf;dertig;zesendertig;tweeëndertig;zestien;achttien;zeventien;eenentwintig;twee;drieëntwintig;zeven;twintig;vier;zes;elf
108;negentien;tweeëntwintig;vijftien;elf;vijfentwintig;drie;drieëndertig;tien;vier;dertien;vijf;vijfendertig;vierentwintig;tweeëndertig;zesendertig;zevenentwintig
109;zeventien;drie;twaalf;drieëntwintig;negenentwintig;vier;achttien;één;negentien;veertien;zes;elf;twee;zestien;eenendertig;negen
110;drieëntwintig;drie;veertien;achttien;zesendertig;tweeëntwintig;tweeëndertig;vijfendertig;dertien;eenentwintig;eenendertig;vier;zeven;zes;zesentwintig;twintig
111;acht;drie;vijftien;vierendertig;achtentwintig;elf;dertig;tien;veertien;twintig;één;tweeëntwintig;twaalf;negen;vijf;dertien
112;vijfendertig;drie;vijftien;zeventien;tweeëntwintig;achtentwintig;zesendertig;twee;vijf;eenendertig;vierentwintig;twaalf;eenentwintig;zesentwintig;zevenentwintig;negentien
113;dertien;drieëntwintig;zesendertig;acht;negenentwintig;vijf;vier;eenendertig;elf;vijftien;vijfendertig;twintig;drieëndertig;dertig;eenentwintig;vierendertig
114;zes;tweeëndertig;negen;drie;negentien;zeven;vierendertig;twaalf;elf;zesendertig;zevenentwintig;achttien;zesentwintig;drieëndertig;zestien;dertien
115;vijf;achttien;zeventien;tien;dertig;veertien;drieëndertig;negenentwintig;vijftien;acht;eenendertig;vijfentwintig;vierendertig;zesentwintig;negen;achtentwintig
116;één;veertien;zeven;vijfendertig;vier;negen;zestien;twee;zevenentwintig;zes;achtentwintig;vijfentwintig;eenentwintig;acht;negentien;vierentwintig
117;achtentwintig;zestien;tweeëndertig;negentien;tweeëntwintig;één;zevenentwintig;negen;twaalf;drieëndertig;vierendertig;dertien;zes;vierentwintig;eenentwintig;twee
118;elf;twaalf;drieëntwintig;acht;negen;eenentwintig;drie;twee;zeventien;negenentwintig;vier;zesentwintig;dertig;vijfendertig;tien;twintig
119;eenendertig;tweeëndertig;acht;veertien;achtentwintig;elf;achttien;vijfentwintig;drieëntwintig;negenentwintig;vier;zeventien;dertien;tien;twee;zesendertig
120;twintig;veertien;achtentwintig;zesendertig;twaalf;twee;vijfendertig;tien;drieëndertig;negen;negentien;achttien;tweeëntwintig;zeven;drie;zestien
121;vierendertig;twintig;vijfendertig;achttien;tweeëntwintig;vierentwintig;vijf;negenentwintig;twaalf;drie;veertien;één;zes;dertig;zeven;eenendertig
122;negen;vierendertig;zestien;veertien;vijfentwintig;negentien;zeven;eenentwintig;vijftien;drieëntwintig;vier;vierentwintig;zesentwintig;elf;tweeëntwintig;één
123;zes;zestien;drieëndertig;drieëntwintig;één;vijftien;zevenentwintig;negen;tweeëndertig;zesentwintig;zeven;zeventien;vijfentwintig;eenendertig;dertig;twintig
124;twintig;twaalf;zes;drie;twee;zestien;achtentwintig;vierentwintig;vier;vijfendertig;vijf;tweeëndertig;acht;zeventien;negenentwintig;zesentwintig
125;zes;drieëntwintig;zeventien;zevenentwintig;dertien;tien;elf;vijfentwintig;acht;zesendertig;tweeëntwintig;twaalf;drieëndertig;vijf;dertig;tweeëndertig
126;vierendertig;vijfendertig;vier;achttien;dertien;achtentwintig;vijftien;één;zevenentwintig;negen;negenentwintig;eenendertig;acht;vijfentwintig;vierentwintig;zesentwintig
127;één;negen;vierendertig;acht;eenendertig;tien;drieëndertig;negentien;vierentwintig;achttien;zevenentwintig;zeven;zesendertig;eenentwintig;veertien;vijf
128;tweeëndertig;zesentwintig;eenentwintig;vierendertig;negenentwintig;elf;zeventien;zestien;twintig;vijf;vijfendertig;achttien;dertig;drie;dertien;twee
129;twee;eenendertig;zes;tweeëntwintig;vier;drie;zesendertig;zestien;negentien;achtentwintig;vijftien;twintig;dertig;drieëntwintig;tweeëndertig;zeven
130;twintig;drieëntwintig;zeventien;negentien;elf;eenendertig;twee;vijfentwintig;negenentwintig;eenentwintig;zevenentwintig;achttien;dertig;vijf;tien;zeven
131;zeventien;zesentwintig;vijftien;tweeëntwintig;dertien;acht;achttien;eenentwintig;negentien;veertien;tien;twee;twintig;negen;achtentwintig;negenentwintig
132;dertien;twaalf;zesendertig;drieëntwintig;vijfendertig;vijfentwintig;drieëndertig;zestien;zesentwintig;één;zeven;drie;vijftien;negenentwintig;tien;vierentwintig
133;achtentwintig;vierentwintig;dertien;vijf;eenendertig;drieëndertig;tweeëntwintig;eenentwintig;vier;vierendertig;drie;twaalf;veertien;zes;tweeëndertig;acht
134;vier;dertig;één;zevenentwintig;negen;twintig;achtentwintig;eenentwintig;elf;tweeëntwintig;vijf;vijfentwintig;achttien;vierentwintig;zes;zeven
135;zevenentwintig;zesendertig;negentien;twintig;drieëndertig;zestien;achttien;vierentwintig;zes;vijfendertig;tien;eenendertig;zeventien;vijf;drie;veertien
136;vijfendertig;vijftien;zesendertig;acht;vierendertig;zestien;tien;drieëntwintig;drie;negen;dertien;vijfentwintig;zevenentwintig;twee;tweeëndertig;drieëndertig
137;achttien;zevenentwintig;veertien;eenendertig;drieëntwintig;eenentwintig;achtentwintig;twaalf;negentien;zeventien;twintig;zesendertig;één;twee;tweeëndertig;tien
138;eenentwintig;twaalf;dertig;zesentwintig;zesendertig;vierendertig;elf;drieëndertig;tweeëntwintig;achttien;zeven;vijftien;vier;negentien;acht;vijfentwintig
139;dertig;tweeëntwintig;tweeëndertig;zesendertig;twaalf;achtentwintig;veertien;tien;zevenentwintig;zeven;vijfendertig;zesentwintig;vijftien;vierendertig;vijf;drieëntwintig
140;vijfendertig;elf;drie;tweeëndertig;twee;twaalf;vierentwintig;dertien;vijftien;eenendertig;negenentwintig;zeventien;dertig;één;zestien;tweeëntwintig
141;acht;twee;dertien;negenentwintig;zeven;vier;eenentwintig;vijfentwintig;dertig;vierentwintig;elf;zes;vijfendertig;vijftien;tweeëntwintig;veertien
142;zesendertig;dertien;tien;vijf;één;zestien;zesentwintig;elf;vier;vijfentwintig;zeventien;negentien;twaalf;zevenentwintig;negen;vierentwintig
143;acht;drieëntwintig;achttien;vijf;één;drieëndertig;tien;negenentwintig;vijftien;elf;negentien;zestien;vierendertig;negen;twaalf;zeven
144;vijftien;vierentwintig;achtentwintig;drieëndertig;drieëntwintig;zes;dertien;negenentwintig;zesendertig;vier;vijfentwintig;drie;negen;zesentwintig;vierendertig;zeventien
145;zesentwintig;twee;achttien;negenentwintig;zeven;tien;zevenentwintig;drieëndertig;eenendertig;drie;één;veertien;achtentwintig;vier;vijfentwintig;tweeëndertig
146;drieëntwintig;drie;tweeëntwintig;één;vijf;zesendertig;zes;zeven;vijfentwintig;achttien;acht;twintig;zestien;negen;dertien;vierendertig
147;negen;vijf;veertien;drieëndertig;tweeëntwintig;vierentwintig;negenentwintig;vier;tweeëndertig;negentien;acht;dertig;elf;eenentwintig;twintig;vijftien
148;twee;tien;elf;zes;zestien;achttien;zesentwintig;zevenentwintig;zeventien;eenentwintig;twaalf;vijfendertig;negentien;achtentwintig;acht;dertig
149;eenendertig;vier;tweeëntwintig;drieëntwintig;twintig;zevenentwintig;vijfendertig;vierentwintig;twaalf;zestien;zesendertig;tweeëndertig;dertien;achtentwintig;één;zesentwintig
150;vijfendertig;zeven;drieëntwintig;vijfentwintig;tweeëndertig;zevenentwintig;twee;negen;eenendertig;zeventien;zestien;drie;zesendertig;twaalf;vijf;dertig
151;drieëntwintig;veertien;zeven;zeventien;drieëndertig;tweeëndertig;drie;eenendertig;twaalf;tien;tweeëntwintig;vierendertig;zes;eenentwintig;elf;zestien
152;zesentwintig;vierentwintig;tweeëndertig;eenendertig;één;vierendertig;vier;veertien;twintig;twee;achtentwintig;vijftien;vijfendertig;zes;negenentwintig;zeven
153;vijftien;negenentwintig;drieëndertig;negen;zesendertig;veertien;eenentwintig;vierentwintig;dertien;vijf;vijfentwintig;negentien;achttien;achtentwintig;twee;zes
154;dertien;acht;negen;vijfendertig;vijftien;drieëntwintig;drieëndertig;dertig;eenentwintig;zes;negentien;tien;zeventien;elf;zeven;twintig
155;negen;acht;vier;vijfentwintig;zeventien;drie;drieëndertig;vijf;zesentwintig;twee;tweeëntwintig;twintig;eenendertig;zestien;dertig;vierendertig
156;tweeëndertig;dertig;drie;zesendertig;één;zesentwintig;negentien;veertien;vierendertig;vier;drieëndertig;drieëntwintig;negenentwintig;twaalf;zevenentwintig;vijfendertig
157;veertien;tweeëntwintig;vijfentwintig;vijftien;zestien;negentien;elf;eenentwintig;tien;één;zes;acht;vierentwintig;zevenentwintig;tweeëndertig;achttien
158;tweeëntwintig;twee;achttien;negenentwintig;dertien;twintig;drieëndertig;tien;zestien;negen;zesendertig;zes;vier;drie;eenentwintig;vijf
159;vijfentwintig;één;vijf;vijfendertig;tien;elf;dertien;zeven;achttien;achtentwintig;vierendertig;zeventien;acht;negenentwintig;drie;negentien
160;tien;vijf;zevenentwintig;zesentwintig;veertien;eenendertig;acht;twintig;vierentwintig;vier;twaalf;zesendertig;vijftien;negenentwintig;zeventien;vierendertig
161;twee;drieëndertig;zevenentwintig;vier;vierendertig;veertien;drieëntwintig;vijfendertig;achtentwintig;elf;zesendertig;vierentwintig;acht;dertig;zestien;vijfentwintig
162;dertien;dertig;negen;negentien;vijf;twee;vierendertig;vijfentwintig;achtentwintig;zesentwintig;eenentwintig;zeventien;negenentwintig;twaalf;eenendertig;elf
163;één;zevenentwintig;tweeëntwintig;drie;vierentwintig;zes;eenendertig;vierendertig;negentien;eenentwintig;negenentwintig;vijfendertig;zeven;drieëntwintig;vijftien;zestien
164;vier;veertien;achtentwintig;negen;zesendertig;zes;dertig;drie;tweeëndertig;eenendertig;negenentwintig;vijfentwintig;eenentwintig;zeventien;tweeëntwintig;twintig
165;zevenentwintig;tweeëndertig;zesentwintig;negen;drieëntwintig;twee;zes;vijfendertig;zeventien;dertien;tien;veertien;vijf;vijftien;achttien;twintig
166;zesentwintig;drie;drieëntwintig;veertien;zeven;vierentwintig;achttien;negen;elf;achtentwintig;zevenentwintig;eenendertig;vijftien;zesendertig;acht;één
167;dertig;twee;dertien;vijf;tweeëntwintig;twintig;vijftien;twaalf;veertien;drieëndertig;vierentwintig;negentien;één;zesentwintig;eenendertig;vier
168;twaalf;acht;dertien;tien;eenentwintig;negenentwintig;zes;zeven;tweeëntwintig;twintig;elf;vierendertig;achtentwintig;tweeëndertig;achttien;zestien
169;zeventien;negentien;tweeëndertig;dertig;zevenentwintig;achttien;zeven;drieëndertig;achtentwintig;eenendertig;negen;drieëntwintig;drie;tien;vijfendertig;vierentwintig
170;vierendertig;twee;twintig;dertien;vijfendertig;negentien;zestien;acht;vier;elf;één;dertig;negen;tweeëntwintig;twaalf;vijfentwintig
171;negentien;dertien;drieëndertig;zes;vijfentwintig;zeventien;tien;vijf;één;twintig;drieëntwintig;twaalf;elf;eenendertig;negen;negenentwintig
172;negentien;vierendertig;eenentwintig;tweeëndertig;drieëndertig;twee;vijf;vijftien;drieëntwintig;vijfendertig;zesentwintig;negenentwintig;zeven;veertien;dertien;zesendertig
173;zevenentwintig;vierendertig;achtentwintig;zes;veertien;drieëndertig;tweeëntwintig;tweeëndertig;zeventien;drieëntwintig;vijfentwintig;achttien;twintig;vierentwintig;tien;zesentwintig
174;zevenentwintig;zeven;acht;tweeëndertig;negentien;dertig;vijfentwintig;vijfendertig;eenentwintig;zes;één;drieëndertig;zeventien;vijf;eenendertig;zesendertig
175;vijfendertig;zesendertig;één;acht;eenendertig;zestien;negen;veertien;elf;vier;negenentwintig;zeven;twintig;eenentwintig;vierentwintig;dertig
176;zes;achtentwintig;twintig;vijfentwintig;twee;acht;tweeëntwintig;drie;elf;vier;tien;tweeëndertig;vijftien;twaalf;zeven;zevenentwintig
177;elf;zestien;tien;twee;vijf;achttien;negen;eenentwintig;één;tweeëntwintig;achtentwintig;vier;twaalf;vijftien;zesentwintig;acht
178;dertig;achtentwintig;vijftien;dertien;eenendertig;vierendertig;zevenentwintig;zeven;eenentwintig;drie;zesentwintig;zesendertig;achttien;zes;vier;vierentwintig
179;achttien;tweeëndertig;tweeëntwintig;twintig;eenentwintig;negen;vijfendertig;zevenentwintig;vijfentwintig;twaalf;drie;zeventien;zestien;zesentwintig;drieëntwintig;dertien
180;zesendertig;drieëndertig;vijftien;vier;twee;drieëntwintig;elf;twintig;vijf;één;achttien;drie;veertien;vierentwintig;zestien;tien
181;één;negentien;tweeëntwintig;zes;vijfentwintig;drieëntwintig;acht;vier;drie;zeventien;negenentwintig;eenendertig;vijftien;vierendertig;veertien;vijf
182;negentien;tweeëndertig;twaalf;één;negenentwintig;vierentwintig;vijfendertig;achttien;zesentwintig;dertien;zestien;zesendertig;vijfentwintig;eenentwintig;veertien;eenendertig
183;drie;zeventien;vierendertig;twaalf;zesendertig;achtentwintig;tweeëndertig;tweeëntwintig;dertien;negentien;dertig;elf;acht;drieëndertig;negenentwintig;vier
184;zevenentwintig;twaalf;vierendertig;vijfendertig;twee;tien;vijf;tweeëndertig;negenentwintig;elf;zesentwintig;drieëndertig;vijftien;vierentwintig;drieëntwintig;twintig
185;vijfentwintig;zes;twintig;achttien;drieëndertig;tweeëndertig;dertig;tien;eenentwintig;negen;vijf;zeven;veertien;vijfendertig;eenendertig;tweeëntwintig
186;zesendertig;zestien;zevenentwintig;dertien;achtentwintig;zeventien;drieëntwintig;twaalf;drie;acht;negentien;één;dertig;vijfendertig;zeven;negenentwintig
187;achtentwintig;zes;elf;zeventien;vijfendertig;veertien;achttien;vierentwintig;zesendertig;zestien;twaalf;tweeëntwintig;twee;dertig;vijfentwintig;één
188;dertien;tien;zesentwintig;vier;twee;elf;achtentwintig;dertig;vierentwintig;drie;eenendertig;zesendertig;vijfentwintig;zes;tweeëndertig;negen
189;dertig;tweeëntwintig;eenentwintig;zevenentwintig;vierendertig;tien;drieëntwintig;acht;zeven;vijftien;achttien;drie;negentien;dertien;vierentwintig;negen
190;vierentwintig;zes;zeventien;achtentwintig;drieëndertig;zestien;twee;zeven;veertien;één;dertien;negenentwintig;zesendertig;vierendertig;vijfendertig;negen
191;zevenentwintig;vijfendertig;drieëntwintig;twaalf;veertien;zesentwintig;dertig;vijftien;zestien;acht;twee;zeven;twintig;eenendertig;tien;drieëndertig
192;drieëndertig;negenentwintig;twintig;zes;twaalf;eenendertig;achtentwintig;zeventien;veertien;vierendertig;achttien;vijftien;acht;zestien;negentien;drie
193;negentien;dertien;vierendertig;veertien;acht;achttien;elf;vijf;zesentwintig;zes;vijftien;vijfentwintig;twee;zeven;eenentwintig;zevenentwintig
194;tien;drie;negen;vier;vierentwintig;eenentwintig;tweeëntwintig;één;drieëntwintig;vijfendertig;achtentwintig;tweeëndertig;negentien;drieëndertig;elf;zesentwintig
195;één;drieëntwintig;vijf;tien;zestien;zeventien;tweeëntwintig;eenendertig;vier;zesendertig;tweeëndertig;dertig;vijftien;achttien;negen;elf
196;dertig;negenentwintig;vijf;elf;zeven;drieëntwintig;vierentwintig;eenentwintig;één;vierendertig;twintig;vijfentwintig;zesendertig;zes;twee;tweeëndertig
197;vijf;drieëntwintig;eenendertig;tweeëntwintig;vierendertig;achttien;twintig;zeventien;negentien;twaalf;zesentwintig;zevenentwintig;negenentwintig;drieëndertig;dertig;vier
198;tien;veertien;drieëndertig;zesentwintig;vier;dertien;drie;tweeëntwintig;vijftien;achttien;vierendertig;vierentwintig;zevenentwintig;zeventien;twaalf;vijfendertig
199;drieëntwintig;vijftien;achtentwintig;zesendertig;negenentwintig;tweeëntwintig;zesentwintig;zestien;twaalf;vierentwintig;achttien;veertien;twee;vijfentwintig;acht;zeven
200;achtentwintig;tweeëntwintig;negen;negentien;eenendertig;negenentwintig;vijf;zeven;zestien;eenentwintig;drieëntwintig;vierentwintig;tien;één;zeventien;vier
`
};
