var THEMA = {
  titel: 'Halloweenbingo',
  groet: 'Griezelig veel plezier!',
  opslag: 'halloweenbingo-noyens-v1',   // sleutel waaronder het lopende spel bewaard wordt; uniek per thema
  icoon: '🎃',                          // op de trekknop
  effect: {tekens: ['🦇', '👻'], omhoog: true},
  kleuren: {
    'hoofd': '#d95f0e', 'hoofd-donker': '#94400a', 'hoofd-licht': '#fff4ea',
    'accent': '#6a3d9a', 'accent-licht': '#f5effc',
    'markeer': '#f6bd28',
    'achter-1': '#5b3590', 'achter-2': '#33185c', 'achter-3': '#150828'
  },
  vakKleuren: ['#e0701a', '#6a3d9a', '#4d8f3a'],
  confetti: ['#f28c28', '#7b4bb3', '#8fce4a', '#f6bd28', '#2b2b2b', '#ffffff'],
  print: {rand: '✦', hoeken: ['pompoen', 'spook']},

  // 36 symbolen, getekend in een vlak van 100 x 100
  symbolen: [
    ['pompoen', '<path d="M46,28 Q44,14 54,8 L61,13 Q54,18 56,28 Z" fill="#4c9f45"/><ellipse cx="26" cy="57" rx="18" ry="28" fill="#e8761a"/><ellipse cx="74" cy="57" rx="18" ry="28" fill="#e8761a"/><ellipse cx="38" cy="57" rx="18" ry="31" fill="#f28c28"/><ellipse cx="62" cy="57" rx="18" ry="31" fill="#f28c28"/><ellipse cx="50" cy="57" rx="15" ry="31" fill="#f9a13c"/><path d="M26,50 L36,38 L43,51 Z M74,50 L64,38 L57,51 Z M46,60 L50,53 L54,60 Z" fill="#2b2b2b"/><path d="M22,62 L32,66 L36,62 L42,69 L48,65 L54,69 L60,65 L66,67 L70,63 L78,62 Q70,82 50,82 Q30,82 22,62 Z" fill="#2b2b2b"/><path d="M40,75 Q50,79 60,75" stroke="#f6bd28" stroke-width="3" fill="none"/>'],
    ['spook', '<path d="M22,86 L22,44 C22,0 78,0 78,44 L78,86 L69,78 L59,88 L50,78 L41,88 L31,78 Z" fill="#fff"/><path d="M22,48 Q8,46 8,58 Q14,64 22,60 M78,48 Q92,46 92,58 Q86,64 78,60" fill="#fff"/><ellipse cx="40" cy="38" rx="5" ry="7" fill="#2b2b2b"/><ellipse cx="60" cy="38" rx="5" ry="7" fill="#2b2b2b"/><ellipse cx="50" cy="55" rx="6" ry="8" fill="#2b2b2b"/><g fill="#f9b8d2" stroke="none"><circle cx="31" cy="49" r="4"/><circle cx="69" cy="49" r="4"/></g>'],
    ['vleermuis', '<path d="M40,46 Q28,22 4,28 Q12,40 8,58 Q18,52 24,62 Q32,56 40,68 L60,68 Q68,56 76,62 Q82,52 92,58 Q88,40 96,28 Q72,22 60,46 Z" fill="#6a3d9a"/><path d="M38,40 L34,20 L46,30 L54,30 L66,20 L62,40 Z" fill="#4d2c78"/><ellipse cx="50" cy="52" rx="16" ry="23" fill="#4d2c78"/><circle cx="43" cy="46" r="5" fill="#f6bd28"/><circle cx="57" cy="46" r="5" fill="#f6bd28"/><circle cx="44" cy="46" r="2" fill="#2b2b2b" stroke="none"/><circle cx="56" cy="46" r="2" fill="#2b2b2b" stroke="none"/><path d="M42,57 Q50,63 58,57" fill="none" stroke="#fff" stroke-width="2"/><path d="M44,59 L46,65 L48,60 Z M52,60 L54,65 L56,59 Z" fill="#fff" stroke="none"/>'],
    ['heks', '<path d="M24,46 Q14,72 20,90 L80,90 Q86,72 76,46 Z" fill="#e8761a"/><path d="M30,42 L70,42 Q74,66 62,78 L50,86 L38,78 Q26,66 30,42 Z" fill="#9ccf5a"/><path d="M12,42 Q50,54 88,42 Q80,34 68,34 L58,14 L66,6 Q50,2 42,14 L32,34 Q20,34 12,42 Z" fill="#4d2c78"/><path d="M32,34 Q50,42 68,34 L65,27 Q50,34 35,27 Z" fill="#f6bd28"/><circle cx="41" cy="55" r="3.5" fill="#2b2b2b"/><circle cx="59" cy="55" r="3.5" fill="#2b2b2b"/><path d="M50,54 L56,67 L48,67" fill="#83b843"/><circle cx="62" cy="68" r="2" fill="#4d7a25" stroke="none"/><path d="M41,73 Q50,79 60,72" fill="none"/>'],
    ['heksenhoed', '<path d="M6,76 Q24,64 32,64 L44,24 Q50,8 74,12 L64,22 L70,64 Q80,66 94,76 Q50,96 6,76 Z" fill="#4d2c78"/><path d="M32,64 Q50,74 70,64 L68,51 Q50,60 36,51 Z" fill="#f28c28"/><rect x="44" y="54" width="14" height="14" rx="2" fill="none" stroke-width="7"/><rect x="44" y="54" width="14" height="14" rx="2" fill="none" stroke="#f6bd28" stroke-width="3.5"/><path d="M46,32 L55,36" fill="none" stroke-width="2"/>'],
    ['heksenketel', '<path d="M26,80 L20,92 M74,80 L80,92" stroke-width="6"/><path d="M20,42 Q4,86 50,88 Q96,86 80,42 Z" fill="#4a4a55"/><path d="M20,40 C18,28 30,26 34,30 C36,18 50,18 53,27 C62,18 76,26 74,32 Q82,34 80,40 L74,46 L74,58 Q70,64 66,57 L66,48 L36,48 L36,54 Q31,60 27,53 L27,46 Z" fill="#8fce4a"/><rect x="13" y="38" width="74" height="9" rx="4.5" fill="#33333d"/><g fill="#b8e87a" stroke-width="2"><circle cx="40" cy="14" r="6"/><circle cx="60" cy="10" r="4"/><circle cx="70" cy="18" r="3"/></g><path d="M26,60 Q26,72 36,78" fill="none" stroke="#8a8a98" stroke-width="4"/>'],
    ['bezem', '<path d="M90,8 L44,56" stroke-width="9"/><path d="M90,8 L44,56" stroke="#a8713e" stroke-width="4.5"/><path d="M36,46 L54,64 Q46,84 20,94 L18,86 L10,88 L12,78 L5,78 Q16,54 36,46 Z" fill="#e0b040"/><path d="M36,58 L16,80 M42,64 L24,86" fill="none" stroke-width="2"/><path d="M34,45 L55,66" stroke-width="9"/><path d="M34,45 L55,66" stroke="#d62839" stroke-width="4.5"/>'],
    ['zwarte kat', '<path d="M70,84 Q94,82 88,60 Q84,48 92,40" fill="none" stroke-width="8"/><path d="M32,90 Q26,60 40,52 L62,52 Q78,64 74,90 Z" fill="#33333d"/><path d="M24,38 L20,8 L38,20 L60,20 L78,8 L74,38 Q72,60 49,60 Q26,60 24,38 Z" fill="#33333d"/><path d="M26,16 L28,26 L34,22 Z M72,16 L70,26 L64,22 Z" fill="#f9a8c9" stroke="none"/><ellipse cx="38" cy="36" rx="7" ry="6" fill="#c8e650"/><ellipse cx="60" cy="36" rx="7" ry="6" fill="#c8e650"/><path d="M38,32 L38,40 M60,32 L60,40" stroke-width="3"/><path d="M46,45 L52,45 L49,49 Z" fill="#f9a8c9" stroke="none"/><path d="M34,48 L14,45 M34,52 L15,56 M64,48 L84,45 M64,52 L83,56" stroke="#8a8a98" stroke-width="1.6"/><path d="M48,74 L48,89 M59,74 L59,89" stroke="#8a8a98" stroke-width="1.6"/>'],
    ['spin', '<path d="M50,2 L50,40" stroke-width="2"/><g fill="none" stroke-width="4"><path d="M34,50 Q18,30 10,46 M32,58 Q14,48 6,64 M32,66 Q16,66 10,82 M38,74 Q26,80 26,94 M66,50 Q82,30 90,46 M68,58 Q86,48 94,64 M68,66 Q84,66 90,82 M62,74 Q74,80 74,94"/></g><circle cx="50" cy="60" r="23" fill="#4d2c78"/><circle cx="42" cy="55" r="7" fill="#fff"/><circle cx="58" cy="55" r="7" fill="#fff"/><circle cx="43" cy="57" r="3" fill="#2b2b2b"/><circle cx="57" cy="57" r="3" fill="#2b2b2b"/><path d="M41,69 Q50,76 59,69" fill="none" stroke="#fff"/><path d="M45,71 L47,76 L49,72 Z M51,72 L53,76 L55,71 Z" fill="#fff" stroke="none"/>'],
    ['spinnenweb', '<circle cx="50" cy="50" r="44" fill="#ece4f7" stroke="none"/><g fill="none" stroke-width="2.2"><path d="M50,4 L50,96 M4,50 L96,50 M17,17 L83,83 M83,17 L17,83"/><path d="M50,38 Q53,43 58,42 Q57,47 62,50 Q57,53 58,58 Q53,57 50,62 Q47,57 42,58 Q43,53 38,50 Q43,47 42,42 Q47,43 50,38 Z"/><path d="M50,24 Q56,34 68,32 Q66,44 76,50 Q66,56 68,68 Q56,66 50,76 Q44,66 32,68 Q34,56 24,50 Q34,44 32,32 Q44,34 50,24 Z"/><path d="M50,9 Q59,24 79,21 Q76,41 91,50 Q76,59 79,79 Q59,76 50,91 Q41,76 21,79 Q24,59 9,50 Q24,41 21,21 Q41,24 50,9 Z"/></g><ellipse cx="67" cy="63" rx="6" ry="7" fill="#d62839"/><path d="M61,60 L55,57 M61,65 L55,68 M73,60 L79,57 M73,65 L79,68" stroke-width="2"/>'],
    ['skelet', '<g fill="none" stroke-width="8"><path d="M50,44 L50,68 M30,46 L70,46 M30,46 L20,62 L26,74 M70,46 L80,62 L74,74 M42,70 L38,92 M58,70 L62,92"/></g><g fill="none" stroke="#fff" stroke-width="4"><path d="M50,44 L50,68 M30,46 L70,46 M30,46 L20,62 L26,74 M70,46 L80,62 L74,74 M42,70 L38,92 M58,70 L62,92"/></g><g stroke-width="7"><path d="M38,54 L62,54 M40,62 L60,62"/></g><g stroke="#fff" stroke-width="3.5"><path d="M38,54 L62,54 M40,62 L60,62"/></g><path d="M38,68 L62,68 L58,77 L42,77 Z" fill="#fff"/><path d="M31,20 C31,0 69,0 69,20 Q69,28 62,31 L62,40 L38,40 L38,31 Q31,28 31,20 Z" fill="#fff"/><circle cx="42" cy="20" r="5" fill="#2b2b2b"/><circle cx="58" cy="20" r="5" fill="#2b2b2b"/><path d="M46,33 L46,39 M50,33 L50,39 M54,33 L54,39" stroke-width="1.8"/>'],
    ['doodshoofd', '<path d="M14,44 C14,0 86,0 86,44 Q86,60 72,66 L72,88 L28,88 L28,66 Q14,60 14,44 Z" fill="#f4efe2"/><circle cx="34" cy="44" r="11" fill="#2b2b2b"/><circle cx="66" cy="44" r="11" fill="#2b2b2b"/><path d="M50,55 L56,66 L44,66 Z" fill="#2b2b2b"/><path d="M39,75 L39,88 M50,75 L50,88 M61,75 L61,88 M28,75 L72,75"/><path d="M58,10 L62,18 L57,23 L61,29" fill="none" stroke-width="2"/>'],
    ['bot', '<g transform="rotate(-40 50 50)"><path d="M24,42 C14,24 -2,34 6,50 C-2,66 14,76 24,58 L76,58 C86,76 102,66 94,50 C102,34 86,24 76,42 Z" fill="#f4efe2"/><path d="M34,49 L58,49" stroke="#fff" stroke-width="4"/></g>'],
    ['mummie', '<path d="M22,90 L22,42 C22,2 78,2 78,42 L78,90 Z" fill="#efe6cf"/><path d="M26,34 Q50,28 74,34 L76,48 Q50,54 24,48 Z" fill="#3b342a"/><circle cx="39" cy="41" r="6" fill="#fff"/><circle cx="61" cy="41" r="6" fill="#fff"/><circle cx="40" cy="42" r="2.5" fill="#2b2b2b"/><circle cx="60" cy="42" r="2.5" fill="#2b2b2b"/><path d="M29,24 L66,14 M34,15 L74,28 M22,58 L78,52 M22,64 L78,72 M22,80 L78,66 M22,82 L70,90" fill="none" stroke-width="2"/><path d="M78,60 Q90,62 88,74 L94,80" fill="none" stroke-width="6"/><path d="M78,60 Q90,62 88,74 L94,80" fill="none" stroke="#efe6cf" stroke-width="2.5"/>'],
    ['vampier', '<path d="M50,74 L10,50 Q6,76 16,92 L84,92 Q94,76 90,50 Z" fill="#d62839"/><path d="M20,42 L10,32 L22,32 Z M80,42 L90,32 L78,32 Z" fill="#e3e6ee"/><path d="M22,28 L78,28 Q80,62 50,76 Q20,62 22,28 Z" fill="#e3e6ee"/><path d="M20,40 C14,2 86,2 80,40 Q74,30 66,28 L50,40 L34,28 Q26,30 20,40 Z" fill="#2b2b2b"/><circle cx="39" cy="45" r="4" fill="#d62839"/><circle cx="61" cy="45" r="4" fill="#d62839"/><path d="M38,58 Q50,64 62,58" fill="none"/><path d="M42,60 L44,68 L47,61 Z M53,61 L56,68 L58,60 Z" fill="#fff" stroke-width="1.6"/><path d="M50,82 L38,76 L38,90 Z M50,82 L62,76 L62,90 Z" fill="#2b2b2b"/>'],
    ['monster', '<rect x="8" y="56" width="14" height="9" rx="2" fill="#a3aebc"/><rect x="78" y="56" width="14" height="9" rx="2" fill="#a3aebc"/><path d="M22,20 L78,20 L78,76 Q78,90 64,90 L36,90 Q22,90 22,76 Z" fill="#8cc152"/><path d="M20,34 L20,14 Q20,10 24,10 L76,10 Q80,10 80,14 L80,34 L72,27 L65,35 L57,27 L50,35 L43,27 L35,35 L28,27 Z" fill="#2b2b2b"/><path d="M29,43 L71,43" stroke-width="5"/><circle cx="38" cy="52" r="6.5" fill="#fff"/><circle cx="62" cy="52" r="6.5" fill="#fff"/><circle cx="38" cy="53" r="2.5" fill="#2b2b2b"/><circle cx="62" cy="53" r="2.5" fill="#2b2b2b"/><path d="M36,74 L64,74 M42,71 L42,77 M50,71 L50,77 M58,71 L58,77" stroke-width="2.2"/><path d="M66,62 L74,68 M72,61 L68,69" stroke-width="1.8"/>'],
    ['zombie', '<path d="M18,92 Q20,74 40,72 L60,72 Q80,74 82,92 Z" fill="#5b7fa8"/><path d="M40,73 L46,82 L50,75 L55,83 L60,73" fill="#9bbf8a"/><path d="M22,40 C22,6 78,6 78,40 Q78,74 50,76 Q22,74 22,40 Z" fill="#9bbf8a"/><path d="M26,24 L22,10 L34,14 L40,4 L48,12 L58,4 L62,14 L74,12 L73,25 Q50,14 26,24 Z" fill="#5a4030"/><circle cx="37" cy="40" r="9" fill="#fff"/><circle cx="63" cy="42" r="6" fill="#f6e05a"/><circle cx="39" cy="42" r="3" fill="#2b2b2b"/><circle cx="62" cy="42" r="2" fill="#2b2b2b"/><path d="M34,58 Q50,52 66,60 L62,67 Q50,62 38,66 Z" fill="#4d2230"/><path d="M42,57 L43,62 L47,56 M55,57 L56,62 L60,58" fill="#fff" stroke-width="1.5"/><path d="M60,24 L70,32 M67,23 L62,33" stroke="#b3304a" stroke-width="2.2"/>'],
    ['weerwolf', '<path d="M22,40 L16,6 L38,22 L62,22 L84,6 L78,40 L88,52 L78,56 L82,70 L70,70 L62,86 L50,92 L38,86 L30,70 L18,70 L22,56 L12,52 Z" fill="#7a6a62"/><path d="M23,16 L27,30 L34,25 Z M77,16 L73,30 L66,25 Z" fill="#c9a08e" stroke="none"/><path d="M50,46 Q64,50 66,66 Q62,82 50,84 Q38,82 34,66 Q36,50 50,46 Z" fill="#b8a598"/><path d="M30,40 L44,45 Q38,51 32,47 Z M70,40 L56,45 Q62,51 68,47 Z" fill="#f6bd28"/><path d="M43,54 L57,54 L50,61 Z" fill="#2b2b2b"/><path d="M38,68 Q50,72 62,68 Q60,79 50,79 Q40,79 38,68 Z" fill="#7d1f2b"/><path d="M41,69 L43,75 L46,70 Z M54,70 L57,75 L59,69 Z" fill="#fff" stroke-width="1.2"/>'],
    ['grafsteen', '<path d="M22,84 L22,42 C22,4 78,4 78,42 L78,84 Z" fill="#a9b0bb"/><path d="M50,24 L50,46 M42,31 L58,31" stroke-width="5"/><path d="M34,56 L66,56 M38,65 L62,65"/><path d="M70,22 L64,30 L70,36 L66,43" fill="none" stroke-width="2"/><path d="M6,88 Q10,76 16,84 Q20,72 27,83 Q33,74 38,84 L62,84 Q68,74 73,83 Q80,72 84,84 Q90,76 94,88 Z" fill="#4c9f45"/>'],
    ['doodskist', '<path d="M36,6 L64,6 L80,32 L66,94 L34,94 L20,32 Z" fill="#7a4a28"/><path d="M39,13 L61,13 L72,33 L61,87 L39,87 L28,33 Z" fill="#a8713e" stroke-width="2"/><path d="M50,24 L50,62 M38,36 L62,36" stroke-width="9"/><path d="M50,24 L50,62 M38,36 L62,36" stroke="#f6bd28" stroke-width="4.5"/>'],
    ['spookhuis', '<circle cx="78" cy="22" r="15" fill="#fbe36a"/><path d="M20,46 L62,46 L62,90 L20,90 Z M58,58 L84,58 L84,90 L58,90 Z" fill="#6a4a94"/><path d="M12,48 L28,20 L54,20 L70,48 Z M54,60 L62,44 L80,44 L90,60 Z" fill="#33254d"/><path d="M34,22 L34,8 L43,8 L43,22 Z" fill="#6a4a94"/><path d="M33,90 L33,74 Q41,64 49,74 L49,90 Z" fill="#33254d"/><g fill="#f6bd28"><rect x="26" y="53" width="10" height="11"/><rect x="46" y="53" width="10" height="11"/><rect x="68" y="66" width="10" height="12"/><circle cx="41" cy="35" r="6"/></g><path d="M31,53 L31,64 M51,53 L51,64 M73,66 L73,78 M41,29 L41,41 M35,35 L47,35" stroke-width="1.6"/><path d="M6,91 L94,91" stroke-width="4"/>'],
    ['volle maan', '<circle cx="50" cy="48" r="38" fill="#fbe58a"/><g fill="#ecca5c" stroke="none"><circle cx="36" cy="30" r="8"/><circle cx="64" cy="26" r="5"/><circle cx="70" cy="50" r="8"/><circle cx="30" cy="54" r="5"/></g><path d="M4,80 C2,68 16,66 20,72 C24,60 42,62 44,72 C54,68 60,78 54,84 L10,84 Q4,84 4,80 Z" fill="#8f84b5"/><path d="M66,72 Q62,62 52,64 Q56,70 54,76 Q60,74 63,79 L70,79 Q73,74 79,76 Q77,70 81,64 Q71,62 67,72 Z" fill="#33333d" stroke-width="1.5"/>'],
    ['uil', '<path d="M22,40 L18,10 L38,18 L62,18 L82,10 L78,40 Q84,86 50,88 Q16,86 22,40 Z" fill="#a8713e"/><path d="M22,48 Q10,66 26,80 Q34,66 30,52 Z M78,48 Q90,66 74,80 Q66,66 70,52 Z" fill="#7a4a28"/><path d="M36,60 Q50,54 64,60 Q66,82 50,84 Q34,82 36,60 Z" fill="#ecd0a0"/><path d="M42,66 L46,70 L50,66 L54,70 L58,66 M44,75 L47,78 L50,75 L53,78 L56,75" fill="none" stroke-width="1.8"/><circle cx="36" cy="38" r="14" fill="#fff3dc"/><circle cx="64" cy="38" r="14" fill="#fff3dc"/><circle cx="36" cy="38" r="8" fill="#f6bd28"/><circle cx="64" cy="38" r="8" fill="#f6bd28"/><circle cx="36" cy="38" r="3.5" fill="#2b2b2b"/><circle cx="64" cy="38" r="3.5" fill="#2b2b2b"/><path d="M45,46 L55,46 L50,56 Z" fill="#f28c28"/><path d="M8,90 L92,90" stroke-width="8"/><path d="M8,90 L92,90" stroke="#7a4a28" stroke-width="3.5"/><path d="M40,86 L40,93 M46,86 L46,93 M54,86 L54,93 M60,86 L60,93" stroke="#f28c28" stroke-width="3"/>'],
    ['raaf', '<path d="M50,78 L48,90 M60,78 L60,90" stroke-width="4"/><path d="M8,92 L92,92" stroke-width="7"/><path d="M8,92 L92,92" stroke="#8a5230" stroke-width="3"/><path d="M22,30 C24,10 50,8 54,28 C58,42 74,46 82,60 L96,82 L78,78 C66,84 48,84 38,74 C28,62 22,48 22,30 Z" fill="#3a3a4a"/><path d="M23,24 Q8,24 3,37 Q14,36 25,38 Z" fill="#8a8a98"/><circle cx="35" cy="26" r="4.5" fill="#f6bd28"/><circle cx="35" cy="26" r="1.8" fill="#2b2b2b" stroke="none"/><path d="M46,48 Q62,48 80,72 Q58,76 48,64 Q44,56 46,48 Z" fill="#5a5a70"/><path d="M56,60 L64,66 M54,53 L66,60" stroke-width="2"/>'],
    ['snoepemmer', '<path d="M18,46 C18,-2 82,-2 82,46" fill="none" stroke-width="3.5"/><path d="M30,42 L22,28 L36,26 L42,40 Z" fill="#3fb6d9"/><circle cx="52" cy="32" r="11" fill="#d62839"/><path d="M44,27 Q52,32 60,27 M43,36 Q52,42 61,36" fill="none" stroke="#fff" stroke-width="3"/><path d="M64,42 L70,22 L82,30 L76,44 Z" fill="#8fce4a"/><path d="M14,44 L86,44 Q88,90 66,90 L34,90 Q12,90 14,44 Z" fill="#f28c28"/><rect x="11" y="40" width="78" height="9" rx="4.5" fill="#e8761a"/><path d="M28,64 L35,54 L42,64 Z M58,64 L65,54 L72,64 Z" fill="#2b2b2b"/><path d="M28,70 L38,73 L42,70 L50,75 L58,70 L62,73 L72,70 Q66,84 50,84 Q34,84 28,70 Z" fill="#2b2b2b"/>'],
    ['snoepmaïs', '<path d="M50,8 Q58,8 63,20 L88,76 Q92,90 78,90 L22,90 Q8,90 12,76 L37,20 Q42,8 50,8 Z" fill="#f28c28"/><path d="M50,8 Q58,8 63,20 L70,36 Q50,44 30,36 L37,20 Q42,8 50,8 Z" fill="#fff"/><path d="M18,63 Q50,74 82,63 L88,76 Q92,90 78,90 L22,90 Q8,90 12,76 Z" fill="#f6d02a"/><circle cx="41" cy="51" r="3.5" fill="#2b2b2b"/><circle cx="59" cy="51" r="3.5" fill="#2b2b2b"/><path d="M44,58 Q50,64 56,58" fill="none"/>'],
    ['lantaarn', '<path d="M36,22 C36,2 64,2 64,22" fill="none" stroke-width="3.5"/><path d="M24,34 L36,20 L64,20 L76,34 Z" fill="#4a4a55"/><rect x="28" y="34" width="44" height="46" fill="#fdeaa0"/><rect x="42" y="60" width="16" height="20" fill="#fff"/><path d="M50,40 Q60,52 50,60 Q40,52 50,40 Z" fill="#f28c28"/><path d="M28,34 L28,80 M72,34 L72,80" stroke-width="5"/><rect x="20" y="80" width="60" height="10" rx="2" fill="#4a4a55"/><path d="M8,44 L16,48 M6,60 L15,60 M92,44 L84,48 M94,60 L85,60" stroke="#f6bd28" stroke-width="4"/>'],
    ['toverdrank', '<path d="M41,24 L59,24 L59,44 L82,78 Q86,90 74,90 L26,90 Q14,90 18,78 L41,44 Z" fill="#e6f1f7"/><path d="M32,58 Q42,52 50,58 Q60,64 69,58 L82,78 Q86,90 74,90 L26,90 Q14,90 18,78 Z" fill="#8a4fc4"/><rect x="37" y="20" width="26" height="8" rx="3" fill="#e6f1f7"/><path d="M41,20 L43,8 L57,8 L59,20 Z" fill="#b87333"/><g fill="#c9a2f0" stroke-width="1.8"><circle cx="38" cy="74" r="5"/><circle cx="54" cy="80" r="4"/><circle cx="62" cy="69" r="3.5"/></g><path d="M80,30 L80,42 M74,36 L86,36 M20,28 L20,38 M15,33 L25,33" stroke="#f6bd28" stroke-width="3.5"/>'],
    ['oogbal', '<path d="M30,76 Q24,86 30,94 M46,84 Q44,92 50,97 M62,82 Q66,90 62,96" fill="none" stroke="#d62839" stroke-width="5"/><circle cx="50" cy="46" r="38" fill="#fff"/><path d="M14,40 L26,42 L30,36 M26,42 L30,48 M20,66 L30,62 L32,68 M84,32 L74,36 L70,30 M86,58 L76,57 L72,63 M46,83 L48,74 M38,11 L42,19 L38,23" fill="none" stroke="#d62839" stroke-width="2.2"/><circle cx="50" cy="46" r="19" fill="#5fb04a"/><circle cx="50" cy="46" r="10" fill="#2b2b2b"/><circle cx="44" cy="39" r="4.5" fill="#fff" stroke="none"/>'],
    ['kandelaar', '<path d="M50,44 L50,82 M20,50 Q20,68 50,68 Q80,68 80,50" fill="none" stroke-width="9"/><path d="M50,44 L50,82 M20,50 Q20,68 50,68 Q80,68 80,50" fill="none" stroke="#8d99a8" stroke-width="4.5"/><path d="M30,90 Q32,80 50,80 Q68,80 70,90 Z" fill="#8d99a8"/><g fill="#f4efe2"><rect x="14" y="30" width="12" height="20"/><rect x="44" y="24" width="12" height="22"/><rect x="74" y="30" width="12" height="20"/></g><g fill="#8d99a8"><rect x="10" y="48" width="20" height="6" rx="2"/><rect x="40" y="44" width="20" height="6" rx="2"/><rect x="70" y="48" width="20" height="6" rx="2"/></g><g fill="#f6bd28"><path d="M20,11 Q28,23 20,28 Q12,23 20,11 Z"/><path d="M50,5 Q58,17 50,22 Q42,17 50,5 Z"/><path d="M80,11 Q88,23 80,28 Q72,23 80,11 Z"/></g>'],
    ['kale boom', '<path d="M40,90 Q46,72 42,58 L20,44 L10,46 M24,46 L18,30 M42,60 L40,38 L28,22 L28,10 M40,38 L50,22 L48,8 M56,60 L62,42 L78,34 L90,38 M66,40 L68,22 L78,12 M56,58 L52,44" fill="none" stroke-width="6"/><path d="M34,92 Q44,78 40,56 L48,50 L60,54 Q54,76 68,92 Z" fill="#5a4030"/><ellipse cx="50" cy="70" rx="4.5" ry="6.5" fill="#2b2b2b"/><path d="M10,92 L90,92" stroke-width="4"/><path d="M84,56 Q80,50 74,52 Q77,55 76,59 Q80,58 82,61 L86,61 Q88,58 92,59 Q91,55 94,52 Q88,50 84,56 Z" fill="#6a3d9a" stroke-width="1.5"/>'],
    ['rat', '<path d="M78,72 Q98,74 92,56 Q88,46 96,38" fill="none" stroke-width="6"/><path d="M78,72 Q98,74 92,56 Q88,46 96,38" fill="none" stroke="#f3b0bd" stroke-width="2.5"/><path d="M6,66 Q18,44 38,42 Q62,28 78,48 Q88,66 80,80 L24,80 Q8,78 6,66 Z" fill="#8a8a98"/><circle cx="38" cy="38" r="11" fill="#8a8a98"/><circle cx="38" cy="38" r="6" fill="#f3b0bd" stroke-width="1.6"/><circle cx="24" cy="58" r="3.5" fill="#d62839"/><circle cx="7" cy="66" r="4" fill="#f3b0bd"/><path d="M14,70 L4,80 M18,72 L12,84" stroke-width="1.6"/><path d="M34,80 L28,86 M44,80 L40,86 M68,80 L64,86 M76,80 L74,86" stroke-width="4"/><path d="M56,64 Q62,52 74,58" fill="none" stroke-width="2"/>'],
    ['gifappel', '<path d="M50,30 Q48,16 56,8" fill="none" stroke-width="5"/><path d="M56,20 Q68,6 82,14 Q74,28 56,20 Z" fill="#5fbf5a"/><path d="M50,30 C34,18 12,28 14,54 C16,78 34,94 50,88 C66,94 84,78 86,54 C88,28 66,18 50,30 Z" fill="#d62839"/><path d="M50,30 C34,18 12,28 14,52 L14,56 Q19,62 24,56 L24,64 Q30,72 35,62 L35,52 Q42,48 45,56 L45,68 Q50,76 56,68 L56,54 Q62,48 66,56 Q72,64 76,56 L77,50 Q82,54 86,50 C86,28 66,18 50,30 Z" fill="#8fce4a"/><circle cx="40" cy="38" r="4" fill="#2b2b2b"/><circle cx="60" cy="38" r="4" fill="#2b2b2b"/><path d="M47,45 L53,45" stroke-width="3"/>'],
    ['toverstaf', '<path d="M14,90 L58,42" stroke-width="10"/><path d="M14,90 L58,42" stroke="#7a4a28" stroke-width="5.5"/><path d="M14,90 L22,81" stroke="#f6bd28" stroke-width="5.5"/><path d="M64,10 L70,26 L88,28 L75,40 L79,58 L64,48 L48,57 L53,39 L40,28 L58,26 Z" fill="#f6bd28"/><path d="M24,22 L24,34 M18,28 L30,28 M84,70 L84,82 M78,76 L90,76" stroke="#8a4fc4" stroke-width="4"/><g fill="#8fce4a" stroke-width="1.6"><circle cx="36" cy="14" r="4"/><circle cx="64" cy="74" r="4"/><circle cx="92" cy="54" r="3"/></g>'],
    ['kristallen bol', '<path d="M22,90 L30,70 L70,70 L78,90 Z" fill="#f6bd28"/><path d="M24,84 L76,84" stroke-width="2"/><circle cx="50" cy="42" r="34" fill="#b79be0"/><path d="M20,52 Q34,40 46,52 Q58,64 80,50 Q74,75 50,76 Q26,75 20,52 Z" fill="#8a5cc4" stroke="none"/><path d="M50,24 L54,34 L65,35 L57,42 L60,53 L50,47 L40,53 L43,42 L35,35 L46,34 Z" fill="#fff3a8" stroke-width="1.8"/><path d="M25,38 Q27,24 38,18" fill="none" stroke="#fff" stroke-width="4"/><circle cx="50" cy="42" r="34" fill="none"/>'],
    ['zombiehand', '<path d="M36,86 L36,62 L22,48 Q17,40 25,38 L37,47 L34,22 Q35,14 42,20 L47,40 L48,12 Q53,5 58,12 L58,40 L65,19 Q72,14 73,22 L68,46 L77,35 Q85,33 83,42 L68,68 L66,86 Z" fill="#9bc46a"/><path d="M44,56 L54,60 M46,52 L44,61 M52,54 L50,63" stroke="#4d7a25" stroke-width="2.2"/><path d="M36,17 L41,21 M50,10 L56,10 M67,18 L72,20" stroke="#4d2c78" stroke-width="4"/><path d="M6,92 Q12,78 26,80 Q34,72 42,80 Q52,74 60,80 Q70,72 78,81 Q90,80 94,92 Z" fill="#6b4a30"/>']
  ].map(([name, svg]) => ({name, svg: `<g stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${svg}</g>`})),

  // kaartnummer, dan 16 symbolen (rij per rij)
  kaarten: `
1;weerwolf;uil;oogbal;heksenhoed;kristallen bol;snoepmaïs;vampier;spin;kale boom;monster;zombie;lantaarn;kandelaar;zwarte kat;raaf;gifappel
2;pompoen;lantaarn;kristallen bol;kandelaar;kale boom;zombie;heksenhoed;rat;zwarte kat;weerwolf;snoepemmer;gifappel;spook;vleermuis;monster;volle maan
3;weerwolf;snoepemmer;skelet;grafsteen;bot;toverdrank;gifappel;heksenhoed;kandelaar;rat;mummie;kale boom;snoepmaïs;spookhuis;vampier;zombiehand
4;bot;kandelaar;monster;doodshoofd;zombie;snoepemmer;spook;uil;vampier;heksenketel;skelet;spookhuis;vleermuis;heks;kale boom;kristallen bol
5;snoepmaïs;bezem;raaf;pompoen;monster;vampier;oogbal;heksenketel;rat;uil;volle maan;weerwolf;doodshoofd;gifappel;spin;kristallen bol
6;spin;zombie;heks;volle maan;skelet;snoepemmer;monster;kandelaar;uil;bot;rat;toverstaf;snoepmaïs;weerwolf;lantaarn;heksenhoed
7;bezem;zombiehand;heksenhoed;uil;doodskist;gifappel;vleermuis;zombie;monster;volle maan;raaf;spook;zwarte kat;oogbal;weerwolf;spin
8;spin;oogbal;gifappel;heksenhoed;lantaarn;spookhuis;spook;bezem;zombiehand;bot;heks;vampier;spinnenweb;monster;uil;zwarte kat
9;doodshoofd;spookhuis;doodskist;heksenketel;zwarte kat;skelet;mummie;raaf;toverdrank;kandelaar;spinnenweb;pompoen;volle maan;snoepmaïs;gifappel;bot
10;volle maan;heksenketel;toverstaf;vleermuis;spin;doodshoofd;monster;heks;vampier;snoepemmer;grafsteen;zombiehand;kale boom;skelet;heksenhoed;spook
11;spook;bezem;toverdrank;grafsteen;rat;kandelaar;heksenhoed;spookhuis;bot;doodshoofd;kristallen bol;kale boom;skelet;vampier;spinnenweb;lantaarn
12;gifappel;pompoen;snoepmaïs;monster;vleermuis;grafsteen;bot;heksenhoed;spin;zombie;kristallen bol;raaf;heks;mummie;toverdrank;kandelaar
13;toverdrank;gifappel;kristallen bol;zombiehand;spookhuis;spook;raaf;pompoen;bezem;spinnenweb;vleermuis;doodskist;oogbal;grafsteen;zwarte kat;mummie
14;heksenketel;gifappel;pompoen;lantaarn;doodskist;kale boom;kristallen bol;zwarte kat;kandelaar;raaf;spook;rat;heksenhoed;toverstaf;grafsteen;uil
15;grafsteen;pompoen;zombie;snoepemmer;doodshoofd;snoepmaïs;volle maan;kristallen bol;kale boom;vleermuis;mummie;kandelaar;toverstaf;toverdrank;rat;heksenketel
16;heksenhoed;volle maan;snoepmaïs;lantaarn;doodskist;toverstaf;mummie;bezem;zombiehand;spinnenweb;toverdrank;oogbal;zwarte kat;weerwolf;gifappel;pompoen
17;snoepemmer;doodshoofd;bot;toverstaf;mummie;vampier;skelet;toverdrank;weerwolf;grafsteen;bezem;spook;raaf;volle maan;kristallen bol;heksenketel
18;bot;oogbal;grafsteen;rat;lantaarn;kristallen bol;snoepemmer;doodskist;skelet;heksenketel;kale boom;mummie;pompoen;vleermuis;snoepmaïs;bezem
19;toverdrank;raaf;spinnenweb;rat;spin;snoepemmer;spookhuis;skelet;mummie;zombiehand;grafsteen;heks;bot;zombie;vleermuis;bezem
20;snoepemmer;volle maan;doodskist;lantaarn;kale boom;raaf;heks;heksenketel;zwarte kat;monster;doodshoofd;toverstaf;spin;kristallen bol;pompoen;spinnenweb
21;doodskist;spook;volle maan;toverstaf;uil;doodshoofd;spinnenweb;kandelaar;toverdrank;spookhuis;vleermuis;zombie;vampier;heks;grafsteen;snoepemmer
22;zwarte kat;weerwolf;bezem;rat;skelet;spook;uil;doodshoofd;toverstaf;heksenketel;spookhuis;spinnenweb;lantaarn;oogbal;zombiehand;vampier
23;zombiehand;rat;spinnenweb;skelet;monster;heks;spin;toverstaf;bezem;grafsteen;heksenketel;mummie;kale boom;lantaarn;toverdrank;weerwolf
24;uil;zwarte kat;heksenketel;gifappel;mummie;toverstaf;doodskist;heks;snoepmaïs;zombiehand;raaf;spin;oogbal;snoepemmer;weerwolf;zombie
25;spin;zombie;spinnenweb;pompoen;uil;vleermuis;gifappel;zombiehand;doodskist;lantaarn;kandelaar;kale boom;spookhuis;heks;oogbal;snoepmaïs
26;spinnenweb;oogbal;mummie;lantaarn;toverdrank;doodshoofd;zwarte kat;vampier;doodskist;kale boom;zombie;snoepmaïs;spookhuis;bot;kandelaar;weerwolf
27;bot;volle maan;vleermuis;snoepemmer;zombiehand;rat;heks;spook;monster;doodshoofd;heksenhoed;bezem;pompoen;doodskist;spookhuis;zwarte kat
28;heksenhoed;kristallen bol;rat;skelet;toverstaf;spook;uil;raaf;doodskist;zombie;snoepemmer;oogbal;grafsteen;weerwolf;vleermuis;vampier
29;kandelaar;zombie;heksenketel;zwarte kat;toverstaf;vampier;heks;zombiehand;raaf;spook;gifappel;monster;spin;rat;skelet;toverdrank
30;weerwolf;volle maan;bezem;oogbal;heksenhoed;bot;pompoen;spookhuis;mummie;kale boom;spinnenweb;doodshoofd;kristallen bol;lantaarn;snoepmaïs;uil
31;kristallen bol;heksenketel;gifappel;doodshoofd;spookhuis;doodskist;toverdrank;rat;spin;heks;oogbal;vleermuis;skelet;snoepmaïs;grafsteen;toverstaf
32;zombie;snoepmaïs;spookhuis;uil;heksenhoed;pompoen;grafsteen;monster;toverstaf;lantaarn;vampier;bezem;bot;skelet;mummie;heksenketel
33;volle maan;oogbal;raaf;kale boom;snoepemmer;rat;bot;spinnenweb;doodskist;kristallen bol;bezem;doodshoofd;kandelaar;snoepmaïs;zombiehand;spook
34;zwarte kat;doodshoofd;toverdrank;pompoen;vampier;monster;spinnenweb;snoepmaïs;skelet;spookhuis;vleermuis;zombiehand;oogbal;uil;volle maan;grafsteen
35;zombiehand;uil;zwarte kat;monster;bot;heksenketel;kandelaar;pompoen;kale boom;gifappel;spinnenweb;heks;volle maan;weerwolf;mummie;spin
36;vleermuis;pompoen;zombie;raaf;heks;toverstaf;lantaarn;vampier;rat;bezem;zwarte kat;toverdrank;heksenhoed;grafsteen;spin;doodshoofd
37;snoepemmer;vampier;oogbal;mummie;weerwolf;spook;spookhuis;zombiehand;skelet;spin;kristallen bol;grafsteen;zombie;volle maan;spinnenweb;gifappel
38;skelet;toverdrank;doodskist;bezem;vleermuis;spook;spin;kale boom;monster;kandelaar;raaf;doodshoofd;pompoen;mummie;uil;lantaarn
39;vampier;lantaarn;gifappel;zombiehand;heks;raaf;toverstaf;doodshoofd;monster;uil;kristallen bol;kandelaar;rat;bot;spookhuis;weerwolf
40;kale boom;bezem;monster;spookhuis;heksenhoed;snoepemmer;zombie;doodskist;volle maan;bot;heksenketel;oogbal;weerwolf;toverdrank;uil;toverstaf
41;toverstaf;snoepmaïs;spinnenweb;rat;heksenhoed;mummie;spook;doodskist;vampier;monster;doodshoofd;bezem;kristallen bol;vleermuis;zwarte kat;oogbal
42;vampier;heksenketel;lantaarn;vleermuis;heks;grafsteen;mummie;toverdrank;gifappel;zwarte kat;spook;heksenhoed;bot;raaf;uil;snoepemmer
43;spinnenweb;snoepemmer;toverdrank;heksenhoed;kale boom;heks;spookhuis;kandelaar;doodskist;skelet;weerwolf;zombiehand;spook;zwarte kat;raaf;pompoen
44;heks;lantaarn;weerwolf;snoepemmer;rat;vleermuis;pompoen;snoepmaïs;spook;heksenketel;volle maan;spinnenweb;zombie;oogbal;grafsteen;spin
45;spookhuis;bezem;snoepmaïs;lantaarn;spin;raaf;doodskist;spinnenweb;gifappel;bot;pompoen;kale boom;vampier;toverstaf;weerwolf;grafsteen
46;kristallen bol;spookhuis;spin;toverdrank;zwarte kat;heksenketel;heks;volle maan;grafsteen;uil;bot;skelet;oogbal;kandelaar;zombiehand;raaf
47;zombie;bezem;lantaarn;gifappel;monster;toverstaf;zombiehand;doodshoofd;mummie;uil;zwarte kat;heksenhoed;snoepemmer;toverdrank;vleermuis;kristallen bol
48;vleermuis;zombie;rat;raaf;volle maan;skelet;bot;gifappel;kale boom;spookhuis;toverstaf;bezem;zombiehand;heksenketel;kandelaar;doodskist
49;zombie;monster;oogbal;spook;grafsteen;mummie;kandelaar;volle maan;heksenketel;doodshoofd;snoepmaïs;raaf;doodskist;weerwolf;rat;zwarte kat
50;heks;toverstaf;uil;spook;snoepemmer;gifappel;kristallen bol;heksenhoed;rat;zombiehand;weerwolf;pompoen;spinnenweb;toverdrank;vleermuis;snoepmaïs
51;vampier;skelet;kandelaar;spin;heksenhoed;bot;monster;snoepemmer;heksenketel;mummie;doodskist;pompoen;weerwolf;spinnenweb;lantaarn;doodshoofd
52;pompoen;heks;mummie;gifappel;oogbal;zombie;monster;kale boom;lantaarn;raaf;skelet;toverstaf;heksenhoed;zombiehand;kristallen bol;heksenketel
53;kristallen bol;spin;volle maan;rat;kale boom;kandelaar;uil;vampier;toverstaf;zwarte kat;oogbal;bezem;lantaarn;doodskist;spinnenweb;toverdrank
54;skelet;gifappel;spookhuis;snoepmaïs;bezem;vleermuis;heks;uil;zombiehand;heksenketel;kristallen bol;spin;vampier;kale boom;volle maan;mummie
55;spin;kandelaar;weerwolf;spinnenweb;bezem;spook;snoepemmer;snoepmaïs;toverdrank;bot;skelet;monster;heks;grafsteen;doodskist;oogbal
56;zombiehand;toverdrank;mummie;heksenketel;doodshoofd;vleermuis;snoepmaïs;vampier;raaf;kale boom;volle maan;gifappel;bot;weerwolf;zombie;monster
57;snoepmaïs;spook;spin;zombie;kristallen bol;grafsteen;oogbal;volle maan;kale boom;pompoen;doodshoofd;uil;toverstaf;skelet;zwarte kat;heksenhoed
58;oogbal;snoepemmer;spook;zombie;bot;raaf;bezem;spookhuis;spinnenweb;kristallen bol;doodskist;heksenhoed;lantaarn;mummie;toverstaf;heks
59;doodshoofd;snoepemmer;uil;zwarte kat;vampier;kale boom;spookhuis;spinnenweb;vleermuis;spin;lantaarn;bezem;rat;gifappel;grafsteen;mummie
60;snoepmaïs;grafsteen;vleermuis;bezem;toverdrank;heksenketel;raaf;pompoen;spook;heks;volle maan;skelet;zombiehand;doodskist;zombie;heksenhoed
61;mummie;zombie;bot;grafsteen;zwarte kat;pompoen;vampier;zombiehand;toverstaf;weerwolf;rat;monster;volle maan;kandelaar;spookhuis;vleermuis
62;kandelaar;lantaarn;rat;spook;mummie;heksenketel;vampier;snoepemmer;pompoen;bezem;raaf;heks;zombiehand;monster;oogbal;doodskist
63;monster;doodskist;weerwolf;rat;spookhuis;gifappel;volle maan;spin;pompoen;vampier;kandelaar;heks;uil;skelet;grafsteen;toverdrank
64;kandelaar;heksenketel;spinnenweb;grafsteen;toverstaf;oogbal;spookhuis;toverdrank;gifappel;heksenhoed;vleermuis;bot;zombie;zwarte kat;kristallen bol;snoepemmer
65;rat;lantaarn;snoepmaïs;oogbal;kale boom;raaf;mummie;heksenhoed;zwarte kat;toverdrank;doodshoofd;skelet;weerwolf;heksenketel;uil;vleermuis
66;toverstaf;heks;doodshoofd;snoepmaïs;zombie;toverdrank;snoepemmer;spinnenweb;zombiehand;monster;uil;zwarte kat;kale boom;spin;spook;bot
67;pompoen;gifappel;spin;kristallen bol;skelet;heksenhoed;volle maan;doodshoofd;raaf;heks;bot;zwarte kat;zombie;spookhuis;vampier;weerwolf
68;uil;bezem;grafsteen;vampier;spin;lantaarn;gifappel;skelet;oogbal;snoepemmer;doodskist;heksenketel;zombie;doodshoofd;pompoen;zombiehand
69;weerwolf;heksenhoed;vampier;spookhuis;kristallen bol;snoepmaïs;raaf;lantaarn;rat;heksenketel;kale boom;spook;bot;snoepemmer;heks;volle maan
70;snoepemmer;vleermuis;lantaarn;uil;kandelaar;zombie;rat;snoepmaïs;kristallen bol;spin;spook;mummie;spinnenweb;skelet;doodskist;zwarte kat
71;pompoen;toverstaf;kandelaar;spook;volle maan;heks;weerwolf;monster;kale boom;zombiehand;snoepemmer;gifappel;spookhuis;doodshoofd;snoepmaïs;oogbal
72;oogbal;bezem;zombiehand;monster;rat;raaf;toverdrank;doodshoofd;kandelaar;heksenhoed;gifappel;spinnenweb;grafsteen;vleermuis;kale boom;toverstaf
73;spookhuis;vampier;toverdrank;spin;snoepemmer;snoepmaïs;zombie;weerwolf;spinnenweb;kristallen bol;monster;bezem;mummie;doodskist;pompoen;uil
74;zwarte kat;monster;doodshoofd;grafsteen;spook;bot;bezem;kale boom;skelet;weerwolf;heks;kristallen bol;raaf;zombiehand;lantaarn;doodskist
75;snoepmaïs;spinnenweb;uil;doodskist;heksenketel;heksenhoed;grafsteen;raaf;zwarte kat;gifappel;kandelaar;monster;snoepemmer;bezem;doodshoofd;vampier
76;toverstaf;heksenketel;kale boom;lantaarn;bot;zombie;rat;spookhuis;bezem;kristallen bol;spook;gifappel;mummie;weerwolf;spin;zwarte kat
77;mummie;spookhuis;oogbal;pompoen;kandelaar;kale boom;skelet;toverstaf;vleermuis;heksenhoed;spook;volle maan;spin;heksenketel;bot;spinnenweb
78;heksenhoed;doodshoofd;oogbal;lantaarn;skelet;heks;pompoen;spinnenweb;kandelaar;spin;kristallen bol;toverstaf;vleermuis;raaf;weerwolf;snoepmaïs
79;zombiehand;uil;zombie;vampier;snoepmaïs;volle maan;lantaarn;doodshoofd;kristallen bol;doodskist;grafsteen;heksenhoed;monster;rat;heks;toverdrank
80;oogbal;rat;toverstaf;spinnenweb;vampier;uil;grafsteen;bot;mummie;gifappel;heks;pompoen;doodskist;volle maan;vleermuis;raaf
81;toverdrank;kristallen bol;skelet;gifappel;snoepemmer;kandelaar;oogbal;bezem;monster;weerwolf;lantaarn;rat;zombie;spookhuis;vampier;vleermuis
82;doodskist;uil;skelet;spin;vleermuis;volle maan;snoepemmer;kale boom;pompoen;mummie;rat;toverdrank;zombiehand;heksenhoed;zwarte kat;toverstaf
83;snoepemmer;bezem;heksenketel;monster;zwarte kat;spin;spookhuis;mummie;vampier;doodshoofd;bot;rat;spook;snoepmaïs;kandelaar;toverdrank
84;zombie;grafsteen;weerwolf;kristallen bol;vleermuis;raaf;monster;zwarte kat;zombiehand;heksenketel;skelet;pompoen;spinnenweb;spin;kandelaar;bezem
85;snoepmaïs;grafsteen;spook;toverdrank;heksenketel;heks;spookhuis;mummie;kale boom;oogbal;spinnenweb;volle maan;doodshoofd;heksenhoed;zombiehand;rat
86;heksenketel;uil;snoepmaïs;kale boom;zombie;zwarte kat;doodskist;gifappel;kristallen bol;kandelaar;bezem;doodshoofd;heks;bot;lantaarn;volle maan
87;spook;bot;kale boom;toverstaf;uil;weerwolf;doodskist;doodshoofd;spookhuis;kristallen bol;toverdrank;vleermuis;heksenhoed;pompoen;spin;vampier
88;monster;oogbal;spookhuis;mummie;zombiehand;lantaarn;skelet;toverstaf;grafsteen;bezem;zwarte kat;raaf;snoepemmer;gifappel;snoepmaïs;rat
89;rat;heksenhoed;bot;spinnenweb;grafsteen;skelet;toverdrank;snoepmaïs;lantaarn;kale boom;zombie;gifappel;volle maan;doodskist;heksenketel;spin
90;zombie;vleermuis;zombiehand;doodshoofd;uil;volle maan;heksenhoed;lantaarn;mummie;snoepemmer;raaf;oogbal;kandelaar;spinnenweb;pompoen;vampier
91;gifappel;heksenketel;doodskist;grafsteen;kristallen bol;oogbal;weerwolf;kandelaar;vampier;zombie;monster;spook;pompoen;spin;bot;toverstaf
92;volle maan;uil;spook;vleermuis;bezem;toverdrank;toverstaf;kale boom;heks;snoepmaïs;doodshoofd;skelet;spookhuis;zombie;bot;raaf
93;oogbal;heks;doodskist;kristallen bol;toverstaf;weerwolf;mummie;spinnenweb;vleermuis;lantaarn;raaf;uil;spook;monster;volle maan;kandelaar
94;weerwolf;oogbal;kristallen bol;bot;spook;pompoen;rat;spookhuis;skelet;kandelaar;grafsteen;mummie;heksenhoed;raaf;zwarte kat;bezem
95;spin;zwarte kat;raaf;lantaarn;kale boom;oogbal;uil;bot;snoepemmer;snoepmaïs;gifappel;spook;doodskist;volle maan;heks;toverdrank
96;snoepmaïs;rat;bezem;heks;zwarte kat;vleermuis;zombie;volle maan;kale boom;mummie;heksenhoed;snoepemmer;zombiehand;weerwolf;spinnenweb;vampier
97;spookhuis;toverdrank;doodshoofd;heksenketel;snoepemmer;uil;gifappel;kristallen bol;monster;zwarte kat;pompoen;bezem;heksenhoed;grafsteen;bot;rat
98;heks;zombiehand;toverstaf;doodshoofd;mummie;vampier;spookhuis;heksenhoed;gifappel;raaf;grafsteen;skelet;spinnenweb;weerwolf;heksenketel;vleermuis
99;uil;kale boom;zombiehand;toverstaf;spook;snoepemmer;kristallen bol;bot;skelet;heksenketel;doodskist;spin;raaf;kandelaar;zwarte kat;vampier
100;pompoen;spin;doodshoofd;rat;zombiehand;volle maan;toverstaf;lantaarn;doodskist;skelet;toverdrank;spookhuis;vampier;spinnenweb;heksenketel;gifappel
101;snoepemmer;heks;weerwolf;grafsteen;zombiehand;rat;kandelaar;kristallen bol;spinnenweb;skelet;vampier;volle maan;bot;doodskist;vleermuis;monster
102;snoepemmer;gifappel;oogbal;zombie;vleermuis;spook;kandelaar;snoepmaïs;zwarte kat;heksenketel;lantaarn;raaf;kale boom;heksenhoed;zombiehand;doodshoofd
103;grafsteen;kale boom;kristallen bol;snoepemmer;lantaarn;zombiehand;volle maan;spook;toverdrank;snoepmaïs;monster;pompoen;spookhuis;bezem;spin;zwarte kat
104;grafsteen;oogbal;bezem;heksenhoed;kale boom;doodskist;heksenketel;heks;kandelaar;zombie;toverdrank;toverstaf;snoepmaïs;vampier;spin;mummie
105;mummie;pompoen;spook;zombiehand;bezem;snoepemmer;kale boom;rat;uil;spinnenweb;zombie;gifappel;toverdrank;oogbal;heks;bot
106;toverstaf;rat;zombie;spook;heksenketel;monster;zwarte kat;vleermuis;uil;toverdrank;heksenhoed;pompoen;raaf;bot;spinnenweb;spookhuis
107;mummie;zombiehand;lantaarn;kandelaar;bezem;spook;vleermuis;doodshoofd;heks;snoepmaïs;doodskist;monster;uil;vampier;gifappel;zwarte kat
108;heksenhoed;vleermuis;pompoen;uil;bot;kale boom;grafsteen;weerwolf;monster;skelet;toverdrank;bezem;mummie;gifappel;rat;spinnenweb
109;skelet;heksenketel;zwarte kat;raaf;spin;zombie;grafsteen;snoepemmer;lantaarn;vampier;snoepmaïs;weerwolf;kandelaar;spookhuis;doodshoofd;toverstaf
110;doodshoofd;heksenketel;kale boom;pompoen;lantaarn;zombie;kristallen bol;spookhuis;grafsteen;heksenhoed;weerwolf;vleermuis;volle maan;raaf;doodskist;oogbal
111;spookhuis;spinnenweb;heksenketel;vleermuis;heksenhoed;skelet;pompoen;lantaarn;spook;kristallen bol;raaf;toverdrank;weerwolf;mummie;snoepemmer;monster
112;uil;rat;toverstaf;oogbal;gifappel;bezem;kristallen bol;snoepemmer;weerwolf;kale boom;bot;doodshoofd;spin;volle maan;doodskist;heks
113;volle maan;kale boom;spin;weerwolf;doodshoofd;vampier;spinnenweb;toverstaf;gifappel;toverdrank;zombie;oogbal;mummie;heks;lantaarn;bezem
114;zwarte kat;monster;kandelaar;snoepmaïs;spin;heks;doodskist;raaf;toverstaf;skelet;volle maan;bezem;weerwolf;gifappel;doodshoofd;vleermuis
115;heksenketel;spookhuis;raaf;monster;toverstaf;grafsteen;rat;oogbal;kristallen bol;vampier;snoepmaïs;uil;spinnenweb;kale boom;zombiehand;mummie
116;skelet;bezem;vleermuis;doodskist;spook;bot;kandelaar;toverdrank;zombiehand;mummie;spin;volle maan;kristallen bol;heks;lantaarn;snoepemmer
117;doodskist;oogbal;raaf;lantaarn;spin;zombiehand;skelet;monster;spook;kristallen bol;spookhuis;heksenhoed;toverdrank;vampier;toverstaf;zombie
118;grafsteen;zwarte kat;snoepmaïs;vleermuis;heks;bezem;zombiehand;toverstaf;weerwolf;rat;doodshoofd;uil;bot;pompoen;vampier;spinnenweb
119;gifappel;heksenketel;rat;lantaarn;spin;zombiehand;mummie;spinnenweb;zwarte kat;zombie;snoepmaïs;snoepemmer;volle maan;raaf;pompoen;toverdrank
120;heksenketel;vampier;spookhuis;spinnenweb;weerwolf;grafsteen;uil;gifappel;kale boom;snoepemmer;oogbal;spin;zombiehand;bot;doodskist;kandelaar
121;mummie;zwarte kat;spook;snoepmaïs;volle maan;oogbal;vleermuis;kristallen bol;skelet;uil;heks;monster;heksenketel;heksenhoed;gifappel;pompoen
122;snoepemmer;spinnenweb;toverstaf;monster;lantaarn;heksenhoed;bot;zombie;skelet;vampier;bezem;gifappel;kale boom;kandelaar;raaf;spookhuis
123;zwarte kat;bot;snoepmaïs;spin;kristallen bol;rat;volle maan;monster;vleermuis;spook;heks;uil;grafsteen;pompoen;spinnenweb;doodskist
124;kandelaar;mummie;skelet;pompoen;heks;uil;weerwolf;gifappel;snoepmaïs;spook;doodshoofd;heksenhoed;zombie;rat;volle maan;grafsteen
125;toverdrank;weerwolf;spookhuis;bot;doodskist;oogbal;kristallen bol;zombie;lantaarn;spook;volle maan;skelet;doodshoofd;grafsteen;zombiehand;kandelaar
126;heksenhoed;kale boom;vampier;spin;spookhuis;zwarte kat;snoepemmer;kandelaar;vleermuis;heksenketel;toverdrank;mummie;raaf;weerwolf;zombiehand;toverstaf
127;kandelaar;heksenketel;gifappel;uil;oogbal;snoepmaïs;rat;spook;monster;bot;vampier;snoepemmer;toverdrank;lantaarn;doodskist;spinnenweb
128;mummie;vampier;raaf;kristallen bol;pompoen;snoepmaïs;doodshoofd;grafsteen;doodskist;heksenhoed;toverstaf;kandelaar;skelet;kale boom;monster;spook
129;kristallen bol;doodshoofd;zwarte kat;volle maan;monster;toverstaf;rat;spinnenweb;snoepmaïs;bezem;snoepemmer;skelet;weerwolf;pompoen;spookhuis;bot
130;spookhuis;snoepemmer;raaf;kale boom;rat;grafsteen;mummie;volle maan;zombie;uil;bezem;gifappel;weerwolf;lantaarn;heksenhoed;oogbal
131;oogbal;toverdrank;pompoen;zombie;spinnenweb;heks;bot;grafsteen;kale boom;lantaarn;heksenhoed;heksenketel;zwarte kat;raaf;bezem;spookhuis
132;spin;kandelaar;zombiehand;grafsteen;weerwolf;volle maan;spook;oogbal;uil;doodshoofd;vleermuis;lantaarn;monster;pompoen;skelet;heks
133;mummie;doodskist;snoepemmer;vleermuis;spookhuis;kandelaar;heksenketel;gifappel;spinnenweb;zombie;doodshoofd;zwarte kat;skelet;spook;zombiehand;vampier
134;doodskist;oogbal;kristallen bol;toverdrank;mummie;zwarte kat;rat;monster;spook;heks;uil;bot;spin;bezem;heksenhoed;zombie
135;pompoen;doodshoofd;weerwolf;raaf;zwarte kat;heksenketel;kristallen bol;kandelaar;vleermuis;toverstaf;bot;toverdrank;gifappel;monster;doodskist;zombiehand
136;spook;kristallen bol;mummie;heksenhoed;pompoen;vampier;kale boom;bezem;raaf;zombie;skelet;bot;doodshoofd;vleermuis;zombiehand;rat
137;zwarte kat;vampier;toverdrank;spin;heksenhoed;spinnenweb;grafsteen;kandelaar;spookhuis;heks;skelet;uil;snoepmaïs;toverstaf;snoepemmer;rat
138;toverstaf;gifappel;doodshoofd;bezem;vampier;snoepmaïs;grafsteen;toverdrank;snoepemmer;weerwolf;zwarte kat;vleermuis;kale boom;volle maan;heksenketel;lantaarn
139;spin;kandelaar;heksenketel;snoepmaïs;raaf;gifappel;heks;weerwolf;spinnenweb;lantaarn;oogbal;toverdrank;spookhuis;monster;zombie;rat
140;zombiehand;oogbal;kristallen bol;spin;pompoen;doodshoofd;bezem;spinnenweb;mummie;heksenhoed;raaf;spook;vampier;doodskist;heks;uil
141;heks;zombiehand;toverstaf;uil;spookhuis;kale boom;heksenketel;doodskist;gifappel;pompoen;rat;volle maan;zombie;spook;monster;lantaarn
142;zombie;toverstaf;kale boom;zombiehand;snoepmaïs;bezem;spookhuis;skelet;pompoen;kristallen bol;grafsteen;spinnenweb;vleermuis;oogbal;bot;doodshoofd
143;spinnenweb;toverdrank;lantaarn;kandelaar;uil;heksenhoed;spin;mummie;doodskist;volle maan;raaf;snoepemmer;heks;bezem;pompoen;weerwolf
144;oogbal;kristallen bol;rat;snoepemmer;monster;raaf;zombiehand;snoepmaïs;kandelaar;heksenhoed;vleermuis;vampier;mummie;gifappel;bot;doodskist
145;toverstaf;grafsteen;oogbal;heksenketel;snoepemmer;vampier;zwarte kat;monster;zombie;weerwolf;bezem;doodshoofd;kristallen bol;kale boom;heks;skelet
146;snoepmaïs;spin;bezem;heksenketel;heks;vleermuis;monster;bot;toverdrank;kale boom;volle maan;spookhuis;toverstaf;zwarte kat;lantaarn;heksenhoed
147;raaf;spinnenweb;heksenketel;doodshoofd;spook;vleermuis;kale boom;rat;volle maan;kandelaar;spin;lantaarn;kristallen bol;toverdrank;uil;gifappel
148;pompoen;skelet;lantaarn;zombiehand;snoepmaïs;spookhuis;snoepemmer;kristallen bol;rat;heks;kale boom;zombie;spin;raaf;spook;gifappel
149;bezem;volle maan;grafsteen;zombiehand;spinnenweb;mummie;snoepmaïs;uil;monster;toverdrank;heks;vleermuis;oogbal;toverstaf;rat;snoepemmer
150;toverstaf;grafsteen;raaf;weerwolf;spin;zwarte kat;zombie;pompoen;spook;volle maan;mummie;doodskist;spinnenweb;skelet;vampier;bot
151;kristallen bol;doodshoofd;oogbal;snoepemmer;uil;weerwolf;skelet;heksenketel;gifappel;grafsteen;vleermuis;bot;zombiehand;rat;pompoen;spook
152;bot;kandelaar;spookhuis;zwarte kat;volle maan;rat;zombie;doodskist;heksenhoed;vleermuis;oogbal;uil;zombiehand;vampier;kale boom;doodshoofd
153;monster;heksenketel;kandelaar;zombie;bot;grafsteen;spookhuis;doodshoofd;bezem;doodskist;weerwolf;spin;snoepmaïs;zwarte kat;kale boom;heksenhoed
154;doodskist;uil;pompoen;bezem;snoepemmer;spook;toverstaf;skelet;mummie;spookhuis;lantaarn;grafsteen;doodshoofd;spin;zwarte kat;volle maan
155;weerwolf;spinnenweb;oogbal;heksenhoed;snoepmaïs;bot;zwarte kat;kandelaar;heksenketel;vampier;gifappel;monster;skelet;rat;heks;zombiehand
156;kristallen bol;raaf;vampier;gifappel;spookhuis;zombie;spin;kandelaar;snoepmaïs;kale boom;volle maan;spook;toverdrank;heksenhoed;snoepemmer;mummie
157;kandelaar;vampier;heks;pompoen;doodskist;rat;toverdrank;bezem;mummie;uil;heksenketel;skelet;toverstaf;zwarte kat;weerwolf;vleermuis
158;weerwolf;grafsteen;gifappel;uil;spin;bot;skelet;spinnenweb;toverdrank;spook;oogbal;toverstaf;vampier;rat;raaf;lantaarn
159;volle maan;heksenhoed;doodskist;heksenketel;kale boom;mummie;pompoen;skelet;grafsteen;bezem;oogbal;zwarte kat;toverstaf;kristallen bol;monster;toverdrank
160;grafsteen;doodskist;zombie;heks;monster;spookhuis;kandelaar;gifappel;zwarte kat;vampier;doodshoofd;kristallen bol;snoepmaïs;mummie;snoepemmer;weerwolf
161;pompoen;kale boom;bezem;doodshoofd;snoepemmer;lantaarn;rat;raaf;heksenhoed;heks;zombiehand;doodskist;uil;spookhuis;grafsteen;toverstaf
162;kristallen bol;spook;kale boom;lantaarn;kandelaar;monster;toverstaf;vleermuis;snoepmaïs;raaf;oogbal;heksenhoed;heksenketel;vampier;volle maan;bezem
163;raaf;zombiehand;grafsteen;heksenketel;mummie;spook;kale boom;kristallen bol;bot;snoepmaïs;lantaarn;gifappel;zombie;spinnenweb;oogbal;volle maan
164;weerwolf;uil;zombiehand;rat;raaf;heksenketel;zombie;toverdrank;heksenhoed;lantaarn;spinnenweb;kristallen bol;skelet;spin;spookhuis;doodshoofd
165;doodshoofd;snoepemmer;raaf;mummie;gifappel;vleermuis;oogbal;uil;weerwolf;zombie;spinnenweb;spin;doodskist;bot;vampier;toverdrank
166;raaf;volle maan;bot;snoepemmer;gifappel;spinnenweb;doodshoofd;monster;pompoen;toverstaf;skelet;heks;zombie;rat;toverdrank;vleermuis
167;rat;volle maan;lantaarn;spook;spookhuis;kale boom;zwarte kat;doodskist;grafsteen;spinnenweb;snoepmaïs;spin;gifappel;oogbal;monster;weerwolf
168;pompoen;monster;uil;heks;spinnenweb;toverstaf;snoepemmer;spook;kandelaar;zombiehand;vampier;heksenhoed;bezem;skelet;vleermuis;mummie
169;zombiehand;spookhuis;kandelaar;heksenketel;pompoen;oogbal;toverstaf;zombie;lantaarn;mummie;spook;snoepmaïs;bot;toverdrank;uil;snoepemmer
170;heksenketel;toverdrank;zombiehand;vleermuis;volle maan;spinnenweb;doodshoofd;lantaarn;raaf;skelet;kandelaar;bot;spin;zwarte kat;bezem;heksenhoed
171;heksenketel;vampier;spin;heks;spookhuis;bezem;monster;pompoen;grafsteen;vleermuis;spook;kandelaar;weerwolf;kale boom;snoepmaïs;kristallen bol
172;skelet;gifappel;monster;zwarte kat;lantaarn;kale boom;mummie;grafsteen;heksenhoed;zombiehand;bezem;spin;doodskist;heks;spookhuis;pompoen
173;mummie;heksenhoed;heksenketel;zombiehand;weerwolf;kale boom;doodskist;snoepemmer;zwarte kat;spin;toverstaf;pompoen;spinnenweb;zombie;spook;kristallen bol
174;kandelaar;skelet;toverdrank;oogbal;vampier;heks;doodskist;kristallen bol;vleermuis;volle maan;bot;snoepmaïs;snoepemmer;doodshoofd;uil;raaf
175;toverstaf;uil;snoepemmer;heksenketel;gifappel;zombie;kandelaar;toverdrank;kristallen bol;zombiehand;rat;heksenhoed;snoepmaïs;volle maan;vampier;oogbal
176;monster;doodshoofd;volle maan;uil;spinnenweb;grafsteen;bot;vampier;lantaarn;bezem;mummie;vleermuis;kristallen bol;heksenhoed;snoepemmer;heks
177;gifappel;mummie;skelet;bezem;spookhuis;vampier;volle maan;zwarte kat;heks;zombie;uil;kandelaar;toverstaf;raaf;spook;spinnenweb
178;vleermuis;raaf;toverstaf;oogbal;zwarte kat;doodskist;kale boom;lantaarn;heks;doodshoofd;monster;toverdrank;rat;spook;bezem;spookhuis
179;zombiehand;doodskist;spookhuis;zwarte kat;lantaarn;bot;doodshoofd;pompoen;kale boom;kristallen bol;grafsteen;spin;spinnenweb;weerwolf;rat;toverdrank
180;zombie;zombiehand;grafsteen;lantaarn;heksenhoed;heks;skelet;spin;mummie;doodshoofd;raaf;volle maan;snoepmaïs;kandelaar;kale boom;monster
181;pompoen;bot;gifappel;zwarte kat;vleermuis;toverdrank;grafsteen;toverstaf;skelet;weerwolf;snoepemmer;oogbal;doodskist;snoepmaïs;vampier;zombie
182;heksenketel;weerwolf;lantaarn;spinnenweb;skelet;uil;vleermuis;snoepmaïs;heks;raaf;kale boom;vampier;gifappel;snoepemmer;monster;bot
183;kandelaar;zwarte kat;lantaarn;kristallen bol;mummie;heksenketel;zombiehand;rat;weerwolf;bezem;volle maan;oogbal;doodshoofd;spookhuis;pompoen;toverdrank
184;volle maan;uil;rat;weerwolf;zombiehand;vampier;spinnenweb;spin;monster;heksenketel;zwarte kat;gifappel;toverstaf;grafsteen;vleermuis;raaf
185;heks;rat;spookhuis;doodshoofd;skelet;uil;toverstaf;heksenhoed;kristallen bol;mummie;toverdrank;bot;oogbal;spin;pompoen;snoepemmer
186;gifappel;bezem;bot;volle maan;vampier;doodskist;raaf;monster;toverdrank;spook;heksenhoed;toverstaf;spin;heks;spinnenweb;weerwolf
187;zombiehand;vleermuis;kale boom;oogbal;snoepmaïs;spook;spookhuis;weerwolf;toverdrank;heksenketel;pompoen;doodskist;uil;rat;bezem;monster
188;spookhuis;snoepmaïs;grafsteen;mummie;heks;snoepemmer;vampier;skelet;zombie;oogbal;zombiehand;doodshoofd;pompoen;raaf;bot;doodskist
189;volle maan;heksenketel;kristallen bol;zombie;uil;heksenhoed;weerwolf;zwarte kat;bezem;spin;rat;gifappel;snoepemmer;grafsteen;vleermuis;snoepmaïs
190;pompoen;spookhuis;gifappel;zwarte kat;lantaarn;heks;kristallen bol;mummie;kale boom;vleermuis;zombie;spook;doodshoofd;spin;kandelaar;vampier
191;kale boom;skelet;rat;doodskist;oogbal;spook;raaf;uil;heksenhoed;zombie;mummie;bot;kandelaar;grafsteen;doodshoofd;spinnenweb
192;rat;heks;toverstaf;spinnenweb;mummie;zombiehand;snoepemmer;doodshoofd;snoepmaïs;spookhuis;kandelaar;lantaarn;kristallen bol;bot;kale boom;heksenketel
193;zombie;grafsteen;kale boom;zwarte kat;toverstaf;spook;kristallen bol;gifappel;spin;skelet;lantaarn;monster;spinnenweb;doodskist;uil;bezem
194;zwarte kat;gifappel;vampier;pompoen;zombiehand;bot;snoepemmer;volle maan;heksenketel;oogbal;weerwolf;heksenhoed;spookhuis;kandelaar;vleermuis;bezem
195;spookhuis;heksenhoed;toverdrank;lantaarn;snoepmaïs;rat;doodskist;vleermuis;kandelaar;kristallen bol;oogbal;spin;mummie;volle maan;skelet;monster
196;kandelaar;bezem;toverstaf;kale boom;spin;gifappel;heksenhoed;uil;volle maan;rat;vampier;doodshoofd;zombiehand;snoepmaïs;mummie;spook
197;weerwolf;toverdrank;monster;spook;zwarte kat;spin;heksenhoed;grafsteen;skelet;raaf;snoepmaïs;lantaarn;uil;vleermuis;toverstaf;kristallen bol
198;toverdrank;heksenketel;spookhuis;spinnenweb;heks;zombie;bezem;vleermuis;pompoen;doodshoofd;raaf;toverstaf;grafsteen;weerwolf;snoepemmer;kristallen bol
199;vleermuis;kandelaar;zwarte kat;spinnenweb;bezem;weerwolf;spook;volle maan;snoepemmer;bot;snoepmaïs;pompoen;spookhuis;zombie;mummie;toverdrank
200;lantaarn;pompoen;oogbal;kristallen bol;toverdrank;vampier;kandelaar;skelet;toverstaf;zombie;heksenketel;monster;uil;zwarte kat;spinnenweb;spook
`
};
