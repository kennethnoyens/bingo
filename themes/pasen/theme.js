var THEMA = {
  titel: 'Paasbingo',
  groet: 'Vrolijk Pasen!',
  opslag: 'paasbingo-noyens-v1',   // sleutel waaronder het lopende spel bewaard wordt; uniek per thema
  icoon: '🐣',                     // op de trekknop
  effect: {tekens: ['🌸', '🌼']},
  kleuren: {
    'hoofd': '#3f8f3a', 'hoofd-donker': '#28601f', 'hoofd-licht': '#f1faee',
    'accent': '#b8478a', 'accent-licht': '#fdf1f8',
    'markeer': '#f6bd28',
    'achter-1': '#a5d977', 'achter-2': '#6db850', 'achter-3': '#3f8f3a'
  },
  vakKleuren: ['#4c9f45', '#d16aa5', '#e0a010'],
  confetti: ['#f9a8c9', '#f6bd28', '#8ecdf0', '#7ac06a', '#b79be0', '#ffffff'],
  print: {rand: '✿', hoeken: ['paashaas', 'paasei']},

  // 36 symbolen, getekend in een vlak van 100 x 100
  symbolen: [
    ['paashaas', '<path d="M40,40 C26,20 26,4 34,5 C43,6 47,24 47,38 Z M60,40 C74,20 74,4 66,5 C57,6 53,24 53,38 Z" fill="#c9a27e"/><path d="M41,34 C33,20 32,12 35,12 C40,13 43,24 43,34 Z M59,34 C67,20 68,12 65,12 C60,13 57,24 57,34 Z" fill="#f9c4d8" stroke="none"/><ellipse cx="50" cy="58" rx="30" ry="27" fill="#c9a27e"/><circle cx="42" cy="67" r="10" fill="#fff"/><circle cx="58" cy="67" r="10" fill="#fff"/><rect x="45" y="72" width="10" height="10" rx="2" fill="#fff" stroke-width="2"/><path d="M50,73 L50,82" stroke-width="1.6"/><path d="M45,58 L55,58 L50,64 Z" fill="#f06ba0"/><circle cx="37" cy="51" r="4" fill="#2b2b2b"/><circle cx="63" cy="51" r="4" fill="#2b2b2b"/><path d="M34,66 L14,62 M34,71 L15,74 M66,66 L86,62 M66,71 L85,74" stroke-width="1.8"/>'],
    ['paasei', '<path d="M50,8 C70,8 82,40 82,58 C82,78 68,92 50,92 C32,92 18,78 18,58 C18,40 30,8 50,8 Z" fill="#f9a8c9"/><path d="M20,46 L28,38 L36,46 L44,38 L52,46 L60,38 L68,46 L76,38 L80,45 L82,58 L74,50 L66,58 L58,50 L50,58 L42,50 L34,58 L26,50 L18,58 Z" fill="#f6bd28"/><path d="M19,66 Q50,76 81,66 L77,77 Q50,86 23,77 Z" fill="#8ecdf0"/><g fill="#fff" stroke-width="1.6"><circle cx="42" cy="26" r="4"/><circle cx="58" cy="26" r="4"/><circle cx="50" cy="18" r="3"/></g>'],
    ['kuiken', '<path d="M42,82 L40,92 L34,93 M40,92 L45,94 M58,82 L60,92 L55,94 M60,92 L66,93" fill="none" stroke="#f28c28" stroke-width="4"/><path d="M46,14 Q40,6 46,6 Q50,6 50,14 Q54,4 59,8 Q60,12 53,16" fill="#f6bd28"/><circle cx="50" cy="50" r="35" fill="#fbd54a"/><path d="M17,50 Q6,58 12,70 Q24,72 28,60 Z M83,50 Q94,58 88,70 Q76,72 72,60 Z" fill="#f6bd28"/><circle cx="38" cy="42" r="4.5" fill="#2b2b2b"/><circle cx="62" cy="42" r="4.5" fill="#2b2b2b"/><path d="M41,51 L50,46 L59,51 L50,59 Z" fill="#f28c28"/><path d="M41,51 L59,51" stroke-width="1.8"/><g fill="#f9a8a0" stroke="none"><circle cx="30" cy="53" r="4"/><circle cx="70" cy="53" r="4"/></g>'],
    ['paasmand', '<path d="M18,56 C18,4 82,4 82,56" fill="none" stroke-width="9"/><path d="M18,56 C18,4 82,4 82,56" fill="none" stroke="#c98a4b" stroke-width="4.5"/><ellipse cx="33" cy="48" rx="11" ry="14" fill="#8ecdf0"/><ellipse cx="67" cy="48" rx="11" ry="14" fill="#f6bd28"/><ellipse cx="50" cy="44" rx="12" ry="15" fill="#f06ba0"/><path d="M40,42 L45,46 L50,42 L55,46 L60,42 M25,45 L35,45 M65,45 L75,45" stroke="#fff" stroke-width="3" fill="none"/><path d="M12,56 L88,56 L78,90 L22,90 Z" fill="#d99a55"/><path d="M16,67 L84,67 M19,79 L81,79 M30,56 L34,90 M44,56 L45,90 M57,56 L56,90 M71,56 L67,90" stroke-width="2"/><path d="M10,57 L16,50 L22,57 L28,50 L34,57 L40,51 L46,57 L52,51 L58,57 L64,51 L70,57 L76,50 L82,57 L88,50 L91,57 Z" fill="#5fbf5a" stroke-width="2"/>'],
    ['lammetje', '<path d="M36,72 L36,90 M48,74 L48,90 M64,74 L64,90 M75,72 L75,90" stroke="#3d3d45" stroke-width="7"/><path d="M28,50 C22,38 34,30 42,35 C48,24 62,26 65,34 C76,30 84,38 81,47 C92,52 88,66 80,67 C78,78 64,80 58,74 C50,82 38,78 36,70 C24,68 20,56 28,50 Z" fill="#fff"/><path d="M14,30 Q4,30 5,38 Q14,41 18,35 Z M40,30 Q50,30 49,38 Q40,41 36,35 Z" fill="#3d3d45"/><ellipse cx="27" cy="42" rx="13" ry="17" fill="#3d3d45"/><path d="M16,30 C12,20 22,18 25,21 C30,14 42,20 38,30 Q27,36 16,30 Z" fill="#fff"/><g fill="#fff" stroke="none"><circle cx="22" cy="40" r="3"/><circle cx="32" cy="40" r="3"/></g><path d="M23,51 Q27,55 31,51" stroke="#f9a8c9" stroke-width="2" fill="none"/><path d="M52,46 Q58,42 60,49 M66,56 Q73,53 73,61 M48,60 Q55,57 55,65" fill="none" stroke-width="1.8"/>'],
    ['kip', '<path d="M46,80 L44,92 L37,92 M60,80 L62,92 L69,92" fill="none" stroke="#f28c28" stroke-width="4"/><path d="M26,24 Q20,14 27,13 Q29,6 35,11 Q41,6 42,14 Q48,16 42,24 Z" fill="#d62839"/><path d="M20,36 C20,18 46,16 48,36 Q50,48 64,46 Q74,44 76,30 Q92,30 90,50 C90,74 72,84 52,84 C28,84 18,66 20,36 Z" fill="#fff"/><path d="M20,34 L8,40 L20,44 Z" fill="#f28c28"/><path d="M20,44 Q14,54 21,57 Q28,54 25,45 Z" fill="#d62839"/><circle cx="30" cy="33" r="3" fill="#2b2b2b"/><path d="M42,58 Q54,54 72,58 Q68,74 54,73 Q44,71 42,58 Z" fill="#e9e2d6"/><path d="M52,64 L58,64 M58,69 L64,67" stroke-width="1.8"/>'],
    ['tulp', '<path d="M50,50 L50,94" stroke-width="7"/><path d="M50,50 L50,93" stroke="#4c9f45" stroke-width="3"/><path d="M50,92 C30,88 22,70 22,56 C38,60 50,74 50,92 Z M50,92 C70,88 78,70 78,56 C62,60 50,74 50,92 Z" fill="#5fbf5a"/><path d="M28,14 L40,25 L50,8 L60,25 L72,14 C78,40 68,54 50,54 C32,54 22,40 28,14 Z" fill="#d62839"/><path d="M40,25 Q38,40 46,53 M60,25 Q62,40 54,53" fill="none" stroke-width="2"/>'],
    ['narcis', '<path d="M50,50 L50,94" stroke-width="7"/><path d="M50,50 L50,93" stroke="#4c9f45" stroke-width="3"/><path d="M50,93 Q32,80 28,56 Q46,68 50,93 Z M50,93 Q68,84 74,62 Q56,72 50,93 Z" fill="#5fbf5a"/><g fill="#fbe36a"><ellipse cx="50" cy="16" rx="9" ry="13"/><ellipse cx="50" cy="16" rx="9" ry="13" transform="rotate(60 50 34)"/><ellipse cx="50" cy="16" rx="9" ry="13" transform="rotate(120 50 34)"/><ellipse cx="50" cy="16" rx="9" ry="13" transform="rotate(180 50 34)"/><ellipse cx="50" cy="16" rx="9" ry="13" transform="rotate(240 50 34)"/><ellipse cx="50" cy="16" rx="9" ry="13" transform="rotate(300 50 34)"/></g><circle cx="50" cy="34" r="11" fill="#f28c28"/><circle cx="50" cy="34" r="5.5" fill="#c45f10" stroke-width="1.8"/>'],
    ['wortel', '<path d="M62,36 C54,20 58,8 64,8 C70,12 70,24 66,36 Z M64,36 C68,18 80,12 84,18 C84,26 76,34 66,38 Z M64,38 C78,30 92,32 92,38 C88,46 76,46 64,42 Z" fill="#5fbf5a"/><path d="M52,34 Q62,28 69,35 Q74,42 67,50 L20,90 Q12,92 13,84 Z" fill="#f28c28"/><path d="M46,42 L54,49 M38,60 L45,66 M54,58 L60,56 M30,64 L35,69" stroke-width="2.2"/>'],
    ['chocolade-ei', '<path d="M50,10 C69,10 80,40 80,58 C80,78 67,90 50,90 C33,90 20,78 20,58 C20,40 31,10 50,10 Z" fill="#7a4526"/><path d="M34,36 Q37,24 45,19" fill="none" stroke="#b07a52" stroke-width="4"/><path d="M22,46 Q50,60 78,46 L80,62 Q50,76 20,62 Z" fill="#f6bd28"/><path d="M50,60 C36,42 22,48 28,58 C32,66 44,66 50,60 Z M50,60 C64,42 78,48 72,58 C68,66 56,66 50,60 Z M48,62 L40,82 L49,77 L50,63 L52,77 L61,81 L52,62 Z" fill="#d62839"/><circle cx="50" cy="60" r="5" fill="#d62839"/>'],
    ['chocoladehaas', '<path d="M46,34 C32,18 32,4 40,5 C48,8 52,20 52,32 Z M56,34 C56,14 64,4 69,9 C73,18 66,28 62,36 Z" fill="#8a5230"/><circle cx="26" cy="74" r="9" fill="#8a5230"/><path d="M42,40 C46,26 70,28 72,42 C74,52 68,56 64,58 C74,68 74,80 70,90 L32,90 C24,74 32,58 44,54 Q40,48 42,40 Z" fill="#8a5230"/><path d="M38,64 Q32,74 37,83" fill="none" stroke="#b98058" stroke-width="4"/><circle cx="62" cy="40" r="2.8" fill="#fff" stroke="none"/><path d="M72,44 L68,46" /><path d="M46,56 Q56,62 65,57" fill="none" stroke-width="8"/><path d="M46,56 Q56,62 65,57" fill="none" stroke="#f06ba0" stroke-width="4.5"/><circle cx="56" cy="65" r="5" fill="#f6bd28"/><path d="M60,74 L70,72" fill="none"/>'],
    ['paasklokken', '<g transform="rotate(16 34 50)"><circle cx="34" cy="76" r="6" fill="#c98a2b"/><path d="M34,24 C18,24 18,42 16,56 L10,72 L58,72 L52,56 C50,42 50,24 34,24 Z" fill="#f6bd28"/><path d="M15,60 L53,60" stroke-width="2"/></g><g transform="rotate(-16 66 50)"><circle cx="66" cy="76" r="6" fill="#c98a2b"/><path d="M66,24 C50,24 50,42 48,56 L42,72 L90,72 L84,56 C82,42 82,24 66,24 Z" fill="#fbd54a"/><path d="M47,60 L85,60" stroke-width="2"/></g><path d="M50,24 C34,6 20,12 26,24 C32,32 44,30 50,24 Z M50,24 C66,6 80,12 74,24 C68,32 56,30 50,24 Z" fill="#b79be0"/><circle cx="50" cy="24" r="5" fill="#7b4bb3"/>'],
    ['vlinder', '<path d="M50,42 C36,8 8,10 10,32 C11,48 32,54 50,50 Z M50,42 C64,8 92,10 90,32 C89,48 68,54 50,50 Z" fill="#7b9bea"/><path d="M50,50 C28,50 16,64 24,78 C34,90 48,72 50,58 Z M50,50 C72,50 84,64 76,78 C66,90 52,72 50,58 Z" fill="#f9a8c9"/><g fill="#fff" stroke-width="1.8"><circle cx="25" cy="30" r="6"/><circle cx="75" cy="30" r="6"/><circle cx="32" cy="70" r="4.5"/><circle cx="68" cy="70" r="4.5"/></g><path d="M48,34 Q42,18 34,14 M52,34 Q58,18 66,14" fill="none"/><ellipse cx="50" cy="54" rx="5" ry="21" fill="#4d3a6b"/>'],
    ['lieveheersbeestje', '<path d="M40,18 Q34,8 26,10 M60,18 Q66,8 74,10 M20,46 L8,40 M18,60 L6,62 M24,74 L14,84 M80,46 L92,40 M82,60 L94,62 M76,74 L86,84" fill="none" stroke-width="3"/><circle cx="50" cy="28" r="17" fill="#2b2b2b"/><circle cx="50" cy="58" r="33" fill="#d62839"/><path d="M50,25 L50,91"/><g fill="#2b2b2b"><circle cx="34" cy="46" r="5"/><circle cx="66" cy="46" r="5"/><circle cx="30" cy="66" r="5"/><circle cx="70" cy="66" r="5"/><circle cx="41" cy="79" r="4"/><circle cx="59" cy="79" r="4"/></g><g fill="#fff" stroke="none"><circle cx="43" cy="20" r="3.5"/><circle cx="57" cy="20" r="3.5"/></g>'],
    ['nest', '<ellipse cx="33" cy="42" rx="13" ry="17" transform="rotate(-12 33 42)" fill="#a8dce8"/><ellipse cx="67" cy="42" rx="13" ry="17" transform="rotate(12 67 42)" fill="#a8dce8"/><ellipse cx="50" cy="38" rx="14" ry="18" fill="#c4eaf2"/><g fill="#5a8fa0" stroke="none"><circle cx="46" cy="30" r="2"/><circle cx="54" cy="36" r="2"/><circle cx="29" cy="37" r="2"/><circle cx="71" cy="38" r="2"/></g><path d="M8,50 Q50,64 92,50 Q90,84 50,86 Q10,84 8,50 Z" fill="#a8713e"/><path d="M14,62 L38,72 M24,58 L62,76 M44,60 L76,72 M84,60 L58,74 M70,60 L30,78 M40,62 L18,70 M6,46 L20,58 M95,46 L78,60" stroke-width="2.2"/><path d="M20,66 L46,78 M80,66 L52,80" stroke="#dcae74" stroke-width="2.5"/>'],
    ['eierdopje', '<path d="M50,8 C66,8 74,30 74,46 L26,46 C26,30 34,8 50,8 Z" fill="#fbe3c8"/><path d="M39,28 Q41,20 46,17" fill="none" stroke="#fff" stroke-width="4"/><path d="M22,44 L78,44 Q78,68 56,71 L56,80 L70,90 L30,90 L44,80 L44,71 Q22,68 22,44 Z" fill="#8ecdf0"/><g fill="#fff" stroke="none"><circle cx="34" cy="54" r="3.5"/><circle cx="50" cy="58" r="3.5"/><circle cx="66" cy="54" r="3.5"/></g>'],
    ['uitgekomen ei', '<path d="M30,52 C28,24 72,24 70,52 L70,62 L30,62 Z" fill="#fbd54a"/><circle cx="41" cy="44" r="3.5" fill="#2b2b2b"/><circle cx="59" cy="44" r="3.5" fill="#2b2b2b"/><path d="M44,51 L56,51 L50,57 Z" fill="#f28c28" stroke-width="2"/><path d="M26,32 C30,2 70,2 74,32 L66,25 L58,33 L50,25 L42,33 L34,25 Z" fill="#fff"/><path d="M20,58 L30,66 L40,57 L50,66 L60,57 L70,66 L80,58 C82,80 68,92 50,92 C32,92 18,80 20,58 Z" fill="#fff"/>'],
    ['bij', '<ellipse cx="42" cy="26" rx="12" ry="19" transform="rotate(-22 42 26)" fill="#d8f0fa"/><ellipse cx="63" cy="26" rx="12" ry="19" transform="rotate(16 63 26)" fill="#d8f0fa"/><path d="M84,56 L95,60 L84,65 Z" fill="#2b2b2b"/><ellipse cx="54" cy="59" rx="34" ry="23" fill="#f6bd28"/><path d="M46,37 Q52,59 46,81 L57,82 Q63,59 57,36 Z M68,40 Q74,59 68,78 L77,74 Q82,59 77,44 Z" fill="#2b2b2b"/><path d="M26,42 Q18,34 20,26 M34,38 Q30,30 34,24" fill="none"/><circle cx="33" cy="54" r="3.5" fill="#2b2b2b"/><path d="M27,65 Q32,71 38,67" fill="none" stroke-width="2"/>'],
    ['bloesemtak', '<path d="M10,90 Q36,70 50,48 Q62,28 90,14 M42,60 Q30,46 28,28 M56,40 Q74,48 82,62" fill="none" stroke-width="7"/><path d="M10,90 Q36,70 50,48 Q62,28 90,14 M42,60 Q30,46 28,28 M56,40 Q74,48 82,62" fill="none" stroke="#8a5230" stroke-width="3"/><g fill="#f9b8d2" stroke-width="1.8"><g><circle cx="28" cy="16" r="6.5"/><circle cx="37" cy="23" r="6.5"/><circle cx="34" cy="34" r="6.5"/><circle cx="22" cy="34" r="6.5"/><circle cx="19" cy="23" r="6.5"/></g><circle cx="82" cy="54" r="6.5"/><circle cx="91" cy="61" r="6.5"/><circle cx="88" cy="72" r="6.5"/><circle cx="76" cy="72" r="6.5"/><circle cx="73" cy="61" r="6.5"/><circle cx="60" cy="20" r="6.5"/><circle cx="69" cy="27" r="6.5"/><circle cx="66" cy="38" r="6.5"/><circle cx="54" cy="38" r="6.5"/><circle cx="51" cy="27" r="6.5"/></g><g fill="#f6bd28" stroke-width="1.5"><circle cx="28" cy="26" r="4.5"/><circle cx="82" cy="64" r="4.5"/><circle cx="60" cy="30" r="4.5"/></g><path d="M30,74 Q42,72 46,82 Q34,86 30,74 Z" fill="#5fbf5a"/>'],
    ['regenboog', '<path d="M8,74 A42,42 0 0 1 92,74 L68,74 A18,18 0 0 0 32,74 Z" fill="#d62839"/><g fill="none" stroke-width="5"><path d="M16,74 A34,34 0 0 1 84,74" stroke="#f6bd28"/><path d="M21,74 A29,29 0 0 1 79,74" stroke="#5fbf5a"/><path d="M26,74 A24,24 0 0 1 74,74" stroke="#3d8bd4"/></g><path d="M32,74 A18,18 0 0 1 68,74" fill="none"/><path d="M10,82 C0,80 4,68 12,70 C14,60 28,60 30,69 C40,66 44,80 34,82 Z M66,82 C56,80 60,66 70,69 C72,60 86,60 88,70 C98,68 100,80 90,82 Z" fill="#fff"/>'],
    ['gieter', '<path d="M64,46 Q92,38 88,60 Q84,76 66,76" fill="none" stroke-width="9"/><path d="M64,46 Q92,38 88,60 Q84,76 66,76" fill="none" stroke="#2a9d8f" stroke-width="4"/><path d="M34,72 L14,38 L22,34 L38,54 Z" fill="#2a9d8f"/><path d="M6,40 L24,28 L27,34 L10,45 Z" fill="#8fd6cc"/><path d="M34,42 L68,42 L72,88 L30,88 Z" fill="#2a9d8f"/><ellipse cx="51" cy="42" rx="17" ry="5" fill="#17655c"/><path d="M51,76 C38,66 43,56 51,62 C59,56 64,66 51,76 Z" fill="#f9a8c9"/><path d="M8,54 L6,62 M16,54 L15,64 M3,70 L2,76 M12,74 L11,82" stroke="#3d8bd4" stroke-width="3.5"/>'],
    ['zon', '<g stroke-width="8"><path d="M50,6 L50,16 M50,84 L50,94 M6,50 L16,50 M84,50 L94,50 M19,19 L26,26 M74,74 L81,81 M81,19 L74,26 M26,74 L19,81"/></g><g stroke="#f28c28" stroke-width="4"><path d="M50,6 L50,16 M50,84 L50,94 M6,50 L16,50 M84,50 L94,50 M19,19 L26,26 M74,74 L81,81 M81,19 L74,26 M26,74 L19,81"/></g><circle cx="50" cy="50" r="27" fill="#fbd54a"/><circle cx="41" cy="46" r="3.5" fill="#2b2b2b"/><circle cx="59" cy="46" r="3.5" fill="#2b2b2b"/><path d="M39,56 Q50,67 61,56" fill="none"/><g fill="#f9a13c" stroke="none"><circle cx="33" cy="54" r="4"/><circle cx="67" cy="54" r="4"/></g>'],
    ['regenlaarzen', '<path d="M50,18 L78,18 L76,58 Q92,62 92,76 L92,82 L50,82 Z" fill="#e0a010"/><path d="M20,24 L48,24 L46,62 Q64,66 64,80 L64,86 L20,86 Z" fill="#f6bd28"/><path d="M20,24 L48,24 L48,33 L20,33 Z M54,18 L78,18 L78,27 L51,27 L51,24 Z" fill="#fff3dc"/><path d="M18,83 L66,83 L66,90 L18,90 Z M66,79 L94,79 L94,86 L66,86 Z" fill="#8a5230"/><path d="M28,42 L28,56" stroke="#fff" stroke-width="4"/>'],
    ['paraplu', '<path d="M50,14 L50,80 Q50,92 40,91 Q32,90 32,81" fill="none" stroke-width="7"/><path d="M50,14 L50,80 Q50,91 40,90 Q33,89 33,81" fill="none" stroke="#c98a4b" stroke-width="3"/><path d="M8,52 C10,8 90,8 92,52 Q82,42 71,52 Q61,42 50,52 Q39,42 29,52 Q18,42 8,52 Z" fill="#3d8bd4"/><path d="M29,52 C30,30 40,19 50,18 C60,19 70,30 71,52 Q61,42 50,52 Q39,42 29,52 Z" fill="#f6bd28"/><path d="M50,18 L50,10" stroke-width="4"/>'],
    ['vogelhuisje', '<path d="M50,78 L50,96" stroke-width="9"/><path d="M50,78 L50,95" stroke="#8a5230" stroke-width="4"/><path d="M24,40 L76,40 L76,80 L24,80 Z" fill="#8ecdf0"/><path d="M50,12 L76,40 L24,40 Z" fill="#8ecdf0" stroke="none"/><path d="M50,8 L90,44 L82,52 L50,22 L18,52 L10,44 Z" fill="#d62839"/><circle cx="50" cy="48" r="11" fill="#4d2f1a"/><path d="M50,68 L50,74" stroke-width="7"/><path d="M50,68 L50,74" stroke="#f6bd28" stroke-width="3"/><path d="M25,72 L38,72 M62,72 L75,72 M25,63 L34,63 M66,63 L75,63" stroke-width="1.6"/>'],
    ['vogeltje', '<path d="M46,78 L44,90 M58,78 L60,90" stroke="#f28c28" stroke-width="4"/><path d="M78,56 L96,44 L94,62 L80,68 Z" fill="#2f6fb0"/><path d="M22,40 C22,16 54,14 60,36 C74,38 86,50 82,64 C78,80 58,82 46,80 C28,78 20,62 22,40 Z" fill="#4a9be0"/><path d="M24,52 C36,50 50,60 48,80 C32,79 24,66 24,52 Z" fill="#f9b27c"/><path d="M52,50 Q70,46 80,60 Q66,72 54,64 Z" fill="#2f6fb0"/><path d="M22,34 L8,39 L22,45 Z" fill="#f6bd28"/><circle cx="35" cy="34" r="3.8" fill="#2b2b2b"/><path d="M42,18 Q44,8 52,9" fill="none"/>'],
    ['eendje', '<path d="M8,80 Q18,72 28,80 Q38,88 50,80 Q62,72 72,80 Q82,88 92,80 L92,92 L8,92 Z" fill="#8ecdf0"/><path d="M24,46 C26,54 34,54 46,52 Q66,50 74,44 Q86,40 92,40 C94,66 82,80 56,80 C30,80 18,66 24,46 Z" fill="#fbd54a"/><circle cx="36" cy="32" r="21" fill="#fbd54a"/><path d="M18,32 Q4,30 4,37 Q8,44 20,42 Z" fill="#f28c28"/><circle cx="32" cy="27" r="3.8" fill="#2b2b2b"/><path d="M50,60 Q64,56 78,60 Q72,72 60,71 Q52,69 50,60 Z" fill="#f6bd28"/>'],
    ['krokus', '<path d="M50,56 L50,92" stroke-width="9"/><path d="M50,56 L50,91" stroke="#e8f3dc" stroke-width="4.5"/><path d="M48,92 Q28,72 14,44 Q36,58 48,92 Z M52,92 Q72,72 86,44 Q64,58 52,92 Z" fill="#5fbf5a"/><path d="M46,30 L45,14 M54,30 L55,14" stroke="#f28c28" stroke-width="5"/><path d="M50,62 C30,60 24,36 30,14 C42,20 48,40 50,62 Z M50,62 C70,60 76,36 70,14 C58,20 52,40 50,62 Z" fill="#8a5cc4"/><path d="M50,62 C36,52 38,34 50,22 C62,34 64,52 50,62 Z" fill="#b08ae0"/>'],
    ['madeliefje', '<path d="M50,50 L50,94" stroke-width="7"/><path d="M50,50 L50,93" stroke="#4c9f45" stroke-width="3"/><path d="M50,84 Q66,84 74,70 Q56,66 50,84 Z" fill="#5fbf5a"/><g fill="#fff"><ellipse cx="50" cy="17" rx="7" ry="13"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(45 50 38)"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(90 50 38)"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(135 50 38)"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(180 50 38)"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(225 50 38)"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(270 50 38)"/><ellipse cx="50" cy="17" rx="7" ry="13" transform="rotate(315 50 38)"/></g><circle cx="50" cy="38" r="12" fill="#f6bd28"/>'],
    ['paasbrood', '<ellipse cx="50" cy="80" rx="42" ry="8" fill="#dfe6ee"/><path d="M10,66 C8,40 30,28 52,28 C76,28 92,42 90,66 Q88,78 76,78 L24,78 Q12,78 10,66 Z" fill="#c98040"/><path d="M20,48 C28,32 72,30 80,48 Q74,54 68,48 Q62,58 54,50 Q46,60 38,50 Q28,58 20,48 Z" fill="#fff"/><g fill="#5a3018" stroke="none"><circle cx="24" cy="64" r="3.5"/><circle cx="40" cy="68" r="3.5"/><circle cx="56" cy="64" r="3.5"/><circle cx="72" cy="68" r="3.5"/><circle cx="80" cy="58" r="3"/></g>'],
    ['spiegelei', '<path d="M74,72 L90,90" stroke-width="10"/><circle cx="48" cy="46" r="40" fill="#4a5260"/><circle cx="48" cy="46" r="33" fill="#6b7584" stroke-width="1.8"/><path d="M30,24 Q46,14 58,24 Q76,26 74,44 Q80,60 62,66 Q50,76 38,66 Q20,66 22,48 Q16,32 30,24 Z" fill="#fff"/><circle cx="48" cy="45" r="13" fill="#f9b824"/><path d="M41,43 Q43,37 48,37" fill="none" stroke="#fff" stroke-width="3"/>'],
    ['haan', '<path d="M44,80 L42,92 L35,92 M58,80 L60,92 L67,92" fill="none" stroke="#f28c28" stroke-width="4"/><path d="M66,54 C64,28 80,14 94,22 C86,26 88,32 95,36 C88,38 88,44 93,50 C84,50 80,58 76,64 Z" fill="#2a7a6f"/><path d="M22,22 Q14,12 22,11 Q24,3 31,8 Q38,1 41,9 Q50,9 44,22 Z" fill="#d62839"/><path d="M18,34 C18,14 44,14 46,32 Q50,48 66,48 Q80,50 78,62 C74,80 58,84 46,82 C24,78 20,60 18,34 Z" fill="#c4622a"/><path d="M19,42 Q34,50 45,38 Q48,50 54,54 Q36,66 21,56 Z" fill="#f6bd28"/><path d="M18,28 L5,34 L18,39 Z" fill="#f6bd28"/><path d="M18,39 Q11,50 18,53 Q25,49 23,40 Z" fill="#d62839"/><circle cx="29" cy="27" r="3" fill="#2b2b2b"/><path d="M46,62 Q60,58 70,64 Q62,76 52,73 Z" fill="#8f3f18"/>'],
    ['slak', '<path d="M20,46 L12,24 M28,46 L30,22" stroke-width="3"/><circle cx="12" cy="22" r="4" fill="#fff"/><circle cx="30" cy="20" r="4" fill="#fff"/><path d="M12,56 C12,42 34,40 36,56 Q38,70 50,72 L84,74 Q94,78 96,86 L28,86 C14,86 12,72 12,56 Z" fill="#e8c08a"/><circle cx="60" cy="50" r="27" fill="#d98a4a"/><path d="M60,52 Q66,46 68,54 Q66,64 55,62 Q44,56 49,43 Q58,32 71,38 Q82,47 78,61" fill="none"/><circle cx="21" cy="55" r="2.5" fill="#2b2b2b"/><path d="M16,64 Q21,69 26,65" fill="none" stroke-width="2"/>'],
    ['kikker', '<path d="M22,76 Q4,72 12,58 Q24,54 32,66 Z M78,76 Q96,72 88,58 Q76,54 68,66 Z" fill="#4c9f45"/><ellipse cx="50" cy="68" rx="28" ry="21" fill="#6fc25f"/><ellipse cx="50" cy="74" rx="17" ry="13" fill="#d5efb0" stroke="none"/><circle cx="31" cy="24" r="13" fill="#6fc25f"/><circle cx="69" cy="24" r="13" fill="#6fc25f"/><ellipse cx="50" cy="42" rx="34" ry="21" fill="#6fc25f"/><circle cx="31" cy="23" r="7.5" fill="#fff"/><circle cx="69" cy="23" r="7.5" fill="#fff"/><circle cx="32" cy="24" r="3.5" fill="#2b2b2b"/><circle cx="68" cy="24" r="3.5" fill="#2b2b2b"/><path d="M28,44 Q50,62 72,44" fill="none"/><path d="M46,37 L46,38 M54,37 L54,38" stroke-width="3"/><path d="M20,88 Q26,78 36,82 L42,90 Z M80,88 Q74,78 64,82 L58,90 Z" fill="#4c9f45"/>'],
    ['klavertje vier', '<path d="M52,52 Q56,76 72,92" fill="none" stroke-width="7"/><path d="M52,52 Q56,76 71,91" fill="none" stroke="#3f8f3a" stroke-width="3"/><g fill="#5fbf5a"><path d="M50,48 C28,38 32,8 50,18 C68,8 72,38 50,48 Z"/><path d="M50,48 C28,38 32,8 50,18 C68,8 72,38 50,48 Z" transform="rotate(90 50 48)"/><path d="M50,48 C28,38 32,8 50,18 C68,8 72,38 50,48 Z" transform="rotate(180 50 48)"/><path d="M50,48 C28,38 32,8 50,18 C68,8 72,38 50,48 Z" transform="rotate(270 50 48)"/></g><path d="M50,28 L50,68 M30,48 L70,48" stroke="#c5ecb4" stroke-width="2.5"/>'],
    ['verfpot', '<path d="M18,46 C18,14 70,14 70,46" fill="none"/><path d="M16,46 L72,46 L69,90 L19,90 Z" fill="#c5cfdc"/><ellipse cx="44" cy="46" rx="28" ry="8" fill="#f06ba0"/><path d="M17,48 Q24,56 30,54 L30,70 Q34,76 38,70 L38,55 L48,55 L48,63 Q52,68 56,62 L56,54 Q66,54 71,48" fill="#f06ba0"/><g transform="rotate(28 78 40)"><rect x="74" y="4" width="8" height="38" rx="3" fill="#c98a4b"/><rect x="71" y="40" width="14" height="10" fill="#8d99a8"/><path d="M71,50 L85,50 L84,64 Q78,76 72,64 Z" fill="#f6bd28"/></g>']
  ].map(([name, svg]) => ({name, svg: `<g stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${svg}</g>`})),

  // kaartnummer, dan 16 symbolen (rij per rij)
  kaarten: `
1;verfpot;bloesemtak;nest;haan;lieveheersbeestje;paasmand;lammetje;narcis;kuiken;spiegelei;wortel;uitgekomen ei;vogelhuisje;paasklokken;slak;madeliefje
2;paashaas;narcis;vogelhuisje;lieveheersbeestje;paasklokken;slak;vogeltje;kikker;uitgekomen ei;chocoladehaas;paraplu;kuiken;eendje;chocolade-ei;verfpot;paasmand
3;regenlaarzen;madeliefje;narcis;lieveheersbeestje;uitgekomen ei;kuiken;wortel;bij;chocolade-ei;paashaas;eendje;spiegelei;eierdopje;vlinder;haan;tulp
4;paashaas;nest;madeliefje;narcis;paraplu;lammetje;kuiken;gieter;paasbrood;vogelhuisje;bloesemtak;kip;paasklokken;krokus;wortel;paasei
5;regenlaarzen;paashaas;wortel;paraplu;vogelhuisje;regenboog;kip;spiegelei;zon;tulp;lammetje;gieter;bloesemtak;vlinder;klavertje vier;eierdopje
6;kuiken;paasbrood;spiegelei;tulp;gieter;lieveheersbeestje;klavertje vier;eendje;paashaas;bloesemtak;krokus;narcis;verfpot;wortel;regenlaarzen;chocolade-ei
7;nest;krokus;haan;gieter;paasklokken;kikker;bloesemtak;paasmand;regenboog;lammetje;zon;kuiken;vogeltje;uitgekomen ei;lieveheersbeestje;bij
8;lieveheersbeestje;paasei;wortel;paasklokken;bij;vogelhuisje;klavertje vier;paasbrood;paraplu;haan;uitgekomen ei;madeliefje;zon;chocolade-ei;regenboog;spiegelei
9;slak;krokus;vogeltje;eendje;chocoladehaas;paashaas;madeliefje;chocolade-ei;kuiken;paasmand;wortel;paraplu;regenlaarzen;bij;gieter;paasei
10;vlinder;paasmand;chocoladehaas;kip;kikker;krokus;paraplu;zon;slak;eierdopje;vogeltje;madeliefje;regenboog;bij;nest;haan
11;lammetje;eendje;tulp;narcis;nest;paasmand;regenlaarzen;kikker;slak;vogeltje;kip;bloesemtak;eierdopje;chocoladehaas;verfpot;vlinder
12;paasbrood;uitgekomen ei;klavertje vier;paasklokken;kikker;vlinder;chocolade-ei;lammetje;kip;paashaas;paasei;gieter;kuiken;vogelhuisje;regenboog;krokus
13;lammetje;paasbrood;kikker;klavertje vier;chocoladehaas;krokus;vogeltje;uitgekomen ei;paashaas;spiegelei;slak;regenboog;regenlaarzen;zon;eierdopje;kuiken
14;slak;vogelhuisje;madeliefje;klavertje vier;kikker;tulp;zon;haan;paraplu;krokus;nest;paasbrood;paasklokken;eierdopje;chocoladehaas;verfpot
15;paraplu;paasei;vogelhuisje;gieter;klavertje vier;verfpot;paasbrood;chocoladehaas;kikker;bloesemtak;paasklokken;eendje;kip;krokus;vlinder;nest
16;vogelhuisje;gieter;vogeltje;eierdopje;eendje;zon;paasbrood;chocoladehaas;bij;paasei;kip;paashaas;paraplu;lieveheersbeestje;regenlaarzen;tulp
17;spiegelei;haan;eendje;paasbrood;paasklokken;vlinder;madeliefje;krokus;klavertje vier;paasei;lammetje;kip;bloesemtak;bij;regenboog;nest
18;tulp;chocoladehaas;slak;paraplu;vogeltje;spiegelei;gieter;klavertje vier;krokus;zon;lieveheersbeestje;haan;lammetje;paashaas;chocolade-ei;paasei
19;vlinder;uitgekomen ei;paasbrood;paasmand;paasklokken;vogeltje;nest;krokus;verfpot;wortel;bloesemtak;haan;paasei;chocolade-ei;tulp;bij
20;uitgekomen ei;slak;kip;chocoladehaas;eierdopje;kuiken;kikker;lieveheersbeestje;eendje;zon;gieter;wortel;regenlaarzen;madeliefje;chocolade-ei;narcis
21;paraplu;paashaas;haan;slak;eierdopje;madeliefje;lieveheersbeestje;paasklokken;chocolade-ei;krokus;paasei;wortel;bij;klavertje vier;kip;regenlaarzen
22;slak;vogeltje;lammetje;paasei;verfpot;eendje;madeliefje;lieveheersbeestje;bloesemtak;gieter;eierdopje;tulp;paasklokken;paasmand;regenboog;klavertje vier
23;lieveheersbeestje;slak;vogeltje;paraplu;paasmand;tulp;eendje;vlinder;chocoladehaas;paasbrood;verfpot;vogelhuisje;klavertje vier;madeliefje;regenlaarzen;kip
24;kikker;vogelhuisje;wortel;regenboog;verfpot;regenlaarzen;paasmand;bloesemtak;kip;kuiken;narcis;vlinder;madeliefje;eendje;uitgekomen ei;bij
25;eendje;zon;vlinder;slak;spiegelei;eierdopje;klavertje vier;chocolade-ei;kikker;regenboog;tulp;haan;chocoladehaas;bij;regenlaarzen;verfpot
26;slak;paasei;chocolade-ei;paasmand;eierdopje;spiegelei;narcis;wortel;bloesemtak;paasbrood;paashaas;zon;lammetje;regenboog;uitgekomen ei;vogeltje
27;vogelhuisje;verfpot;lieveheersbeestje;nest;narcis;tulp;kip;bij;chocolade-ei;paasei;haan;paasmand;madeliefje;paraplu;wortel;gieter
28;bloesemtak;regenboog;paasklokken;narcis;spiegelei;haan;lammetje;zon;verfpot;klavertje vier;kikker;tulp;nest;vlinder;uitgekomen ei;eierdopje
29;paasmand;kuiken;narcis;uitgekomen ei;kikker;chocoladehaas;verfpot;spiegelei;vogeltje;nest;lammetje;regenboog;vogelhuisje;gieter;tulp;zon
30;spiegelei;paraplu;paasbrood;paashaas;zon;kuiken;vogelhuisje;bij;vlinder;nest;narcis;regenlaarzen;krokus;haan;kikker;chocoladehaas
31;kuiken;madeliefje;verfpot;chocolade-ei;gieter;haan;paasei;paashaas;bloesemtak;vlinder;uitgekomen ei;kip;vogeltje;narcis;paasbrood;spiegelei
32;uitgekomen ei;regenboog;klavertje vier;chocolade-ei;krokus;wortel;nest;bij;verfpot;chocoladehaas;paashaas;vlinder;paraplu;eierdopje;paasei;eendje
33;kuiken;kikker;klavertje vier;regenlaarzen;vogeltje;paasbrood;paasmand;bij;eendje;chocolade-ei;vogelhuisje;nest;lieveheersbeestje;gieter;madeliefje;spiegelei
34;tulp;paraplu;kikker;paasklokken;krokus;kip;uitgekomen ei;vogeltje;paasei;wortel;zon;chocoladehaas;paasmand;regenlaarzen;regenboog;lieveheersbeestje
35;zon;spiegelei;regenlaarzen;gieter;bij;paasklokken;haan;lieveheersbeestje;paasmand;slak;lammetje;vlinder;uitgekomen ei;narcis;eierdopje;kip
36;paasei;madeliefje;paasmand;paasklokken;eierdopje;vlinder;nest;bloesemtak;lammetje;regenboog;kuiken;eendje;chocoladehaas;narcis;zon;wortel
37;regenboog;verfpot;paasbrood;narcis;krokus;bij;wortel;paasklokken;haan;tulp;slak;kuiken;lammetje;kip;vogeltje;eierdopje
38;paasbrood;chocolade-ei;paraplu;krokus;bij;tulp;paashaas;eendje;narcis;bloesemtak;gieter;zon;madeliefje;slak;vogelhuisje;vlinder
39;vogelhuisje;lieveheersbeestje;krokus;slak;regenlaarzen;narcis;kikker;verfpot;wortel;klavertje vier;uitgekomen ei;haan;paasmand;eierdopje;paashaas;paasbrood
40;eendje;eierdopje;paasklokken;nest;paraplu;lieveheersbeestje;paashaas;vogeltje;regenboog;kikker;bloesemtak;regenlaarzen;slak;vogelhuisje;spiegelei;tulp
41;lammetje;lieveheersbeestje;kip;paasbrood;paashaas;vogelhuisje;paasei;bij;nest;chocolade-ei;paraplu;paasmand;chocoladehaas;uitgekomen ei;vlinder;spiegelei
42;bloesemtak;paasbrood;chocoladehaas;zon;wortel;kip;paasklokken;slak;krokus;chocolade-ei;spiegelei;eendje;klavertje vier;uitgekomen ei;regenlaarzen;bij
43;kikker;eierdopje;tulp;zon;chocoladehaas;lammetje;paasmand;wortel;verfpot;paasei;gieter;krokus;eendje;nest;lieveheersbeestje;chocolade-ei
44;paraplu;kikker;vogelhuisje;chocolade-ei;bij;paashaas;eendje;spiegelei;haan;regenboog;gieter;lammetje;vogeltje;eierdopje;kuiken;vlinder
45;chocolade-ei;regenlaarzen;tulp;vogeltje;kip;wortel;uitgekomen ei;nest;lammetje;verfpot;kikker;klavertje vier;madeliefje;paasei;haan;kuiken
46;chocoladehaas;paashaas;kip;haan;kuiken;bloesemtak;slak;zon;gieter;verfpot;madeliefje;paasmand;paraplu;paasklokken;lammetje;klavertje vier
47;vlinder;lammetje;krokus;paasei;tulp;madeliefje;vogelhuisje;kuiken;wortel;kikker;slak;narcis;klavertje vier;spiegelei;regenboog;paraplu
48;bloesemtak;verfpot;paasbrood;kuiken;eendje;vogeltje;paasei;bij;narcis;haan;lieveheersbeestje;eierdopje;zon;chocoladehaas;regenboog;uitgekomen ei
49;nest;kuiken;paasei;bij;bloesemtak;klavertje vier;tulp;zon;paraplu;paasklokken;slak;vogeltje;paasbrood;paashaas;regenboog;kip
50;paasmand;regenboog;paasklokken;chocolade-ei;paashaas;nest;lammetje;narcis;madeliefje;paasbrood;spiegelei;gieter;krokus;regenlaarzen;vogeltje;vlinder
51;tulp;gieter;paasklokken;paashaas;regenlaarzen;eierdopje;verfpot;klavertje vier;eendje;wortel;spiegelei;nest;paraplu;haan;paasmand;uitgekomen ei
52;vogeltje;kikker;eendje;narcis;chocolade-ei;vogelhuisje;lieveheersbeestje;haan;wortel;nest;paasklokken;vlinder;lammetje;paasei;bloesemtak;gieter
53;lieveheersbeestje;madeliefje;wortel;uitgekomen ei;regenboog;kikker;slak;paasmand;kip;paasbrood;nest;spiegelei;gieter;vogeltje;paashaas;chocoladehaas
54;lieveheersbeestje;paraplu;zon;bij;vlinder;kuiken;uitgekomen ei;madeliefje;narcis;kikker;klavertje vier;krokus;eierdopje;paasei;bloesemtak;kip
55;gieter;bij;narcis;kip;spiegelei;nest;bloesemtak;tulp;vogelhuisje;klavertje vier;chocoladehaas;paasklokken;vogeltje;eierdopje;paasmand;krokus
56;eendje;paashaas;lieveheersbeestje;paasei;klavertje vier;zon;chocolade-ei;vogelhuisje;verfpot;vlinder;paasklokken;regenlaarzen;chocoladehaas;madeliefje;kuiken;spiegelei
57;krokus;uitgekomen ei;eendje;paasmand;lammetje;vogelhuisje;tulp;haan;kip;verfpot;bij;lieveheersbeestje;regenlaarzen;gieter;chocoladehaas;kuiken
58;paasklokken;eierdopje;slak;nest;zon;bij;verfpot;chocolade-ei;paasbrood;vogelhuisje;narcis;regenboog;bloesemtak;regenlaarzen;wortel;vlinder
59;narcis;paasei;verfpot;kikker;paasbrood;paasklokken;tulp;regenlaarzen;bloesemtak;lammetje;haan;eendje;madeliefje;regenboog;paraplu;vogelhuisje
60;paashaas;spiegelei;uitgekomen ei;vlinder;haan;zon;bloesemtak;madeliefje;slak;eierdopje;vogelhuisje;krokus;eendje;wortel;kip;kikker
61;vogeltje;chocolade-ei;regenlaarzen;paasbrood;gieter;madeliefje;slak;klavertje vier;narcis;vlinder;eierdopje;regenboog;kikker;paraplu;bloesemtak;haan
62;kuiken;lieveheersbeestje;paasbrood;klavertje vier;paasmand;krokus;regenlaarzen;narcis;chocolade-ei;chocoladehaas;haan;tulp;kikker;lammetje;regenboog;paraplu
63;paasei;vogelhuisje;bij;lieveheersbeestje;krokus;wortel;bloesemtak;vogeltje;verfpot;vlinder;lammetje;slak;zon;kuiken;kip;chocoladehaas
64;chocolade-ei;uitgekomen ei;slak;bloesemtak;spiegelei;eendje;paraplu;paasmand;vlinder;kip;gieter;madeliefje;nest;lammetje;regenboog;verfpot
65;gieter;slak;paraplu;nest;kuiken;spiegelei;regenlaarzen;zon;vogelhuisje;chocoladehaas;paasbrood;paasei;paasmand;eierdopje;regenboog;paasklokken
66;vlinder;paasklokken;tulp;narcis;nest;kikker;uitgekomen ei;chocoladehaas;kuiken;wortel;paashaas;vogeltje;lieveheersbeestje;paasei;klavertje vier;spiegelei
67;eierdopje;verfpot;bloesemtak;zon;kikker;kuiken;tulp;gieter;paasbrood;regenlaarzen;vogeltje;chocolade-ei;lammetje;bij;madeliefje;paashaas
68;kip;vlinder;kuiken;krokus;vogeltje;paraplu;paasklokken;klavertje vier;tulp;slak;haan;uitgekomen ei;lieveheersbeestje;nest;vogelhuisje;gieter
69;paashaas;paasmand;eendje;vogeltje;chocoladehaas;verfpot;klavertje vier;slak;krokus;paasei;kikker;kip;spiegelei;narcis;regenboog;bij
70;lammetje;verfpot;spiegelei;paashaas;narcis;nest;haan;bij;regenlaarzen;wortel;madeliefje;klavertje vier;lieveheersbeestje;regenboog;zon;kip
71;uitgekomen ei;paasklokken;vogelhuisje;eierdopje;krokus;vogeltje;regenlaarzen;chocolade-ei;chocoladehaas;paashaas;madeliefje;lammetje;haan;wortel;tulp;bloesemtak
72;kuiken;regenboog;kikker;gieter;uitgekomen ei;chocolade-ei;madeliefje;chocoladehaas;krokus;verfpot;spiegelei;vogelhuisje;lieveheersbeestje;eierdopje;paasbrood;bloesemtak
73;paashaas;kikker;wortel;paasmand;eendje;haan;madeliefje;eierdopje;paasei;lammetje;kip;tulp;paasbrood;chocoladehaas;bij;kuiken
74;tulp;klavertje vier;lammetje;narcis;lieveheersbeestje;wortel;vlinder;paasei;zon;eendje;uitgekomen ei;verfpot;paasmand;bloesemtak;paasbrood;paraplu
75;bij;narcis;eierdopje;klavertje vier;eendje;slak;paraplu;vogeltje;nest;lieveheersbeestje;paasbrood;regenlaarzen;krokus;paasklokken;paasmand;zon
76;paasei;madeliefje;spiegelei;chocolade-ei;kikker;regenlaarzen;narcis;nest;klavertje vier;vogelhuisje;eierdopje;wortel;zon;tulp;paashaas;paasmand
77;lieveheersbeestje;paraplu;wortel;tulp;gieter;slak;kikker;zon;haan;paasklokken;regenboog;chocolade-ei;kuiken;vlinder;verfpot;paasbrood
78;paasei;chocoladehaas;kip;vogeltje;narcis;paashaas;lammetje;krokus;nest;uitgekomen ei;paraplu;regenlaarzen;haan;regenboog;eendje;vogelhuisje
79;uitgekomen ei;eendje;kip;regenlaarzen;klavertje vier;spiegelei;zon;vlinder;nest;gieter;vogeltje;verfpot;bij;paasklokken;regenboog;kuiken
80;haan;kikker;tulp;chocolade-ei;eendje;krokus;vlinder;kip;spiegelei;paasei;gieter;paasmand;bloesemtak;bij;paashaas;regenlaarzen
81;slak;paraplu;wortel;vogelhuisje;verfpot;paashaas;vogeltje;bij;eendje;spiegelei;uitgekomen ei;tulp;madeliefje;paasei;eierdopje;lammetje
82;regenboog;bij;spiegelei;chocoladehaas;krokus;bloesemtak;klavertje vier;paasbrood;verfpot;madeliefje;gieter;zon;lieveheersbeestje;slak;paasmand;nest
83;bloesemtak;kip;lammetje;slak;kuiken;haan;paasmand;paasbrood;chocolade-ei;vogelhuisje;narcis;nest;paasei;vlinder;tulp;regenboog
84;lieveheersbeestje;uitgekomen ei;paashaas;kuiken;vogelhuisje;wortel;paasmand;chocoladehaas;narcis;paasbrood;gieter;tulp;paasklokken;zon;vogeltje;haan
85;zon;uitgekomen ei;krokus;wortel;klavertje vier;bloesemtak;haan;kuiken;eendje;paraplu;chocoladehaas;verfpot;kikker;chocolade-ei;kip;eierdopje
86;eendje;paraplu;uitgekomen ei;vlinder;madeliefje;kip;lammetje;eierdopje;vogeltje;paasbrood;krokus;spiegelei;paasklokken;chocolade-ei;lieveheersbeestje;wortel
87;chocolade-ei;bij;zon;klavertje vier;kikker;gieter;paashaas;paraplu;vlinder;lieveheersbeestje;bloesemtak;paasmand;regenlaarzen;uitgekomen ei;slak;nest
88;paashaas;paasmand;spiegelei;verfpot;eierdopje;gieter;paasklokken;bij;vogelhuisje;regenlaarzen;regenboog;chocoladehaas;kikker;narcis;eendje;tulp
89;regenlaarzen;kikker;paasklokken;kip;slak;gieter;haan;lammetje;eierdopje;bloesemtak;paasei;chocoladehaas;regenboog;uitgekomen ei;klavertje vier;wortel
90;vlinder;lieveheersbeestje;kuiken;gieter;zon;vogelhuisje;chocolade-ei;slak;bij;eendje;paasbrood;kip;paasklokken;madeliefje;paasei;nest
91;paashaas;verfpot;chocoladehaas;chocolade-ei;lammetje;slak;eierdopje;krokus;vlinder;bloesemtak;kuiken;bij;spiegelei;nest;paasklokken;madeliefje
92;paasbrood;paraplu;vogeltje;gieter;eierdopje;paasmand;regenlaarzen;wortel;madeliefje;vogelhuisje;krokus;kikker;regenboog;lammetje;lieveheersbeestje;eendje
93;bij;lieveheersbeestje;haan;vogeltje;lammetje;krokus;paraplu;verfpot;paasklokken;kip;tulp;paasbrood;paasmand;paasei;vogelhuisje;klavertje vier
94;narcis;kikker;klavertje vier;madeliefje;slak;haan;eendje;wortel;paashaas;chocoladehaas;bloesemtak;nest;chocolade-ei;bij;regenboog;kuiken
95;lieveheersbeestje;nest;paasklokken;gieter;uitgekomen ei;chocolade-ei;bloesemtak;madeliefje;regenlaarzen;paasei;paraplu;tulp;zon;narcis;vogeltje;spiegelei
96;spiegelei;paasbrood;wortel;kip;uitgekomen ei;narcis;kuiken;nest;vlinder;zon;regenboog;eierdopje;paashaas;paasei;paraplu;gieter
97;vogelhuisje;wortel;lammetje;haan;paraplu;kip;klavertje vier;paasmand;regenlaarzen;paasklokken;eendje;vogeltje;kikker;vlinder;narcis;spiegelei
98;narcis;slak;chocolade-ei;verfpot;vogeltje;kuiken;eierdopje;paasbrood;paasmand;klavertje vier;bij;uitgekomen ei;chocoladehaas;bloesemtak;vlinder;paashaas
99;vogeltje;kikker;krokus;chocolade-ei;wortel;chocoladehaas;bloesemtak;narcis;paasei;klavertje vier;tulp;eendje;paasbrood;zon;vogelhuisje;regenboog
100;kuiken;verfpot;spiegelei;paraplu;lieveheersbeestje;zon;slak;madeliefje;krokus;regenlaarzen;tulp;paashaas;regenboog;vlinder;uitgekomen ei;kip
101;gieter;vlinder;chocoladehaas;slak;haan;regenlaarzen;krokus;narcis;vogeltje;lieveheersbeestje;kikker;vogelhuisje;bij;verfpot;madeliefje;paasklokken
102;krokus;vogelhuisje;nest;eierdopje;tulp;lammetje;bij;kuiken;paasbrood;regenboog;zon;spiegelei;chocoladehaas;chocolade-ei;paasei;verfpot
103;paasmand;kikker;eierdopje;eendje;madeliefje;spiegelei;vogeltje;regenboog;lammetje;uitgekomen ei;bloesemtak;haan;slak;tulp;zon;bij
104;gieter;klavertje vier;paasklokken;vogelhuisje;regenlaarzen;tulp;kip;kikker;lieveheersbeestje;paashaas;vlinder;regenboog;paraplu;uitgekomen ei;paasmand;narcis
105;madeliefje;wortel;uitgekomen ei;paashaas;bij;paasmand;eierdopje;kip;regenlaarzen;verfpot;gieter;paasbrood;chocoladehaas;paasklokken;paasei;spiegelei
106;lammetje;vlinder;gieter;lieveheersbeestje;haan;wortel;paasei;klavertje vier;paashaas;paasmand;eierdopje;kuiken;kip;paraplu;eendje;slak
107;slak;nest;kuiken;chocolade-ei;narcis;paasklokken;bloesemtak;eendje;verfpot;bij;haan;gieter;regenlaarzen;kip;krokus;paraplu
108;vlinder;regenlaarzen;paasbrood;eendje;haan;krokus;kuiken;nest;tulp;chocoladehaas;narcis;klavertje vier;uitgekomen ei;slak;vogeltje;madeliefje
109;zon;klavertje vier;paasmand;lammetje;vogelhuisje;spiegelei;kip;paasei;paasbrood;nest;uitgekomen ei;lieveheersbeestje;bloesemtak;haan;vogeltje;madeliefje
110;krokus;eendje;vogeltje;eierdopje;spiegelei;wortel;paasklokken;chocolade-ei;paraplu;lammetje;paashaas;bloesemtak;zon;paasei;haan;verfpot
111;chocolade-ei;vlinder;nest;madeliefje;lammetje;paashaas;vogelhuisje;eendje;paasbrood;regenboog;krokus;verfpot;paasmand;eierdopje;paasei;bloesemtak
112;lammetje;wortel;uitgekomen ei;vogeltje;paasbrood;madeliefje;lieveheersbeestje;chocoladehaas;tulp;gieter;bij;klavertje vier;kikker;paraplu;slak;verfpot
113;paasmand;lieveheersbeestje;vogelhuisje;slak;zon;paashaas;narcis;nest;uitgekomen ei;vlinder;paasklokken;chocoladehaas;wortel;kip;regenboog;chocolade-ei
114;krokus;lieveheersbeestje;chocolade-ei;bij;vogeltje;slak;klavertje vier;paasbrood;paraplu;tulp;kikker;bloesemtak;eierdopje;wortel;paasei;kuiken
115;zon;paasklokken;regenboog;spiegelei;lieveheersbeestje;kuiken;lammetje;paasmand;regenlaarzen;haan;paashaas;bloesemtak;chocoladehaas;verfpot;vlinder;tulp
116;kikker;paraplu;spiegelei;krokus;vlinder;gieter;bij;zon;vogelhuisje;paasklokken;nest;tulp;eierdopje;paasei;uitgekomen ei;regenlaarzen
117;kuiken;gieter;zon;klavertje vier;regenlaarzen;slak;bloesemtak;paashaas;chocolade-ei;wortel;tulp;paasei;lammetje;bij;narcis;haan
118;regenboog;madeliefje;eendje;gieter;eierdopje;haan;chocolade-ei;vogeltje;bij;tulp;verfpot;nest;narcis;lammetje;paasmand;chocoladehaas
119;vogelhuisje;zon;regenlaarzen;eendje;gieter;krokus;paasklokken;kuiken;narcis;uitgekomen ei;paasmand;kikker;paraplu;paasei;bloesemtak;wortel
120;kip;regenlaarzen;nest;haan;eendje;vogelhuisje;madeliefje;eierdopje;lieveheersbeestje;krokus;paraplu;spiegelei;lammetje;slak;chocoladehaas;paasbrood
121;regenboog;gieter;chocoladehaas;tulp;lieveheersbeestje;regenlaarzen;bloesemtak;slak;kip;spiegelei;vogelhuisje;narcis;madeliefje;kuiken;klavertje vier;kikker
122;gieter;eierdopje;vogeltje;haan;eendje;regenboog;paashaas;paasbrood;kikker;nest;chocolade-ei;wortel;verfpot;paasklokken;lieveheersbeestje;spiegelei
123;paasklokken;chocolade-ei;regenlaarzen;klavertje vier;regenboog;madeliefje;vlinder;nest;kip;lieveheersbeestje;bij;bloesemtak;vogelhuisje;vogeltje;tulp;krokus
124;krokus;bij;spiegelei;kuiken;verfpot;narcis;wortel;lammetje;paasei;vlinder;eendje;eierdopje;kikker;slak;zon;paasmand
125;spiegelei;kuiken;kikker;nest;slak;paasbrood;vogeltje;paashaas;verfpot;paasklokken;paraplu;uitgekomen ei;klavertje vier;madeliefje;wortel;chocolade-ei
126;paasmand;vlinder;lammetje;zon;chocolade-ei;narcis;vogeltje;eierdopje;kuiken;paasei;regenlaarzen;gieter;chocoladehaas;kip;klavertje vier;vogelhuisje
127;krokus;paraplu;paashaas;uitgekomen ei;kip;narcis;bij;eendje;paasbrood;zon;vogelhuisje;chocoladehaas;verfpot;paasklokken;regenboog;wortel
128;madeliefje;paashaas;paasbrood;uitgekomen ei;klavertje vier;chocoladehaas;kikker;kuiken;bloesemtak;vogeltje;regenboog;paasmand;kip;paasei;paraplu;lammetje
129;uitgekomen ei;zon;wortel;tulp;madeliefje;kip;bij;gieter;haan;eendje;vogelhuisje;spiegelei;paasbrood;narcis;lieveheersbeestje;lammetje
130;bloesemtak;haan;paasmand;nest;verfpot;gieter;tulp;kip;vogeltje;vogelhuisje;paasei;paashaas;paasklokken;chocoladehaas;vlinder;lammetje
131;bloesemtak;zon;kikker;klavertje vier;slak;madeliefje;regenlaarzen;paashaas;bij;eierdopje;regenboog;spiegelei;narcis;tulp;krokus;paasklokken
132;uitgekomen ei;krokus;chocolade-ei;paasmand;haan;paasei;madeliefje;eendje;bij;klavertje vier;eierdopje;paraplu;narcis;slak;verfpot;gieter
133;chocolade-ei;kuiken;tulp;haan;spiegelei;nest;vlinder;paasmand;paashaas;eendje;wortel;lammetje;lieveheersbeestje;klavertje vier;regenboog;vogelhuisje
134;chocoladehaas;vlinder;paasei;paraplu;bij;uitgekomen ei;haan;bloesemtak;lieveheersbeestje;kikker;paasmand;paasbrood;regenlaarzen;verfpot;krokus;zon
135;paasbrood;tulp;narcis;kuiken;regenboog;kip;slak;vogelhuisje;gieter;chocoladehaas;wortel;regenlaarzen;bij;nest;uitgekomen ei;haan
136;paasklokken;kip;regenboog;eierdopje;paasbrood;paraplu;klavertje vier;kikker;chocoladehaas;spiegelei;vogeltje;vlinder;paasei;tulp;chocolade-ei;nest
137;eendje;vogeltje;wortel;uitgekomen ei;kip;paashaas;vogelhuisje;lieveheersbeestje;spiegelei;nest;chocolade-ei;vlinder;slak;kuiken;bloesemtak;paasei
138;regenboog;kikker;haan;paraplu;lieveheersbeestje;wortel;klavertje vier;bloesemtak;chocolade-ei;zon;eierdopje;paasklokken;krokus;nest;gieter;madeliefje
139;verfpot;uitgekomen ei;narcis;eendje;kikker;paraplu;vogelhuisje;gieter;lieveheersbeestje;spiegelei;lammetje;nest;krokus;paashaas;madeliefje;vlinder
140;vogelhuisje;klavertje vier;eendje;paasbrood;madeliefje;paasmand;regenlaarzen;verfpot;bloesemtak;paashaas;bij;kuiken;regenboog;slak;tulp;paasei
141;eierdopje;chocoladehaas;lammetje;haan;lieveheersbeestje;nest;kuiken;kip;zon;paasklokken;krokus;paashaas;chocolade-ei;paasmand;vogeltje;vlinder
142;paraplu;narcis;verfpot;zon;regenboog;regenlaarzen;kikker;kuiken;paasmand;haan;wortel;lammetje;vogeltje;bloesemtak;kip;chocoladehaas
143;paasei;regenlaarzen;paraplu;lieveheersbeestje;regenboog;narcis;madeliefje;eierdopje;paasbrood;spiegelei;kikker;vlinder;eendje;paasklokken;klavertje vier;paasmand
144;vogeltje;verfpot;tulp;slak;bij;paashaas;lammetje;wortel;gieter;kuiken;regenlaarzen;vlinder;krokus;paasei;spiegelei;paasklokken
145;nest;chocoladehaas;madeliefje;verfpot;lieveheersbeestje;kip;klavertje vier;eierdopje;vogelhuisje;paraplu;lammetje;chocolade-ei;uitgekomen ei;paasbrood;kuiken;paasklokken
146;narcis;paasbrood;zon;madeliefje;paasei;chocoladehaas;tulp;paashaas;gieter;bloesemtak;nest;slak;vogelhuisje;eierdopje;haan;uitgekomen ei
147;vogeltje;kip;gieter;uitgekomen ei;slak;eendje;lammetje;chocolade-ei;tulp;paasklokken;zon;bij;nest;kikker;wortel;paashaas
148;regenlaarzen;paraplu;chocoladehaas;bloesemtak;kuiken;vogeltje;haan;eierdopje;vlinder;narcis;lieveheersbeestje;paasei;regenboog;slak;spiegelei;wortel
149;regenboog;lieveheersbeestje;madeliefje;uitgekomen ei;kikker;zon;chocolade-ei;paasmand;regenlaarzen;slak;kip;eendje;spiegelei;paasbrood;haan;krokus
150;narcis;krokus;paasbrood;tulp;wortel;vogeltje;spiegelei;verfpot;bij;kip;vlinder;lammetje;chocoladehaas;klavertje vier;eendje;zon
151;chocoladehaas;eendje;paasei;bij;paashaas;paasmand;uitgekomen ei;gieter;kikker;zon;haan;eierdopje;lieveheersbeestje;nest;vogelhuisje;paasklokken
152;paasklokken;krokus;paraplu;slak;verfpot;uitgekomen ei;narcis;regenlaarzen;klavertje vier;lammetje;chocolade-ei;paashaas;kuiken;wortel;bloesemtak;vogelhuisje
153;paasbrood;regenboog;kip;zon;kuiken;bloesemtak;vogeltje;paasmand;klavertje vier;regenlaarzen;lammetje;paasklokken;krokus;madeliefje;eendje;verfpot
154;chocolade-ei;vlinder;chocoladehaas;paasmand;gieter;bij;lammetje;krokus;spiegelei;paasbrood;paraplu;kikker;klavertje vier;regenlaarzen;bloesemtak;eierdopje
155;gieter;eierdopje;paraplu;vogeltje;verfpot;paasbrood;paasei;vogelhuisje;vlinder;regenboog;bloesemtak;kikker;chocolade-ei;lieveheersbeestje;paasklokken;bij
156;vlinder;spiegelei;paasmand;vogelhuisje;tulp;chocolade-ei;vogeltje;madeliefje;eierdopje;haan;kuiken;narcis;kikker;bloesemtak;nest;uitgekomen ei
157;lieveheersbeestje;krokus;verfpot;wortel;uitgekomen ei;regenboog;chocoladehaas;paraplu;bij;lammetje;slak;spiegelei;regenlaarzen;nest;haan;paasklokken
158;lammetje;regenlaarzen;paraplu;paasbrood;chocolade-ei;vlinder;krokus;nest;paasei;tulp;kuiken;zon;slak;vogelhuisje;klavertje vier;paashaas
159;kuiken;regenboog;lieveheersbeestje;madeliefje;tulp;paasbrood;zon;paasei;verfpot;slak;kip;wortel;klavertje vier;narcis;chocolade-ei;uitgekomen ei
160;tulp;madeliefje;klavertje vier;kikker;eendje;bij;nest;bloesemtak;gieter;kip;wortel;paasmand;vlinder;spiegelei;narcis;lieveheersbeestje
161;vogeltje;paasmand;narcis;haan;verfpot;kikker;wortel;paraplu;bij;kuiken;bloesemtak;eendje;krokus;paashaas;klavertje vier;gieter
162;paraplu;eierdopje;chocoladehaas;vogeltje;regenlaarzen;spiegelei;zon;narcis;paashaas;kikker;vogelhuisje;paasbrood;kip;paasmand;madeliefje;uitgekomen ei
163;kikker;eierdopje;krokus;tulp;paashaas;wortel;chocoladehaas;eendje;klavertje vier;slak;nest;kip;haan;narcis;paasei;paasklokken
164;vlinder;regenlaarzen;chocoladehaas;regenboog;eierdopje;paashaas;lieveheersbeestje;nest;paasei;vogeltje;eendje;lammetje;kuiken;uitgekomen ei;gieter;wortel
165;paasklokken;zon;chocolade-ei;haan;paraplu;tulp;madeliefje;bij;kip;regenlaarzen;narcis;chocoladehaas;gieter;vlinder;krokus;lammetje
166;krokus;vogeltje;paasklokken;verfpot;vogelhuisje;slak;chocoladehaas;regenboog;haan;paasmand;tulp;eendje;nest;bloesemtak;zon;lieveheersbeestje
167;wortel;madeliefje;gieter;chocolade-ei;paashaas;verfpot;paraplu;eendje;bloesemtak;kuiken;regenlaarzen;eierdopje;regenboog;kip;vogelhuisje;slak
168;haan;kikker;tulp;gieter;paasmand;paraplu;uitgekomen ei;krokus;paasei;madeliefje;chocolade-ei;paasbrood;vogeltje;regenboog;lammetje;paasklokken
169;wortel;krokus;slak;eierdopje;haan;vlinder;paasklokken;bij;kuiken;paasbrood;regenlaarzen;klavertje vier;spiegelei;zon;vogelhuisje;tulp
170;madeliefje;verfpot;kikker;eendje;paasklokken;spiegelei;bij;lammetje;paasmand;paasbrood;chocolade-ei;kip;vogelhuisje;paashaas;lieveheersbeestje;eierdopje
171;gieter;vogeltje;paraplu;vlinder;klavertje vier;paasmand;lieveheersbeestje;regenboog;nest;narcis;paasei;chocolade-ei;uitgekomen ei;wortel;vogelhuisje;spiegelei
172;paasklokken;bij;paashaas;lieveheersbeestje;spiegelei;gieter;tulp;madeliefje;kikker;vlinder;chocoladehaas;lammetje;paasei;uitgekomen ei;zon;bloesemtak
173;krokus;zon;eendje;verfpot;chocolade-ei;narcis;madeliefje;bij;tulp;spiegelei;slak;chocoladehaas;bloesemtak;lieveheersbeestje;paasei;kip
174;regenboog;paasbrood;haan;krokus;lammetje;nest;paraplu;gieter;kuiken;slak;verfpot;paashaas;narcis;paasmand;regenlaarzen;uitgekomen ei
175;bij;lammetje;verfpot;kuiken;nest;eendje;slak;klavertje vier;kip;gieter;paasbrood;eierdopje;regenlaarzen;paasei;wortel;vogelhuisje
176;paasklokken;slak;eierdopje;vogeltje;vogelhuisje;uitgekomen ei;wortel;regenboog;bij;paasmand;paraplu;klavertje vier;eendje;bloesemtak;chocolade-ei;paasbrood
177;verfpot;nest;paashaas;vogeltje;vlinder;paasmand;spiegelei;bloesemtak;paasei;kikker;paasbrood;madeliefje;tulp;narcis;lammetje;zon
178;zon;vlinder;madeliefje;haan;tulp;chocoladehaas;nest;lieveheersbeestje;slak;paashaas;paasmand;kip;gieter;regenlaarzen;vogeltje;narcis
179;slak;vogelhuisje;spiegelei;gieter;paasklokken;regenboog;krokus;haan;paraplu;kikker;eendje;vogeltje;uitgekomen ei;chocoladehaas;zon;eierdopje
180;chocoladehaas;zon;paraplu;haan;bloesemtak;bij;kuiken;vlinder;tulp;vogelhuisje;uitgekomen ei;vogeltje;kikker;wortel;kip;paasklokken
181;paasbrood;klavertje vier;bloesemtak;paashaas;gieter;eierdopje;regenlaarzen;kuiken;lieveheersbeestje;madeliefje;nest;haan;verfpot;lammetje;regenboog;paasei
182;tulp;eierdopje;uitgekomen ei;regenboog;bij;nest;narcis;chocoladehaas;klavertje vier;wortel;paasklokken;regenlaarzen;chocolade-ei;paasei;lieveheersbeestje;kip
183;verfpot;vogelhuisje;krokus;klavertje vier;kikker;bij;kip;zon;kuiken;vlinder;regenlaarzen;paashaas;chocolade-ei;bloesemtak;paasklokken;paasmand
184;krokus;klavertje vier;chocoladehaas;nest;eierdopje;spiegelei;paraplu;regenboog;zon;lieveheersbeestje;verfpot;paasmand;eendje;kuiken;wortel;vogeltje
185;slak;klavertje vier;narcis;madeliefje;lammetje;paasklokken;kikker;eierdopje;vogelhuisje;bloesemtak;paasei;vlinder;uitgekomen ei;paraplu;eendje;chocoladehaas
186;spiegelei;bij;krokus;kip;lieveheersbeestje;slak;kuiken;madeliefje;regenlaarzen;paasei;wortel;kikker;paasbrood;narcis;lammetje;gieter
187;paraplu;lammetje;vlinder;paasbrood;paashaas;zon;gieter;tulp;vogeltje;eendje;haan;verfpot;chocolade-ei;nest;krokus;kip
188;vlinder;regenlaarzen;paashaas;narcis;vogeltje;chocoladehaas;lieveheersbeestje;chocolade-ei;krokus;vogelhuisje;klavertje vier;eendje;haan;paasmand;paasklokken;regenboog
189;paasei;krokus;bij;regenboog;uitgekomen ei;lammetje;eierdopje;chocolade-ei;spiegelei;wortel;haan;klavertje vier;slak;vlinder;kuiken;lieveheersbeestje
190;paraplu;tulp;bloesemtak;madeliefje;wortel;zon;kuiken;paasei;kikker;bij;paasmand;nest;regenboog;slak;vlinder;verfpot
191;haan;eierdopje;verfpot;uitgekomen ei;wortel;kikker;madeliefje;nest;vogelhuisje;paasklokken;kuiken;bij;chocolade-ei;gieter;eendje;slak
192;paasmand;paasbrood;chocoladehaas;gieter;kip;krokus;vogeltje;tulp;regenboog;chocolade-ei;vogelhuisje;klavertje vier;kikker;verfpot;paashaas;regenlaarzen
193;spiegelei;paraplu;nest;kikker;narcis;vlinder;paashaas;paasbrood;paasklokken;haan;lieveheersbeestje;wortel;zon;paasmand;uitgekomen ei;bloesemtak
194;regenlaarzen;eierdopje;chocolade-ei;lammetje;bloesemtak;tulp;kuiken;chocoladehaas;bij;wortel;regenboog;kip;narcis;paasbrood;eendje;spiegelei
195;slak;spiegelei;haan;verfpot;kuiken;bij;kip;uitgekomen ei;chocolade-ei;vogeltje;madeliefje;lammetje;chocoladehaas;eierdopje;paasei;zon
196;krokus;vogeltje;madeliefje;klavertje vier;zon;gieter;spiegelei;paasbrood;lieveheersbeestje;paasei;paashaas;uitgekomen ei;regenlaarzen;eendje;narcis;kikker
197;vlinder;krokus;kikker;lammetje;vogelhuisje;kip;eierdopje;paasmand;nest;lieveheersbeestje;paraplu;klavertje vier;regenboog;spiegelei;bloesemtak;eendje
198;spiegelei;paasklokken;narcis;haan;klavertje vier;tulp;regenlaarzen;paraplu;madeliefje;verfpot;paashaas;kuiken;slak;paasei;vogeltje;regenboog
199;lieveheersbeestje;kuiken;bloesemtak;narcis;wortel;regenboog;haan;eendje;vogelhuisje;eierdopje;chocoladehaas;paasklokken;tulp;paashaas;verfpot;madeliefje
200;klavertje vier;chocoladehaas;bloesemtak;gieter;verfpot;slak;lammetje;bij;chocolade-ei;eendje;kikker;vogelhuisje;spiegelei;haan;lieveheersbeestje;paasbrood
`
};
