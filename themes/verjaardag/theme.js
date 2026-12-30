var THEMA = {
  titel: 'Feestbingo',
  groet: 'Gefeliciteerd!',
  opslag: 'feestbingo-noyens-v1',   // sleutel waaronder het lopende spel bewaard wordt; uniek per thema
  icoon: '🎂',                      // op de trekknop
  effect: {tekens: ['🎈'], omhoog: true},
  kleuren: {
    'hoofd': '#d6307a', 'hoofd-donker': '#8f1a4f', 'hoofd-licht': '#fff0f6',
    'accent': '#6a45b0', 'accent-licht': '#f5f0fd',
    'markeer': '#f6bd28',
    'achter-1': '#5cc3e6', 'achter-2': '#3a8fd0', 'achter-3': '#5a3fa0'
  },
  vakKleuren: ['#d6307a', '#6a45b0', '#1f9ac0'],
  confetti: ['#f06ba0', '#7b4bb3', '#f6bd28', '#3fb6d9', '#5fbf5a', '#ffffff'],
  print: {rand: '★', hoeken: ['taart', 'ballonnen']},

  // 36 symbolen, getekend in een vlak van 100 x 100
  symbolen: [
    ['taart', '<ellipse cx="50" cy="86" rx="40" ry="6" fill="#dfe6ee"/><rect x="18" y="58" width="64" height="27" rx="4" fill="#f06ba0"/><rect x="28" y="36" width="44" height="23" rx="4" fill="#fff3dc"/><path d="M28,42 L28,39 Q28,36 32,36 L68,36 Q72,36 72,39 L72,44 Q68,50 64,44 Q59,52 55,44 Q50,50 46,44 Q41,52 37,44 Q32,50 28,44 Z" fill="#7b4bb3"/><path d="M18,66 Q26,76 34,66 Q42,76 50,66 Q58,76 66,66 Q74,76 82,66" fill="none" stroke="#fff" stroke-width="4"/><g fill="#8ecdf0"><rect x="35" y="22" width="5" height="14"/><rect x="47.5" y="22" width="5" height="14"/><rect x="60" y="22" width="5" height="14"/></g><g fill="#f6bd28" stroke-width="1.8"><path d="M37.5,9 Q43,17 37.5,20 Q32,17 37.5,9 Z"/><path d="M50,9 Q55.5,17 50,20 Q44.5,17 50,9 Z"/><path d="M62.5,9 Q68,17 62.5,20 Q57,17 62.5,9 Z"/></g>'],
    ['taartpunt', '<path d="M12,46 L78,30 Q90,38 88,50 L88,78 L12,78 Z" fill="#fff3dc"/><path d="M12,46 L78,30 Q90,38 88,50 Z" fill="#f06ba0"/><path d="M12,46 L88,50 L88,57 Q82,64 76,57 Q70,66 63,57 Q56,64 50,56 Q43,64 36,55 Q29,62 23,54 Q17,58 12,52 Z" fill="#f06ba0"/><path d="M12,68 L88,68" stroke="#d62839" stroke-width="4"/><path d="M12,46 L12,78 L88,78 L88,50" fill="none"/><circle cx="62" cy="31" r="8" fill="#d62839"/><path d="M62,23 Q64,14 71,13" fill="none"/>'],
    ['cupcake', '<path d="M26,56 L74,56 L67,88 L33,88 Z" fill="#3fb6d9"/><path d="M38,58 L42,87 M50,58 L50,87 M62,58 L58,87" fill="none" stroke-width="2"/><path d="M22,57 C14,48 22,40 30,42 C26,32 34,26 41,29 C42,18 58,18 59,29 C67,26 74,32 70,42 C79,40 86,48 78,57 Z" fill="#f9a8c9"/><path d="M31,43 Q48,50 66,40 M42,30 Q50,35 58,29" fill="none" stroke-width="2"/><circle cx="50" cy="17" r="7" fill="#d62839"/><g stroke-width="4"><path d="M33,51 L36,49" stroke="#7b4bb3"/><path d="M64,50 L67,52" stroke="#f6bd28"/><path d="M50,40 L53,41" stroke="#2a9d8f"/></g>'],
    ['ballon', '<path d="M50,67 Q42,76 50,82 Q57,88 50,95" fill="none"/><path d="M50,8 C70,8 76,24 74,37 C72,52 60,62 50,64 C40,62 28,52 26,37 C24,24 30,8 50,8 Z" fill="#d62839"/><path d="M50,63 L44,70 L56,70 Z" fill="#d62839"/><path d="M35,32 Q35,20 44,16" fill="none" stroke="#fff" stroke-width="4"/>'],
    ['ballonnen', '<path d="M27,49 L50,92 M73,49 L50,92 M50,42 L50,92" fill="none" stroke-width="2"/><ellipse cx="27" cy="32" rx="16" ry="20" fill="#3fb6d9"/><ellipse cx="73" cy="32" rx="16" ry="20" fill="#f6bd28"/><ellipse cx="50" cy="27" rx="17" ry="21" fill="#f06ba0"/><path d="M50,48 L45,54 L55,54 Z" fill="#f06ba0"/><path d="M40,24 Q41,15 47,13 M17,29 Q18,21 23,19 M75,18 Q82,21 83,28" fill="none" stroke="#fff" stroke-width="3"/><path d="M50,82 L38,76 L38,90 Z M50,82 L62,76 L62,90 Z" fill="#7b4bb3"/>'],
    ['cadeau', '<rect x="21" y="46" width="58" height="42" rx="2" fill="#3fb6d9"/><rect x="16" y="33" width="68" height="15" rx="2" fill="#7fd3ea"/><rect x="44" y="33" width="12" height="55" fill="#f6bd28"/><path d="M50,33 C38,12 22,17 27,28 C30,35 43,35 50,33 Z M50,33 C62,12 78,17 73,28 C70,35 57,35 50,33 Z" fill="#f6bd28"/><circle cx="50" cy="32" r="5" fill="#f28c28"/><g fill="#fff" stroke="none"><circle cx="32" cy="58" r="3"/><circle cx="34" cy="76" r="3"/><circle cx="67" cy="59" r="3"/><circle cx="69" cy="77" r="3"/></g>'],
    ['feesthoed', '<path d="M50,18 L80,82 Q50,94 20,82 Z" fill="#7b4bb3"/><path d="M41,37 L64,48 L59,37 L50,18 Z M29,62 L77,75 L71,62 L35,50 Z" fill="#f6bd28"/><path d="M50,18 L80,82 Q50,94 20,82 Z" fill="none"/><circle cx="50" cy="16" r="8" fill="#f06ba0"/><path d="M19,82 Q50,95 81,82" fill="none" stroke="#f06ba0" stroke-width="7"/>'],
    ['slinger', '<path d="M12,33 L31,39 L18,59 Z" fill="#d62839"/><path d="M31,39 L50,42 L40,64 Z" fill="#f6bd28"/><path d="M50,42 L69,39 L60,64 Z" fill="#2a9d8f"/><path d="M69,39 L88,33 L82,59 Z" fill="#7b4bb3"/><path d="M5,29 Q50,56 95,29" fill="none" stroke-width="3.5"/>'],
    ['kaarsjes', '<g><rect x="19" y="42" width="14" height="46" rx="2" fill="#f06ba0"/><rect x="43" y="32" width="14" height="56" rx="2" fill="#3fb6d9"/><rect x="67" y="42" width="14" height="46" rx="2" fill="#5fbf5a"/></g><path d="M19,58 L33,50 M19,72 L33,64 M19,86 L33,78 M43,48 L57,40 M43,62 L57,54 M43,76 L57,68 M67,58 L81,50 M67,72 L81,64 M67,86 L81,78" stroke="#fff" stroke-width="3"/><path d="M26,42 L26,36 M50,32 L50,26 M74,42 L74,36"/><g fill="#f6bd28"><path d="M26,18 Q35,31 26,36 Q17,31 26,18 Z"/><path d="M50,8 Q59,21 50,26 Q41,21 50,8 Z"/><path d="M74,18 Q83,31 74,36 Q65,31 74,18 Z"/></g>'],
    ['toeter', '<path d="M8,78 L18,88 L62,60 L42,38 Z" fill="#f6bd28"/><path d="M25,60 L38,75 M34,49 L50,67" stroke="#d62839" stroke-width="5"/><path d="M8,78 L18,88 L62,60 L42,38 Z" fill="none"/><path d="M6,75 L21,90 L14,95 L2,83 Z" fill="#7b4bb3"/><path d="M42,38 L62,60 L74,58 A24,24 0 1 0 47,26 Z" fill="#f06ba0"/><path d="M56,54 Q82,58 84,36 Q82,18 66,20 Q54,24 58,38 Q66,46 73,38 Q74,30 67,31" fill="none"/>'],
    ['confetti', '<path d="M14,90 L32,42 Q50,50 60,70 Z" fill="#7b4bb3"/><path d="M26,58 L43,79 M20,73 L30,84" stroke="#f6bd28" stroke-width="5"/><ellipse cx="46" cy="56" rx="19" ry="8" transform="rotate(45 46 56)" fill="#4d2c78"/><path d="M50,50 Q46,34 56,28 Q64,22 58,10 M58,58 Q72,48 78,58 Q84,66 92,58" fill="none" stroke="#f06ba0" stroke-width="4"/><g stroke-width="1.8"><rect x="68" y="34" width="8" height="8" transform="rotate(20 72 38)" fill="#f6bd28"/><rect x="38" y="16" width="8" height="8" transform="rotate(35 42 20)" fill="#3fb6d9"/><rect x="78" y="72" width="8" height="8" transform="rotate(15 82 76)" fill="#5fbf5a"/><circle cx="80" cy="18" r="5" fill="#d62839"/><circle cx="24" cy="28" r="4" fill="#f28c28"/><circle cx="90" cy="40" r="4" fill="#3fb6d9"/></g>'],
    ['ijsje', '<path d="M30,50 L70,50 L50,94 Z" fill="#e0a458"/><path d="M36,63 L56,51 M42,76 L64,62 M64,63 L44,51 M58,76 L36,62" fill="none" stroke-width="1.6"/><circle cx="35" cy="40" r="15" fill="#f9a8c9"/><circle cx="65" cy="40" r="15" fill="#a8e0c0"/><circle cx="50" cy="24" r="16" fill="#fff3dc"/><path d="M24,50 Q30,58 37,51 Q44,59 50,51 Q57,59 63,51 Q70,58 76,50 Z" fill="#fff3dc"/><circle cx="55" cy="9" r="5" fill="#d62839"/>'],
    ['lolly', '<path d="M50,60 L50,95" stroke-width="8"/><path d="M50,60 L50,94" stroke="#fff" stroke-width="4"/><circle cx="50" cy="36" r="28" fill="#f06ba0"/><path d="M50,36 Q56,30 58,38 Q57,48 46,47 Q34,42 38,29 Q46,17 60,23 Q73,32 69,47" fill="none" stroke="#fff" stroke-width="5"/><path d="M50,68 L34,61 L34,77 Z M50,68 L66,61 L66,77 Z" fill="#3fb6d9"/>'],
    ['snoepje', '<path d="M30,50 L8,34 Q14,50 8,66 Z M70,50 L92,34 Q86,50 92,66 Z" fill="#f6bd28"/><circle cx="50" cy="50" r="24" fill="#d62839"/><path d="M39,29 Q52,48 40,72 M55,27 Q70,48 58,73" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="24" fill="none"/>'],
    ['donut', '<circle cx="50" cy="50" r="38" fill="#d99a55"/><path d="M50,16 Q82,16 84,48 Q84,62 74,64 Q70,80 56,76 Q44,86 34,75 Q18,72 17,54 Q14,18 50,16 Z" fill="#f06ba0"/><circle cx="50" cy="48" r="12" fill="#fff"/><g stroke-width="4.5"><path d="M31,34 L36,30 M64,68 L69,64" stroke="#f6bd28"/><path d="M52,24 L58,26 M27,58 L31,62" stroke="#fff"/><path d="M70,36 L74,41 M44,70 L50,69" stroke="#7fd3ea"/><path d="M26,46 L27,41 M72,54 L76,51" stroke="#7b4bb3"/></g>'],
    ['popcorn', '<g fill="#fff3c4"><circle cx="30" cy="34" r="10"/><circle cx="70" cy="34" r="10"/><circle cx="42" cy="22" r="11"/><circle cx="59" cy="22" r="11"/><circle cx="50" cy="35" r="12"/></g><path d="M20,40 L80,40 L71,90 L29,90 Z" fill="#fff"/><path d="M20,40 L32,40 L38,90 L29,90 Z M44,40 L56,40 L54,90 L46,90 Z M68,40 L80,40 L71,90 L62,90 Z" fill="#d62839"/>'],
    ['limonade', '<path d="M56,34 L64,8 L77,6" fill="none" stroke-width="7"/><path d="M56,34 L64,9 L76,7" fill="none" stroke="#f06ba0" stroke-width="3"/><path d="M26,28 L74,28 L67,90 L33,90 Z" fill="#e6f6fc"/><path d="M28,42 L72,42 L67,90 L33,90 Z" fill="#f9a13c"/><g fill="#fdd08a" stroke-width="1.8"><rect x="37" y="48" width="12" height="12" transform="rotate(15 43 54)"/><rect x="53" y="60" width="12" height="12" transform="rotate(-12 59 66)"/></g><circle cx="26" cy="30" r="13" fill="#f6bd28"/><circle cx="26" cy="30" r="8.5" fill="#fdeaa0" stroke-width="1.5"/><path d="M26,22 L26,38 M18,30 L34,30" stroke-width="1.5"/>'],
    ['frietjes', '<g fill="#f9cd52"><rect x="25" y="26" width="9" height="40" transform="rotate(-10 29 46)"/><rect x="66" y="26" width="9" height="40" transform="rotate(10 70 46)"/><rect x="35" y="16" width="9" height="48" transform="rotate(-4 39 40)"/><rect x="56" y="18" width="9" height="46" transform="rotate(5 60 40)"/><rect x="46" y="11" width="9" height="50"/></g><path d="M20,46 Q50,64 80,46 L72,90 L28,90 Z" fill="#d62839"/><circle cx="50" cy="73" r="9" fill="#fff"/><path d="M46,74 Q50,79 54,74" fill="none" stroke-width="2"/><g fill="#2b2b2b" stroke="none"><circle cx="47" cy="70" r="1.5"/><circle cx="53" cy="70" r="1.5"/></g>'],
    ['pizza', '<path d="M14,28 Q50,8 86,28 L52,92 Z" fill="#f9cd52"/><path d="M10,30 Q8,20 16,18 Q50,2 84,18 Q92,20 90,30 Q86,36 80,32 Q50,18 20,32 Q14,36 10,30 Z" fill="#c98a4b"/><circle cx="37" cy="40" r="7" fill="#d62839"/><circle cx="62" cy="42" r="7" fill="#d62839"/><circle cx="51" cy="64" r="7" fill="#d62839"/><path d="M47,34 L53,32 M44,54 L49,51 M62,56 L58,59" stroke="#2d8a4e" stroke-width="4"/>'],
    ['wafel', '<rect x="16" y="26" width="68" height="58" rx="8" fill="#e0a458"/><g fill="#b87333" stroke-width="1.8"><rect x="23" y="33" width="14" height="12"/><rect x="43" y="33" width="14" height="12"/><rect x="63" y="33" width="14" height="12"/><rect x="23" y="50" width="14" height="11"/><rect x="43" y="50" width="14" height="11"/><rect x="63" y="50" width="14" height="11"/><rect x="23" y="66" width="14" height="11"/><rect x="43" y="66" width="14" height="11"/><rect x="63" y="66" width="14" height="11"/></g><path d="M31,46 C22,34 36,30 38,29 C38,18 50,19 50,10 C62,16 62,24 62,29 C76,32 74,46 66,47 Q48,56 31,46 Z" fill="#fff"/><path d="M39,31 Q50,37 61,30" fill="none" stroke-width="2"/><path d="M60,42 C52,36 55,30 60,33 C65,30 68,36 60,42 Z" fill="#d62839"/>'],
    ['kroon', '<path d="M16,78 L10,32 L32,52 L50,18 L68,52 L90,32 L84,78 Z" fill="#f6bd28"/><rect x="15" y="72" width="70" height="14" rx="3" fill="#f28c28"/><circle cx="10" cy="30" r="5" fill="#d62839"/><circle cx="50" cy="16" r="6" fill="#d62839"/><circle cx="90" cy="30" r="5" fill="#d62839"/><path d="M50,46 L57,56 L50,66 L43,56 Z" fill="#3fb6d9"/><circle cx="30" cy="79" r="3" fill="#fff"/><circle cx="50" cy="79" r="3" fill="#fff"/><circle cx="70" cy="79" r="3" fill="#fff"/>'],
    ['teddybeer', '<ellipse cx="33" cy="86" rx="11" ry="8" fill="#b87333"/><ellipse cx="67" cy="86" rx="11" ry="8" fill="#b87333"/><ellipse cx="24" cy="64" rx="8" ry="12" transform="rotate(30 24 64)" fill="#b87333"/><ellipse cx="76" cy="64" rx="8" ry="12" transform="rotate(-30 76 64)" fill="#b87333"/><ellipse cx="50" cy="70" rx="23" ry="21" fill="#b87333"/><ellipse cx="50" cy="73" rx="13" ry="13" fill="#ecc896"/><circle cx="29" cy="17" r="10" fill="#b87333"/><circle cx="71" cy="17" r="10" fill="#b87333"/><circle cx="29" cy="17" r="4" fill="#ecc896"/><circle cx="71" cy="17" r="4" fill="#ecc896"/><ellipse cx="50" cy="33" rx="27" ry="23" fill="#b87333"/><ellipse cx="50" cy="41" rx="12" ry="9" fill="#ecc896"/><ellipse cx="50" cy="37" rx="4" ry="3" fill="#2b2b2b"/><path d="M45,43 Q50,48 55,43" fill="none" stroke-width="2"/><circle cx="38" cy="29" r="3" fill="#2b2b2b"/><circle cx="62" cy="29" r="3" fill="#2b2b2b"/><path d="M50,57 L38,51 L38,64 Z M50,57 L62,51 L62,64 Z" fill="#d62839"/>'],
    ['piñata', '<path d="M52,4 L52,30" fill="none"/><path d="M26,66 L26,90 L37,90 L38,68 Z M60,68 L61,90 L72,90 L72,64 Z" fill="#7b4bb3"/><path d="M22,44 Q22,38 30,38 L58,38 L62,18 L60,6 L70,14 Q86,16 92,32 L88,40 L76,38 L74,70 L24,70 Z" fill="#f06ba0"/><path d="M23,50 L75,50 L74,60 L24,60 Z" fill="#f6bd28"/><path d="M61,24 L77,38 L76,48 L58,38 Z" fill="#3fb6d9"/><path d="M22,42 Q10,46 12,62" fill="none" stroke="#5fbf5a" stroke-width="6"/><circle cx="76" cy="25" r="2.8" fill="#2b2b2b"/><path d="M26,60 L30,66 L34,60 L38,66 L42,60 L46,66 L50,60 L54,66 L58,60 L62,66 L66,60 L70,66 L74,60" fill="none" stroke-width="2"/>'],
    ['discobal', '<path d="M50,4 L50,18"/><circle cx="50" cy="52" r="34" fill="#b9c8dc"/><g stroke="none"><path d="M33,40 L44,40 L43,52 L31,52 Z" fill="#f9a8c9"/><path d="M56,28 L64,28 L67,40 L57,40 Z" fill="#7fd3ea"/><path d="M57,52 L69,52 L67,64 L57,64 Z" fill="#f6bd28"/><path d="M33,64 L43,64 L44,76 L37,76 Z" fill="#b79be0"/></g><path d="M23,32 Q24,28 28,28 L72,28 M17,40 L83,40 M16,52 L84,52 M18,64 L82,64 M26,76 L74,76 M50,18 L50,86 M50,18 Q18,52 50,86 M50,18 Q82,52 50,86 M50,18 Q36,52 50,86 M50,18 Q64,52 50,86" fill="none" stroke-width="1.7"/><circle cx="50" cy="52" r="34" fill="none"/><rect x="44" y="12" width="12" height="7" fill="#7c8797"/><path d="M14,12 L14,24 M8,18 L20,18 M88,76 L88,88 M82,82 L94,82" stroke="#f6bd28" stroke-width="3.5"/>'],
    ['microfoon', '<path d="M42,48 L54,58 L24,92 Q18,94 14,88 Q12,84 15,80 Z" fill="#3d4a5c"/><circle cx="62" cy="34" r="25" fill="#c5cfdc"/><path d="M42,20 L80,52 M52,11 L86,40 M38,32 L68,58 M82,20 L48,55 M70,10 L39,43 M87,34 L62,59" stroke-width="1.7"/><path d="M41,45 L55,60" stroke="#f6bd28" stroke-width="7"/><path d="M35,64 L38,67" stroke="#d62839" stroke-width="6"/>'],
    ['gitaar', '<g transform="translate(6 8) scale(.88) rotate(40 50 50)"><rect x="45" y="-4" width="10" height="50" fill="#7a4a28"/><rect x="42" y="-12" width="16" height="13" rx="3" fill="#4d2f1a"/><path d="M50,40 C66,38 70,50 64,58 C80,66 76,96 50,96 C24,96 20,66 36,58 C30,50 34,38 50,40 Z" fill="#e58a35"/><circle cx="50" cy="63" r="8" fill="#4d2f1a"/><rect x="40" y="81" width="20" height="5" fill="#4d2f1a"/><path d="M47.5,0 L47.5,82 M52.5,0 L52.5,82" stroke="#fff3dc" stroke-width="1.3"/></g>'],
    ['muzieknoot', '<path d="M34,22 L80,12 L80,28 L34,38 Z" fill="#7b4bb3"/><path d="M34,24 L34,76 M80,14 L80,66" stroke-width="7"/><path d="M34,24 L34,76 M80,14 L80,66" stroke="#7b4bb3" stroke-width="3"/><ellipse cx="25" cy="77" rx="13" ry="10" transform="rotate(-18 25 77)" fill="#7b4bb3"/><ellipse cx="71" cy="67" rx="13" ry="10" transform="rotate(-18 71 67)" fill="#7b4bb3"/>'],
    ['uitnodiging', '<rect x="22" y="12" width="56" height="54" rx="2" fill="#fff3dc"/><path d="M50,42 C34,30 40,19 50,26 C60,19 66,30 50,42 Z" fill="#d62839"/><path d="M32,49 L68,49"/><path d="M12,42 L50,68 L88,42 L88,88 L12,88 Z" fill="#7fd3ea"/><path d="M12,88 L42,63 M88,88 L58,63" fill="none"/>'],
    ['kalender', '<rect x="16" y="18" width="68" height="68" rx="5" fill="#fff"/><path d="M16,38 L16,23 Q16,18 21,18 L79,18 Q84,18 84,23 L84,38 Z" fill="#d62839"/><path d="M33,11 L33,25 M67,11 L67,25" stroke-width="5"/><g fill="#dfe6ee" stroke="none"><rect x="23" y="45" width="10" height="9"/><rect x="38" y="45" width="10" height="9"/><rect x="53" y="45" width="10" height="9"/><rect x="68" y="45" width="10" height="9"/><rect x="23" y="59" width="10" height="9"/><rect x="68" y="59" width="10" height="9"/><rect x="23" y="73" width="10" height="8"/><rect x="38" y="73" width="10" height="8"/><rect x="68" y="73" width="10" height="8"/></g><path d="M50,82 C30,66 38,50 50,60 C62,50 70,66 50,82 Z" fill="#f06ba0"/>'],
    ['fototoestel', '<path d="M34,30 L40,18 L60,18 L66,30 Z" fill="#5b6b80"/><rect x="10" y="28" width="80" height="54" rx="8" fill="#3fb6d9"/><path d="M10,44 L90,44 L90,66 L10,66 Z" fill="#fff3dc"/><circle cx="50" cy="55" r="21" fill="#5b6b80"/><circle cx="50" cy="55" r="13" fill="#263445"/><circle cx="45" cy="50" r="4" fill="#fff" stroke="none"/><rect x="71" y="33" width="12" height="7" rx="1" fill="#f6bd28"/><rect x="17" y="22" width="12" height="6" rx="2" fill="#d62839"/>'],
    ['clown', '<g fill="#f28c28"><circle cx="19" cy="46" r="12"/><circle cx="81" cy="46" r="12"/><circle cx="20" cy="62" r="10"/><circle cx="80" cy="62" r="10"/></g><circle cx="50" cy="56" r="30" fill="#ffe3cc"/><path d="M36,30 L52,4 L64,30 Q50,24 36,30 Z" fill="#7b4bb3"/><circle cx="52" cy="6" r="5" fill="#f6bd28"/><path d="M28,66 Q50,60 72,66 Q68,84 50,84 Q32,84 28,66 Z" fill="#fff"/><path d="M35,69 Q50,78 65,69 Q62,79 50,79 Q38,79 35,69 Z" fill="#d62839" stroke-width="1.8"/><circle cx="50" cy="58" r="8" fill="#d62839"/><circle cx="38" cy="46" r="3.5" fill="#2b2b2b"/><circle cx="62" cy="46" r="3.5" fill="#2b2b2b"/><path d="M38,35 L38,39 M62,35 L62,39" stroke="#3d8bd4" stroke-width="4"/>'],
    ['goochelhoed', '<path d="M40,36 C30,14 34,4 40,6 C46,8 47,22 47,34 Z M58,36 C68,14 64,4 58,6 C52,8 52,22 52,34 Z" fill="#fff"/><circle cx="49" cy="40" r="15" fill="#fff"/><circle cx="43" cy="37" r="2.2" fill="#2b2b2b"/><circle cx="55" cy="37" r="2.2" fill="#2b2b2b"/><path d="M46,43 L52,43 L49,46 Z" fill="#f06ba0" stroke-width="1.5"/><path d="M22,54 L76,54 L71,90 L27,90 Z" fill="#33333d"/><path d="M23,60 L75,60 L74,70 L24,70 Z" fill="#d62839"/><ellipse cx="49" cy="54" rx="36" ry="6" fill="#33333d"/><path d="M72,42 L92,18" stroke-width="7"/><path d="M87,24 L92,18" stroke="#fff" stroke-width="4"/>'],
    ['springkasteel', '<path d="M22,42 L78,42 L78,74 L22,74 Z" fill="#7fd3ea"/><path d="M36,74 L36,60 Q50,44 64,60 L64,74 Z" fill="#4d2c78"/><rect x="10" y="30" width="18" height="48" rx="7" fill="#f06ba0"/><rect x="72" y="30" width="18" height="48" rx="7" fill="#f06ba0"/><path d="M8,32 L19,10 L30,32 Z M70,32 L81,10 L92,32 Z" fill="#7b4bb3"/><path d="M28,42 Q33,32 39,42 Q44,32 50,42 Q56,32 61,42 Q67,32 72,42" fill="#f6bd28"/><rect x="6" y="72" width="88" height="16" rx="8" fill="#f6bd28"/><path d="M28,73 L28,87 M50,73 L50,87 M72,73 L72,87" stroke-width="2"/>'],
    ['ballonhond', '<g fill="#3d8bd4"><ellipse cx="13" cy="42" rx="5" ry="13" transform="rotate(-20 13 42)"/><ellipse cx="25" cy="76" rx="7" ry="14"/><ellipse cx="37" cy="77" rx="7" ry="14"/><ellipse cx="62" cy="77" rx="7" ry="14"/><ellipse cx="74" cy="76" rx="7" ry="14"/><ellipse cx="46" cy="57" rx="28" ry="10"/><ellipse cx="68" cy="42" rx="7" ry="13"/><ellipse cx="60" cy="20" rx="7" ry="13" transform="rotate(-20 60 20)"/><ellipse cx="72" cy="18" rx="7" ry="13" transform="rotate(8 72 18)"/><ellipse cx="80" cy="32" rx="14" ry="8" transform="rotate(12 80 32)"/></g><path d="M28,54 Q38,50 48,51 M74,29 Q79,28 84,30" fill="none" stroke="#fff" stroke-width="3"/><circle cx="95" cy="35" r="3" fill="#2b2b2b"/>'],
    ['vuurwerk', '<path d="M36,58 L30,92" stroke-width="3"/><g stroke-width="5" fill="none"><path d="M60,26 L60,8 M60,48 L60,66 M49,37 L31,37 M71,37 L89,37 M52,29 L40,17 M68,29 L80,17 M52,45 L40,57 M68,45 L80,57" stroke="#d62839"/><path d="M25,62 L25,54 M25,76 L25,84 M18,69 L10,69 M32,69 L40,69 M20,64 L14,58 M30,64 L36,58 M20,74 L14,80 M30,74 L36,80" stroke="#3fb6d9" stroke-width="4"/></g><path d="M60,28 L63,34 L70,35 L65,40 L66,47 L60,43 L54,47 L55,40 L50,35 L57,34 Z" fill="#f6bd28"/><circle cx="25" cy="69" r="4" fill="#f6bd28"/><g fill="#7b4bb3" stroke-width="1.5"><circle cx="78" cy="78" r="4"/><circle cx="66" cy="86" r="3"/><circle cx="88" cy="68" r="3"/></g>'],
    ['pannenkoeken', '<ellipse cx="50" cy="82" rx="42" ry="8" fill="#dfe6ee"/><g fill="#e0a458"><rect x="19" y="66" width="62" height="13" rx="6.5"/><rect x="21" y="54" width="60" height="13" rx="6.5"/><rect x="18" y="42" width="62" height="13" rx="6.5"/></g><ellipse cx="50" cy="38" rx="31" ry="11" fill="#f0c07c"/><path d="M28,36 Q50,24 72,36 Q76,42 70,46 L70,58 Q66,64 63,57 L63,48 L42,49 L42,66 Q38,72 34,65 L34,47 Q24,44 28,36 Z" fill="#a8551e" stroke-width="2"/><path d="M41,30 L54,25 L63,33 L49,38 Z" fill="#fdeaa0"/>']
  ].map(([name, svg]) => ({name, svg: `<g stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${svg}</g>`})),

  // kaartnummer, dan 16 symbolen (rij per rij)
  kaarten: `
1;cupcake;lolly;fototoestel;snoepje;slinger;gitaar;goochelhoed;vuurwerk;confetti;microfoon;muzieknoot;toeter;pizza;piñata;taartpunt;taart
2;donut;fototoestel;cadeau;limonade;wafel;piñata;microfoon;popcorn;pizza;lolly;taart;toeter;kroon;muzieknoot;pannenkoeken;gitaar
3;muzieknoot;donut;toeter;lolly;snoepje;feesthoed;taartpunt;taart;pizza;kalender;frietjes;popcorn;uitnodiging;springkasteel;ballonhond;slinger
4;feesthoed;frietjes;confetti;donut;springkasteel;fototoestel;muzieknoot;ballon;uitnodiging;popcorn;cadeau;ballonhond;vuurwerk;snoepje;goochelhoed;wafel
5;wafel;taartpunt;ijsje;confetti;kroon;taart;goochelhoed;vuurwerk;donut;frietjes;ballon;fototoestel;popcorn;microfoon;piñata;springkasteel
6;wafel;frietjes;kaarsjes;kalender;ballonnen;slinger;gitaar;microfoon;popcorn;confetti;lolly;ballonhond;goochelhoed;cupcake;uitnodiging;taart
7;goochelhoed;lolly;clown;frietjes;cupcake;kroon;limonade;fototoestel;slinger;cadeau;ballonhond;gitaar;wafel;taartpunt;feesthoed;kalender
8;ballonhond;lolly;gitaar;donut;clown;confetti;fototoestel;muzieknoot;kalender;microfoon;kroon;piñata;uitnodiging;wafel;cadeau;vuurwerk
9;kalender;snoepje;confetti;goochelhoed;teddybeer;ballon;frietjes;clown;feesthoed;springkasteel;cupcake;uitnodiging;slinger;vuurwerk;ballonnen;ijsje
10;uitnodiging;limonade;goochelhoed;kroon;taartpunt;piñata;microfoon;pannenkoeken;snoepje;lolly;confetti;discobal;ballonnen;teddybeer;pizza;gitaar
11;lolly;cupcake;discobal;taart;feesthoed;toeter;limonade;kaarsjes;ballon;springkasteel;gitaar;muzieknoot;frietjes;ballonhond;kroon;teddybeer
12;muzieknoot;discobal;vuurwerk;toeter;kroon;gitaar;microfoon;springkasteel;taartpunt;ballonnen;pizza;pannenkoeken;piñata;feesthoed;clown;wafel
13;vuurwerk;kaarsjes;ijsje;wafel;fototoestel;frietjes;ballon;springkasteel;cupcake;feesthoed;pannenkoeken;clown;kroon;cadeau;discobal;ballonhond
14;popcorn;lolly;goochelhoed;ballonnen;slinger;springkasteel;piñata;limonade;clown;discobal;pizza;wafel;vuurwerk;muzieknoot;pannenkoeken;donut
15;uitnodiging;snoepje;cupcake;confetti;popcorn;muzieknoot;pannenkoeken;toeter;pizza;taart;vuurwerk;kaarsjes;piñata;springkasteel;frietjes;limonade
16;kroon;muzieknoot;limonade;ballonnen;ijsje;taart;pannenkoeken;discobal;cadeau;kaarsjes;piñata;springkasteel;ballon;wafel;microfoon;cupcake
17;slinger;pizza;piñata;vuurwerk;limonade;kalender;pannenkoeken;lolly;cupcake;donut;popcorn;ijsje;frietjes;goochelhoed;taartpunt;teddybeer
18;limonade;cadeau;fototoestel;ballon;kroon;donut;muzieknoot;teddybeer;pannenkoeken;feesthoed;ijsje;taartpunt;clown;piñata;vuurwerk;snoepje
19;pizza;fototoestel;confetti;snoepje;kalender;ijsje;toeter;cadeau;goochelhoed;taart;uitnodiging;kaarsjes;springkasteel;ballon;discobal;ballonhond
20;kaarsjes;popcorn;taartpunt;ballonnen;ballon;frietjes;cupcake;pannenkoeken;discobal;snoepje;pizza;springkasteel;taart;toeter;slinger;feesthoed
21;cadeau;ballonnen;cupcake;springkasteel;kalender;ijsje;popcorn;limonade;discobal;donut;snoepje;kaarsjes;taart;confetti;teddybeer;taartpunt
22;kaarsjes;pizza;gitaar;kroon;limonade;pannenkoeken;cupcake;toeter;ballonnen;piñata;clown;lolly;microfoon;ijsje;discobal;slinger
23;cadeau;kaarsjes;cupcake;teddybeer;kroon;ballon;snoepje;feesthoed;kalender;uitnodiging;gitaar;ballonhond;confetti;taartpunt;fototoestel;microfoon
24;kaarsjes;vuurwerk;microfoon;piñata;goochelhoed;kroon;ijsje;ballonnen;springkasteel;fototoestel;uitnodiging;teddybeer;popcorn;pannenkoeken;limonade;confetti
25;ballon;muzieknoot;ijsje;donut;pizza;goochelhoed;clown;taart;slinger;gitaar;snoepje;wafel;toeter;teddybeer;discobal;feesthoed
26;ballonnen;clown;ijsje;cadeau;ballon;snoepje;ballonhond;teddybeer;pizza;kalender;discobal;microfoon;taartpunt;limonade;donut;lolly
27;kaarsjes;ballon;ballonhond;limonade;teddybeer;wafel;frietjes;ballonnen;popcorn;ijsje;uitnodiging;cadeau;kalender;clown;donut;feesthoed
28;uitnodiging;donut;microfoon;frietjes;fototoestel;clown;ijsje;ballonnen;taart;slinger;popcorn;confetti;cadeau;wafel;snoepje;toeter
29;donut;confetti;clown;kalender;kaarsjes;ballonhond;taartpunt;popcorn;vuurwerk;discobal;toeter;fototoestel;goochelhoed;slinger;teddybeer;gitaar
30;ballonhond;gitaar;cadeau;discobal;muzieknoot;kaarsjes;uitnodiging;pannenkoeken;toeter;cupcake;kalender;ballonnen;feesthoed;teddybeer;lolly;slinger
31;frietjes;muzieknoot;taart;vuurwerk;pannenkoeken;donut;kroon;gitaar;snoepje;teddybeer;kalender;toeter;taartpunt;ballonhond;wafel;limonade
32;toeter;wafel;lolly;frietjes;ballon;slinger;fototoestel;springkasteel;kalender;pizza;vuurwerk;microfoon;clown;teddybeer;pannenkoeken;taart
33;gitaar;kroon;goochelhoed;ballonnen;muzieknoot;cadeau;ijsje;uitnodiging;popcorn;feesthoed;pizza;ballon;piñata;microfoon;slinger;kalender
34;cupcake;cadeau;ballonhond;snoepje;popcorn;taart;lolly;frietjes;teddybeer;discobal;piñata;pannenkoeken;goochelhoed;clown;muzieknoot;fototoestel
35;ballonhond;fototoestel;wafel;springkasteel;piñata;gitaar;muzieknoot;limonade;ballon;uitnodiging;feesthoed;cupcake;pizza;taart;slinger;microfoon
36;taartpunt;feesthoed;wafel;gitaar;ballonnen;uitnodiging;confetti;kaarsjes;discobal;microfoon;limonade;clown;slinger;springkasteel;lolly;fototoestel
37;cadeau;goochelhoed;kaarsjes;toeter;kroon;lolly;ijsje;taartpunt;snoepje;uitnodiging;popcorn;pizza;taart;gitaar;vuurwerk;clown
38;pannenkoeken;frietjes;kroon;ballon;ballonnen;confetti;donut;toeter;cadeau;feesthoed;vuurwerk;lolly;piñata;kalender;slinger;taartpunt
39;kalender;muzieknoot;ijsje;cupcake;taartpunt;ballonnen;ballonhond;feesthoed;fototoestel;piñata;toeter;goochelhoed;wafel;kaarsjes;springkasteel;donut
40;confetti;clown;limonade;uitnodiging;taart;snoepje;springkasteel;gitaar;taartpunt;slinger;frietjes;lolly;goochelhoed;pannenkoeken;ballonhond;ballon
41;confetti;microfoon;snoepje;wafel;cupcake;muzieknoot;springkasteel;feesthoed;pizza;vuurwerk;limonade;donut;discobal;teddybeer;popcorn;kroon
42;confetti;cupcake;ijsje;pizza;lolly;uitnodiging;fototoestel;ballonhond;kaarsjes;goochelhoed;pannenkoeken;muzieknoot;kalender;kroon;teddybeer;donut
43;microfoon;slinger;vuurwerk;ballon;frietjes;cadeau;pizza;discobal;kaarsjes;toeter;teddybeer;ijsje;pannenkoeken;confetti;snoepje;piñata
44;donut;pannenkoeken;piñata;discobal;kroon;popcorn;confetti;ballonhond;ballonnen;ballon;kalender;cupcake;taart;clown;limonade;fototoestel
45;wafel;limonade;donut;ballonhond;springkasteel;discobal;kalender;uitnodiging;ijsje;cadeau;vuurwerk;cupcake;microfoon;gitaar;feesthoed;goochelhoed
46;gitaar;popcorn;piñata;ballon;cadeau;taartpunt;muzieknoot;fototoestel;ballonnen;uitnodiging;toeter;teddybeer;clown;pannenkoeken;springkasteel;frietjes
47;ballonnen;popcorn;discobal;muzieknoot;taartpunt;lolly;vuurwerk;taart;toeter;teddybeer;goochelhoed;ballon;slinger;frietjes;ballonhond;ijsje
48;microfoon;vuurwerk;kaarsjes;feesthoed;ballonhond;clown;popcorn;lolly;ballonnen;discobal;kroon;frietjes;pizza;teddybeer;uitnodiging;snoepje
49;muzieknoot;frietjes;ballonnen;snoepje;taart;ijsje;cadeau;piñata;kaarsjes;gitaar;kalender;taartpunt;donut;fototoestel;ballon;pizza
50;popcorn;microfoon;confetti;uitnodiging;piñata;pizza;wafel;ballon;cadeau;kaarsjes;taartpunt;ijsje;clown;limonade;toeter;cupcake
51;feesthoed;goochelhoed;slinger;kalender;pizza;vuurwerk;discobal;fototoestel;snoepje;springkasteel;gitaar;limonade;kroon;kaarsjes;pannenkoeken;frietjes
52;slinger;ballonhond;wafel;pannenkoeken;uitnodiging;toeter;kaarsjes;kalender;clown;vuurwerk;snoepje;microfoon;goochelhoed;gitaar;muzieknoot;springkasteel
53;teddybeer;clown;slinger;confetti;wafel;springkasteel;piñata;taartpunt;kroon;taart;snoepje;goochelhoed;popcorn;feesthoed;cupcake;toeter
54;feesthoed;gitaar;ballon;ijsje;popcorn;toeter;cadeau;donut;teddybeer;confetti;fototoestel;vuurwerk;pannenkoeken;lolly;uitnodiging;taart
55;piñata;taartpunt;discobal;teddybeer;ballonnen;kalender;pizza;frietjes;kroon;cadeau;wafel;ballonhond;taart;ijsje;goochelhoed;springkasteel
56;kroon;pannenkoeken;ballonhond;pizza;fototoestel;feesthoed;lolly;taart;wafel;slinger;ballonnen;vuurwerk;kaarsjes;cupcake;taartpunt;muzieknoot
57;teddybeer;goochelhoed;kroon;fototoestel;lolly;ballonnen;microfoon;toeter;donut;cupcake;wafel;discobal;limonade;muzieknoot;slinger;ballon
58;confetti;kaarsjes;wafel;snoepje;goochelhoed;slinger;frietjes;cadeau;discobal;cupcake;toeter;lolly;uitnodiging;limonade;pannenkoeken;fototoestel
59;ijsje;ballonhond;donut;feesthoed;snoepje;springkasteel;clown;microfoon;muzieknoot;pannenkoeken;limonade;kaarsjes;ballonnen;popcorn;pizza;taart
60;gitaar;limonade;clown;piñata;kaarsjes;goochelhoed;vuurwerk;kalender;frietjes;taartpunt;teddybeer;microfoon;ballonhond;taart;feesthoed;springkasteel
61;microfoon;uitnodiging;ijsje;toeter;snoepje;gitaar;kalender;taartpunt;springkasteel;discobal;fototoestel;donut;kroon;slinger;muzieknoot;confetti
62;donut;cupcake;ijsje;clown;piñata;gitaar;frietjes;cadeau;popcorn;taartpunt;lolly;feesthoed;muzieknoot;discobal;kalender;microfoon
63;wafel;feesthoed;snoepje;piñata;slinger;pannenkoeken;frietjes;ballonnen;teddybeer;kroon;limonade;pizza;kaarsjes;taart;donut;confetti
64;cadeau;kroon;cupcake;confetti;wafel;ijsje;ballonnen;teddybeer;ballonhond;uitnodiging;toeter;pizza;ballon;discobal;lolly;vuurwerk
65;teddybeer;piñata;donut;vuurwerk;muzieknoot;popcorn;kalender;lolly;fototoestel;cupcake;clown;kaarsjes;toeter;uitnodiging;ballon;limonade
66;taartpunt;microfoon;ijsje;goochelhoed;pizza;kaarsjes;feesthoed;vuurwerk;wafel;ballon;confetti;ballonnen;fototoestel;snoepje;kalender;limonade
67;gitaar;wafel;lolly;springkasteel;popcorn;goochelhoed;taart;microfoon;clown;cadeau;slinger;ballon;uitnodiging;kroon;donut;teddybeer
68;uitnodiging;taart;ballonhond;pannenkoeken;snoepje;microfoon;pizza;gitaar;slinger;clown;confetti;piñata;popcorn;feesthoed;cadeau;discobal
69;cadeau;lolly;toeter;frietjes;pizza;muzieknoot;confetti;cupcake;fototoestel;taartpunt;limonade;clown;ballonnen;teddybeer;feesthoed;vuurwerk
70;springkasteel;discobal;kalender;taart;ijsje;piñata;kaarsjes;slinger;kroon;popcorn;cadeau;gitaar;donut;ballonhond;ballon;vuurwerk
71;uitnodiging;frietjes;teddybeer;discobal;microfoon;pizza;cupcake;slinger;clown;popcorn;springkasteel;donut;fototoestel;goochelhoed;muzieknoot;taartpunt
72;ballonhond;wafel;snoepje;ballon;kroon;lolly;discobal;springkasteel;uitnodiging;cadeau;pannenkoeken;piñata;popcorn;taartpunt;limonade;vuurwerk
73;cadeau;snoepje;ballonhond;donut;goochelhoed;kalender;lolly;clown;confetti;pannenkoeken;gitaar;ballonnen;ijsje;toeter;wafel;cupcake
74;microfoon;piñata;fototoestel;toeter;clown;kroon;ijsje;frietjes;teddybeer;feesthoed;gitaar;limonade;donut;discobal;confetti;taart
75;feesthoed;ijsje;pannenkoeken;discobal;ballonhond;confetti;gitaar;muzieknoot;piñata;lolly;snoepje;ballon;kaarsjes;popcorn;springkasteel;goochelhoed
76;donut;pizza;kalender;clown;kaarsjes;uitnodiging;frietjes;feesthoed;microfoon;ballon;vuurwerk;toeter;taart;confetti;ballonnen;muzieknoot
77;frietjes;popcorn;pizza;wafel;cupcake;taartpunt;ballonnen;ballonhond;snoepje;gitaar;microfoon;limonade;fototoestel;springkasteel;kaarsjes;teddybeer
78;gitaar;limonade;kroon;frietjes;toeter;ballon;goochelhoed;piñata;kalender;taartpunt;cadeau;cupcake;muzieknoot;springkasteel;ijsje;vuurwerk
79;slinger;ballonhond;pannenkoeken;microfoon;clown;snoepje;pizza;kroon;cupcake;kaarsjes;donut;cadeau;taartpunt;goochelhoed;feesthoed;toeter
80;ballon;kaarsjes;slinger;uitnodiging;kalender;discobal;taartpunt;snoepje;taart;limonade;fototoestel;lolly;kroon;frietjes;ballonnen;teddybeer
81;springkasteel;confetti;ijsje;teddybeer;microfoon;kalender;goochelhoed;toeter;donut;muzieknoot;pannenkoeken;taart;slinger;ballonnen;vuurwerk;cadeau
82;donut;piñata;slinger;ballon;pannenkoeken;cupcake;ballonhond;wafel;gitaar;frietjes;ijsje;fototoestel;toeter;lolly;popcorn;springkasteel
83;feesthoed;ballonnen;fototoestel;lolly;popcorn;taartpunt;limonade;uitnodiging;frietjes;wafel;ijsje;piñata;pizza;cupcake;kroon;discobal
84;pannenkoeken;cupcake;clown;teddybeer;piñata;kroon;taart;confetti;snoepje;uitnodiging;muzieknoot;kalender;gitaar;discobal;vuurwerk;ijsje
85;pannenkoeken;limonade;teddybeer;taart;confetti;ballonnen;uitnodiging;vuurwerk;popcorn;ballonhond;clown;fototoestel;gitaar;muzieknoot;pizza;wafel
86;lolly;toeter;cupcake;snoepje;popcorn;ballon;pannenkoeken;kalender;springkasteel;taart;vuurwerk;goochelhoed;discobal;microfoon;kroon;confetti
87;gitaar;taartpunt;discobal;limonade;feesthoed;ballonhond;donut;muzieknoot;popcorn;uitnodiging;toeter;kaarsjes;frietjes;microfoon;goochelhoed;ballonnen
88;frietjes;pizza;confetti;piñata;clown;feesthoed;cadeau;ballon;teddybeer;slinger;kaarsjes;ballonhond;goochelhoed;lolly;springkasteel;fototoestel
89;limonade;uitnodiging;ballonnen;fototoestel;piñata;goochelhoed;slinger;kalender;ballonhond;vuurwerk;taartpunt;cupcake;ballon;cadeau;microfoon;pannenkoeken
90;ballon;clown;teddybeer;kaarsjes;lolly;wafel;cadeau;ballonnen;vuurwerk;muzieknoot;goochelhoed;snoepje;slinger;kroon;kalender;pizza
91;microfoon;slinger;feesthoed;popcorn;kroon;kaarsjes;ijsje;wafel;gitaar;muzieknoot;taartpunt;taart;pannenkoeken;frietjes;uitnodiging;snoepje
92;limonade;taart;discobal;ijsje;slinger;ballon;confetti;feesthoed;pizza;muzieknoot;wafel;fototoestel;donut;cupcake;cadeau;pannenkoeken
93;feesthoed;pannenkoeken;piñata;uitnodiging;ballon;springkasteel;ballonhond;frietjes;taartpunt;gitaar;lolly;taart;kalender;cupcake;ballonnen;donut
94;vuurwerk;kaarsjes;springkasteel;cadeau;fototoestel;lolly;ballonnen;wafel;teddybeer;discobal;toeter;clown;popcorn;ijsje;piñata;snoepje
95;kaarsjes;microfoon;ijsje;gitaar;ballonhond;pizza;feesthoed;kroon;kalender;clown;frietjes;toeter;lolly;limonade;popcorn;confetti
96;taart;microfoon;confetti;cadeau;donut;gitaar;goochelhoed;fototoestel;clown;uitnodiging;cupcake;teddybeer;slinger;pizza;toeter;pannenkoeken
97;vuurwerk;muzieknoot;microfoon;clown;kroon;teddybeer;kalender;discobal;uitnodiging;springkasteel;limonade;wafel;fototoestel;taartpunt;snoepje;piñata
98;vuurwerk;confetti;toeter;springkasteel;cupcake;wafel;ijsje;goochelhoed;frietjes;taart;feesthoed;donut;ballonhond;kroon;muzieknoot;discobal
99;fototoestel;kaarsjes;teddybeer;lolly;goochelhoed;snoepje;pizza;ballon;popcorn;confetti;slinger;cadeau;taartpunt;taart;donut;kalender
100;taart;kalender;pizza;confetti;kroon;lolly;ballon;vuurwerk;feesthoed;slinger;gitaar;donut;ballonnen;wafel;popcorn;microfoon
101;cupcake;kaarsjes;frietjes;clown;uitnodiging;toeter;springkasteel;pannenkoeken;limonade;taartpunt;donut;lolly;ijsje;kroon;kalender;snoepje
102;pizza;ballonhond;vuurwerk;fototoestel;popcorn;piñata;pannenkoeken;gitaar;goochelhoed;feesthoed;toeter;discobal;ballon;kalender;uitnodiging;wafel
103;clown;taartpunt;ballonhond;kroon;donut;goochelhoed;teddybeer;muzieknoot;ballon;slinger;kaarsjes;cupcake;taart;ballonnen;piñata;uitnodiging
104;goochelhoed;ballon;toeter;snoepje;wafel;feesthoed;vuurwerk;limonade;piñata;lolly;pizza;cadeau;springkasteel;teddybeer;microfoon;gitaar
105;pannenkoeken;piñata;toeter;confetti;microfoon;vuurwerk;kalender;limonade;popcorn;lolly;wafel;muzieknoot;clown;frietjes;discobal;ijsje
106;clown;vuurwerk;muzieknoot;kroon;cadeau;microfoon;fototoestel;springkasteel;gitaar;wafel;snoepje;goochelhoed;ballonnen;kalender;popcorn;ijsje
107;fototoestel;limonade;wafel;kaarsjes;goochelhoed;snoepje;gitaar;confetti;ballonnen;taart;donut;discobal;muzieknoot;microfoon;pannenkoeken;slinger
108;pizza;taart;ballonhond;fototoestel;muzieknoot;microfoon;toeter;clown;taartpunt;lolly;cupcake;uitnodiging;wafel;ijsje;frietjes;springkasteel
109;discobal;cupcake;clown;limonade;kaarsjes;ballon;pizza;frietjes;lolly;taart;feesthoed;popcorn;cadeau;ballonhond;confetti;ballonnen
110;frietjes;vuurwerk;ijsje;cupcake;donut;feesthoed;cadeau;slinger;kaarsjes;piñata;confetti;taartpunt;fototoestel;gitaar;uitnodiging;goochelhoed
111;ballonnen;limonade;slinger;pannenkoeken;ballonhond;toeter;muzieknoot;teddybeer;springkasteel;snoepje;pizza;kalender;piñata;taartpunt;popcorn;cadeau
112;limonade;discobal;frietjes;feesthoed;kaarsjes;snoepje;ballonnen;kroon;fototoestel;piñata;kalender;cupcake;toeter;vuurwerk;confetti;taartpunt
113;slinger;kaarsjes;discobal;pizza;teddybeer;limonade;frietjes;ijsje;wafel;uitnodiging;cadeau;pannenkoeken;springkasteel;confetti;ballonnen;ballonhond
114;microfoon;discobal;donut;teddybeer;feesthoed;muzieknoot;snoepje;goochelhoed;kaarsjes;ballon;kroon;cadeau;piñata;taartpunt;kalender;slinger
115;ijsje;teddybeer;slinger;kroon;springkasteel;fototoestel;vuurwerk;cupcake;taart;clown;pizza;ballonhond;gitaar;goochelhoed;toeter;taartpunt
116;taart;teddybeer;springkasteel;clown;toeter;lolly;ballon;frietjes;donut;snoepje;feesthoed;kroon;muzieknoot;pannenkoeken;ijsje;microfoon
117;frietjes;uitnodiging;cupcake;wafel;ballon;gitaar;popcorn;kroon;confetti;muzieknoot;goochelhoed;kaarsjes;pannenkoeken;limonade;ijsje;cadeau
118;cupcake;ballon;ballonhond;fototoestel;lolly;piñata;muzieknoot;springkasteel;teddybeer;uitnodiging;discobal;ijsje;ballonnen;snoepje;pizza;popcorn
119;discobal;uitnodiging;donut;taartpunt;toeter;goochelhoed;pannenkoeken;vuurwerk;ijsje;clown;ballonhond;kalender;kroon;pizza;microfoon;ballonnen
120;clown;snoepje;piñata;cadeau;wafel;feesthoed;cupcake;ballon;slinger;donut;taart;limonade;vuurwerk;frietjes;kalender;microfoon
121;kroon;ballonnen;clown;lolly;uitnodiging;gitaar;kalender;feesthoed;taartpunt;microfoon;popcorn;pannenkoeken;limonade;kaarsjes;taart;cadeau
122;gitaar;snoepje;teddybeer;donut;taart;piñata;wafel;limonade;discobal;clown;slinger;confetti;goochelhoed;vuurwerk;kroon;ballonhond
123;donut;kaarsjes;lolly;taartpunt;frietjes;ballon;wafel;cadeau;goochelhoed;toeter;springkasteel;fototoestel;cupcake;pizza;popcorn;feesthoed
124;vuurwerk;fototoestel;slinger;uitnodiging;springkasteel;popcorn;lolly;piñata;kaarsjes;pizza;ballonhond;taart;cupcake;ballonnen;donut;kalender
125;microfoon;cadeau;ijsje;uitnodiging;feesthoed;taartpunt;muzieknoot;lolly;popcorn;pizza;fototoestel;pannenkoeken;gitaar;ballonhond;ballonnen;confetti
126;frietjes;kaarsjes;teddybeer;muzieknoot;snoepje;discobal;donut;springkasteel;uitnodiging;ijsje;taartpunt;popcorn;wafel;gitaar;vuurwerk;cupcake
127;piñata;kalender;goochelhoed;discobal;taart;limonade;ballonhond;lolly;muzieknoot;cadeau;toeter;pannenkoeken;confetti;clown;ballon;springkasteel
128;springkasteel;frietjes;confetti;feesthoed;snoepje;donut;ballonnen;slinger;muzieknoot;ballonhond;ijsje;toeter;limonade;fototoestel;pannenkoeken;teddybeer
129;piñata;pannenkoeken;teddybeer;microfoon;clown;cupcake;kaarsjes;wafel;popcorn;taartpunt;feesthoed;toeter;gitaar;taart;cadeau;discobal
130;limonade;frietjes;discobal;slinger;teddybeer;lolly;ballon;gitaar;pizza;fototoestel;uitnodiging;popcorn;kroon;vuurwerk;clown;goochelhoed
131;ballonnen;kalender;pizza;slinger;discobal;fototoestel;pannenkoeken;ballonhond;taart;piñata;teddybeer;frietjes;donut;confetti;goochelhoed;muzieknoot
132;ballonnen;snoepje;frietjes;wafel;taart;toeter;cupcake;gitaar;clown;feesthoed;cadeau;ballon;kroon;confetti;springkasteel;limonade
133;frietjes;ijsje;ballonnen;goochelhoed;limonade;donut;slinger;muzieknoot;cadeau;lolly;kroon;uitnodiging;pizza;confetti;taart;taartpunt
134;confetti;vuurwerk;kalender;ijsje;gitaar;lolly;feesthoed;slinger;piñata;ballon;ballonnen;discobal;kaarsjes;cupcake;ballonhond;wafel
135;confetti;pannenkoeken;popcorn;goochelhoed;slinger;uitnodiging;snoepje;vuurwerk;ballonhond;toeter;fototoestel;cupcake;ijsje;clown;microfoon;ballon
136;cadeau;wafel;fototoestel;uitnodiging;muzieknoot;limonade;kroon;kaarsjes;gitaar;springkasteel;pannenkoeken;teddybeer;kalender;toeter;popcorn;vuurwerk
137;taartpunt;teddybeer;discobal;kalender;piñata;lolly;taart;feesthoed;ballonnen;frietjes;microfoon;donut;slinger;springkasteel;vuurwerk;pizza
138;clown;donut;cadeau;lolly;feesthoed;ijsje;confetti;kaarsjes;ballon;springkasteel;goochelhoed;popcorn;snoepje;uitnodiging;pizza;microfoon
139;microfoon;pannenkoeken;piñata;wafel;gitaar;teddybeer;uitnodiging;ballon;muzieknoot;ballonhond;popcorn;donut;kroon;kalender;pizza;snoepje
140;taartpunt;kroon;ballonhond;goochelhoed;taart;cadeau;clown;kalender;muzieknoot;kaarsjes;popcorn;cupcake;toeter;fototoestel;microfoon;ballonnen
141;pannenkoeken;ballonhond;frietjes;lolly;cadeau;limonade;feesthoed;taart;kroon;confetti;slinger;springkasteel;taartpunt;muzieknoot;piñata;wafel
142;donut;pannenkoeken;kaarsjes;piñata;uitnodiging;toeter;springkasteel;vuurwerk;gitaar;teddybeer;snoepje;discobal;goochelhoed;ballonnen;pizza;ijsje
143;snoepje;ballon;limonade;uitnodiging;taart;ijsje;wafel;vuurwerk;microfoon;lolly;pannenkoeken;fototoestel;discobal;cupcake;piñata;slinger
144;springkasteel;confetti;frietjes;limonade;goochelhoed;kaarsjes;gitaar;toeter;ijsje;ballon;discobal;feesthoed;clown;taartpunt;cupcake;popcorn
145;goochelhoed;taart;pizza;teddybeer;frietjes;cadeau;cupcake;pannenkoeken;microfoon;taartpunt;ballonnen;fototoestel;kaarsjes;kroon;snoepje;ballon
146;feesthoed;gitaar;taartpunt;wafel;frietjes;discobal;kroon;donut;uitnodiging;fototoestel;lolly;clown;ballon;teddybeer;microfoon;muzieknoot
147;microfoon;confetti;goochelhoed;pizza;kaarsjes;limonade;lolly;wafel;uitnodiging;discobal;muzieknoot;cadeau;slinger;kalender;gitaar;vuurwerk
148;discobal;donut;cupcake;kaarsjes;clown;kalender;fototoestel;taartpunt;lolly;springkasteel;pannenkoeken;toeter;teddybeer;confetti;feesthoed;piñata
149;cupcake;clown;piñata;toeter;frietjes;ijsje;vuurwerk;ballonnen;snoepje;donut;kalender;ballonhond;slinger;muzieknoot;popcorn;kroon
150;microfoon;frietjes;pizza;vuurwerk;cadeau;pannenkoeken;taartpunt;toeter;wafel;kalender;feesthoed;limonade;taart;ijsje;piñata;gitaar
151;clown;toeter;ballon;slinger;piñata;wafel;fototoestel;snoepje;springkasteel;confetti;limonade;muzieknoot;kaarsjes;pizza;ballonhond;ballonnen
152;snoepje;toeter;teddybeer;ijsje;popcorn;taartpunt;springkasteel;cupcake;lolly;muzieknoot;microfoon;ballonnen;feesthoed;kalender;confetti;gitaar
153;ballonnen;slinger;fototoestel;piñata;snoepje;cupcake;kroon;muzieknoot;ballonhond;taart;limonade;wafel;goochelhoed;donut;cadeau;popcorn
154;lolly;uitnodiging;popcorn;vuurwerk;kaarsjes;clown;ballon;toeter;pannenkoeken;wafel;microfoon;donut;goochelhoed;cadeau;ballonhond;discobal
155;feesthoed;pizza;limonade;gitaar;kalender;slinger;ijsje;snoepje;cupcake;confetti;taartpunt;uitnodiging;teddybeer;ballonnen;fototoestel;taart
156;ballon;gitaar;ballonhond;frietjes;ijsje;taartpunt;ballonnen;goochelhoed;microfoon;teddybeer;feesthoed;kroon;wafel;springkasteel;slinger;uitnodiging
157;feesthoed;frietjes;springkasteel;ballonhond;lolly;wafel;gitaar;clown;toeter;teddybeer;kalender;donut;piñata;ballon;vuurwerk;confetti
158;popcorn;lolly;uitnodiging;clown;cadeau;pizza;donut;cupcake;limonade;goochelhoed;taartpunt;discobal;kalender;pannenkoeken;ballonhond;fototoestel
159;discobal;snoepje;uitnodiging;cadeau;springkasteel;taart;ijsje;limonade;toeter;ballon;kroon;vuurwerk;donut;ballonhond;clown;teddybeer
160;kroon;slinger;frietjes;piñata;gitaar;popcorn;snoepje;taart;lolly;wafel;cadeau;discobal;kaarsjes;pizza;muzieknoot;vuurwerk
161;teddybeer;microfoon;goochelhoed;donut;kroon;toeter;pannenkoeken;taart;popcorn;fototoestel;confetti;limonade;kaarsjes;kalender;cupcake;feesthoed
162;pannenkoeken;ballon;ballonnen;popcorn;frietjes;uitnodiging;donut;discobal;ijsje;cupcake;taart;limonade;springkasteel;gitaar;vuurwerk;kroon
163;microfoon;confetti;kroon;popcorn;muzieknoot;teddybeer;pizza;snoepje;pannenkoeken;fototoestel;piñata;clown;ballonhond;slinger;vuurwerk;lolly
164;feesthoed;cupcake;teddybeer;springkasteel;cadeau;snoepje;fototoestel;piñata;wafel;muzieknoot;taartpunt;clown;frietjes;slinger;ballonhond;uitnodiging
165;toeter;kaarsjes;piñata;springkasteel;kalender;popcorn;teddybeer;discobal;microfoon;limonade;pizza;pannenkoeken;ballonnen;frietjes;goochelhoed;ballon
166;springkasteel;popcorn;taart;ballonnen;confetti;cadeau;uitnodiging;kroon;fototoestel;ballon;taartpunt;microfoon;kaarsjes;lolly;piñata;slinger
167;wafel;muzieknoot;gitaar;kaarsjes;piñata;slinger;ballonhond;ballon;goochelhoed;kalender;microfoon;clown;ijsje;cadeau;taart;taartpunt
168;lolly;goochelhoed;snoepje;feesthoed;kroon;limonade;wafel;ballonnen;pizza;ijsje;springkasteel;fototoestel;toeter;teddybeer;cupcake;pannenkoeken
169;confetti;snoepje;ijsje;ballonnen;kaarsjes;kalender;discobal;pannenkoeken;taartpunt;goochelhoed;toeter;gitaar;ballonhond;muzieknoot;limonade;vuurwerk
170;ijsje;kaarsjes;kroon;uitnodiging;taart;cadeau;lolly;donut;cupcake;teddybeer;feesthoed;discobal;clown;confetti;frietjes;taartpunt
171;slinger;frietjes;vuurwerk;wafel;uitnodiging;pannenkoeken;kalender;snoepje;lolly;muzieknoot;ijsje;gitaar;fototoestel;ballon;kaarsjes;pizza
172;ballon;donut;cadeau;microfoon;wafel;ballonhond;piñata;springkasteel;kalender;taartpunt;fototoestel;feesthoed;discobal;clown;ballonnen;popcorn
173;confetti;vuurwerk;limonade;kroon;feesthoed;taartpunt;ballonhond;discobal;gitaar;ballon;kaarsjes;microfoon;taart;toeter;slinger;popcorn
174;wafel;discobal;snoepje;clown;pizza;slinger;frietjes;microfoon;donut;muzieknoot;gitaar;springkasteel;limonade;cadeau;toeter;cupcake
175;teddybeer;muzieknoot;kaarsjes;taart;toeter;ballon;piñata;donut;springkasteel;ballonnen;wafel;popcorn;vuurwerk;feesthoed;pannenkoeken;pizza
176;gitaar;popcorn;frietjes;kalender;uitnodiging;confetti;vuurwerk;feesthoed;snoepje;fototoestel;lolly;clown;goochelhoed;microfoon;discobal;taartpunt
177;donut;ballonhond;limonade;pannenkoeken;kroon;piñata;frietjes;toeter;cadeau;lolly;snoepje;fototoestel;ijsje;springkasteel;vuurwerk;pizza
178;microfoon;cupcake;cadeau;clown;kalender;muzieknoot;teddybeer;wafel;taartpunt;popcorn;goochelhoed;frietjes;slinger;vuurwerk;kaarsjes;pannenkoeken
179;toeter;goochelhoed;ballon;uitnodiging;limonade;wafel;fototoestel;muzieknoot;snoepje;kroon;cupcake;donut;confetti;pizza;gitaar;taartpunt
180;slinger;limonade;cadeau;taart;kalender;feesthoed;piñata;ballonhond;pizza;uitnodiging;goochelhoed;lolly;springkasteel;ijsje;cupcake;teddybeer
181;ballonhond;ijsje;kaarsjes;confetti;frietjes;microfoon;piñata;cupcake;clown;kroon;ballonnen;teddybeer;fototoestel;taart;pizza;kalender
182;ijsje;taart;slinger;kroon;fototoestel;cadeau;microfoon;clown;donut;discobal;cupcake;feesthoed;springkasteel;pizza;snoepje;kalender
183;confetti;clown;ballonnen;taartpunt;pannenkoeken;goochelhoed;teddybeer;wafel;discobal;lolly;kaarsjes;taart;vuurwerk;kroon;toeter;uitnodiging
184;donut;piñata;teddybeer;microfoon;discobal;ballonnen;gitaar;feesthoed;cupcake;slinger;uitnodiging;frietjes;popcorn;pannenkoeken;vuurwerk;wafel
185;ballon;goochelhoed;lolly;teddybeer;ballonnen;muzieknoot;toeter;limonade;snoepje;microfoon;springkasteel;kaarsjes;discobal;uitnodiging;ballonhond;confetti
186;kalender;limonade;ballonhond;feesthoed;ballonnen;gitaar;pizza;clown;ballon;snoepje;ijsje;confetti;lolly;slinger;pannenkoeken;muzieknoot
187;discobal;taartpunt;kalender;cadeau;ijsje;ballonnen;feesthoed;fototoestel;taart;springkasteel;vuurwerk;kroon;confetti;lolly;ballon;goochelhoed
188;uitnodiging;donut;gitaar;ballon;taartpunt;clown;confetti;kroon;muzieknoot;lolly;toeter;cupcake;ballonnen;slinger;popcorn;cadeau
189;ballon;kroon;frietjes;taart;goochelhoed;cupcake;popcorn;donut;kalender;piñata;limonade;uitnodiging;wafel;pizza;microfoon;toeter
190;donut;popcorn;fototoestel;piñata;taartpunt;frietjes;snoepje;goochelhoed;muzieknoot;pizza;ijsje;feesthoed;pannenkoeken;uitnodiging;ballon;microfoon
191;gitaar;pannenkoeken;slinger;toeter;kaarsjes;vuurwerk;limonade;cupcake;ballon;ballonhond;pizza;taart;snoepje;cadeau;teddybeer;wafel
192;gitaar;confetti;springkasteel;wafel;pannenkoeken;donut;kroon;teddybeer;piñata;ballonhond;fototoestel;kalender;vuurwerk;kaarsjes;cupcake;taart
193;ijsje;donut;taartpunt;popcorn;feesthoed;kroon;cadeau;toeter;snoepje;piñata;fototoestel;frietjes;ballonhond;clown;gitaar;kaarsjes
194;cupcake;pizza;pannenkoeken;lolly;kaarsjes;muzieknoot;piñata;springkasteel;kalender;confetti;discobal;microfoon;ballonhond;slinger;limonade;snoepje
195;taart;ballonnen;muzieknoot;goochelhoed;vuurwerk;fototoestel;toeter;lolly;wafel;uitnodiging;limonade;ijsje;springkasteel;clown;piñata;kroon
196;microfoon;confetti;cadeau;slinger;pannenkoeken;frietjes;uitnodiging;discobal;taartpunt;limonade;fototoestel;ballon;feesthoed;teddybeer;popcorn;muzieknoot
197;fototoestel;clown;ballonhond;taart;kalender;taartpunt;pizza;frietjes;discobal;snoepje;ijsje;popcorn;ballonnen;vuurwerk;wafel;microfoon
198;popcorn;donut;taartpunt;ijsje;gitaar;cadeau;frietjes;ballonnen;wafel;fototoestel;discobal;teddybeer;goochelhoed;feesthoed;kaarsjes;taart
199;springkasteel;gitaar;goochelhoed;feesthoed;clown;donut;ballonhond;discobal;ballonnen;slinger;cadeau;snoepje;muzieknoot;ijsje;lolly;vuurwerk
200;pannenkoeken;pizza;goochelhoed;popcorn;clown;taartpunt;kroon;piñata;confetti;uitnodiging;springkasteel;slinger;vuurwerk;cupcake;kaarsjes;ballonhond
`
};
