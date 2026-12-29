// Panneaux dessinés en SVG dans un carré 100×100, d'après les planches de l'IISR.
const R = '#d5202b', B = '#1f4fa3', J = '#ffc61a', K = '#16181d', W = '#fff';

const tri = p => `<path d="M50 6 L96 88 H4 Z" fill="${W}" stroke="${W}" stroke-width="7" stroke-linejoin="round"/><path d="M50 11 L91 84 H9 Z" fill="${W}" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>${p}`;
const rond = p => `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="39.5" fill="${W}" stroke="${R}" stroke-width="11"/>${p}`;
const obl = p => `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="44" fill="${B}"/>${p}`;
const carre = p => `<rect x="4" y="4" width="92" height="92" rx="8" fill="${W}"/><rect x="7" y="7" width="86" height="86" rx="6" fill="${B}"/>${p}`;
const los = p => `<rect x="17" y="17" width="66" height="66" rx="6" transform="rotate(45 50 50)" fill="${W}" stroke="${K}" stroke-width="1.5"/><rect x="26" y="26" width="48" height="48" rx="2" transform="rotate(45 50 50)" fill="${J}"/>${p}`;
const barre = (c = R, w = 9) => `<path d="M22 22 L78 78" stroke="${c}" stroke-width="${w}"/>`;
const txt = (s, size = 40, y = 64, fill = K, x = 50) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Overpass,Arial,sans-serif" font-weight="800" font-size="${size}" fill="${fill}">${s}</text>`;
const fleche = (d, c = W, w = 10) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const pointe = (x, y, a, c = W, s = 1) => `<path d="M0 -15 L15 7 H-15 Z" transform="translate(${x} ${y}) rotate(${a}) scale(${s})" fill="${c}"/>`;

const auto = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-13 0 L-9.5 -9 Q-9 -11 -6 -11 H6 Q9 -11 9.5 -9 L13 0 Q15 1 15 3 V11 H-15 V3 Q-15 1 -13 0Z M-9.5 -1 H9.5 L7.2 -7.5 H-7.2Z" fill-rule="evenodd"/><rect x="-14" y="10" width="6" height="5" rx="1"/><rect x="8" y="10" width="6" height="5" rx="1"/></g>`;
const velo = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="-14" cy="7" r="9"/><circle cx="14" cy="7" r="9"/><path d="M-14 7 L-7 -6 H8 L-1 7 Z M-1 7 L-8 -9 M-12 -9 H-5 M14 7 L7 -10 H12"/></g>`;
const pieton = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-20" r="4.6" fill="${c}" stroke="none"/><path d="M0 -11 L-1 3" stroke-width="8"/><path d="M-1 4 L7 12 L9 22 M-1 4 L-5 13 L-12 21" stroke-width="5"/><path d="M1 -11 L9 -4 L14 0 M-1 -11 L-9 -5 L-10 3" stroke-width="3.6"/></g>`;
const enfant = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-15" r="4.6" fill="${c}"/><path d="M-3 -9 H3 L8 6 H-8Z" fill="${c}"/><path d="M-3 6 V17 M3 6 V17 M4 -7 L10 2 M-4 -7 L-10 2" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/></g>`;

export const SIGNS = {
  // Danger
  A1a: ['Virage à droite', tri(fleche('M37 78 V64 Q37 51 52 51', K, 9) + pointe(58, 51, 90, K, .8))],
  A1b: ['Virage à gauche', tri(fleche('M63 78 V64 Q63 51 48 51', K, 9) + pointe(42, 51, -90, K, .8))],
  A2b: ['Ralentisseur de type dos-d’âne', tri(`<path d="M22 74 H78 V70 Q66 70 62 62 Q57 52 50 52 Q43 52 38 62 Q34 70 22 70Z" fill="${K}"/>`)],
  A3: ['Chaussée rétrécie', tri(`<path d="M35 77 V66 L43 54 V38 M65 77 V66 L57 54 V38" fill="none" stroke="${K}" stroke-width="7"/>`)],
  A4: ['Chaussée particulièrement glissante', tri(auto(50, 50, .85, K) + fleche('M38 78 Q46 73 40 68 M58 78 Q66 73 60 68', K, 4))],
  A7: ['Passage à niveau muni de barrières', tri([31, 41, 51, 61].map(x => `<path d="M${x} 76 V52 L${x + 4} 46 L${x + 8} 52 V76Z" fill="${K}"/>`).join('') + `<path d="M27 58 H73 M27 69 H73" stroke="${K}" stroke-width="4"/>`)],
  A8: ['Passage à niveau sans barrière', tri(`<g fill="${K}" transform="translate(7 12) scale(.86)"><path d="M26 66 V58 H40 V50 H56 V46 H59 V58 H66 V50 H70 V58 L74 66Z"/><circle cx="36" cy="71" r="5"/><circle cx="50" cy="71" r="5"/><circle cx="64" cy="72" r="3.6"/><circle cx="66" cy="44" r="4.5"/><circle cx="59" cy="39" r="5"/><circle cx="51" cy="36" r="4"/></g>`)],
  A13a: ['Endroit fréquenté par les enfants', tri(enfant(40, 60, .92, K) + enfant(60, 63, .76, K))],
  A13b: ['Passage pour piétons', tri(pieton(50, 54, .86, K) + [26, 38, 50, 62].map(x => `<path d="M${x + 3} 74 H${x + 9} L${x + 8} 79 H${x}Z" fill="${K}"/>`).join(''))],
  A14: ['Autres dangers', tri(`<path d="M44 36 Q50 30 56 36 L53 62 H47Z" fill="${K}"/><circle cx="50" cy="72" r="5" fill="${K}"/>`)],
  A17: ['Annonce de feux tricolores', tri(`<rect x="40" y="32" width="20" height="46" rx="9" fill="${K}"/><circle cx="50" cy="41" r="6" fill="${R}"/><circle cx="50" cy="55" r="6" fill="${J}"/><circle cx="50" cy="69" r="6" fill="#2aa84f"/>`)],
  A18: ['Circulation dans les deux sens', tri(fleche('M41 44 V64 M59 78 V58', K, 7) + pointe(41, 69, 180, K, .7) + pointe(59, 51, 0, K, .7))],
  A21: ['Débouché de cyclistes venant de droite ou de gauche', tri(velo(50, 62, .95, K))],
  // Intersections et priorité
  AB1: ['Intersection avec priorité à droite', tri(`<path d="M36 42 L64 76 M64 42 L36 76" stroke="${K}" stroke-width="9"/>`)],
  AB2: ['Priorité à la prochaine intersection', tri(`<path d="M50 34 L60 48 H55 V78 H45 V48 H40Z" fill="${K}"/><path d="M33 62 H67" stroke="${K}" stroke-width="5"/>`)],
  AB3a: ['Cédez le passage', `<g transform="rotate(180 50 50)"><path d="M50 6 L96 88 H4 Z" fill="${W}" stroke="${W}" stroke-width="7" stroke-linejoin="round"/><path d="M50 11 L91 84 H9 Z" fill="${W}" stroke="${R}" stroke-width="11" stroke-linejoin="round"/></g>`],
  AB4: ['Stop', `<path d="M30 3 H70 L97 30 V70 L70 97 H30 L3 70 V30Z" fill="${W}"/><path d="M32 7 H68 L93 32 V68 L68 93 H32 L7 68 V32Z" fill="${R}"/>${txt('STOP', 33, 62, W)}`],
  AB4neige: ['Panneau octogonal recouvert de neige', `<path d="M30 3 H70 L97 30 V70 L70 97 H30 L3 70 V30Z" fill="#c9d3dd"/><path d="M32 7 H68 L93 32 V68 L68 93 H32 L7 68 V32Z" fill="${R}"/><path d="M8 30 L31 6 H69 L94 31 V66 L84 76 Q74 70 66 79 Q52 72 40 82 Q28 74 17 78 L8 68Z" fill="#f6f9fc"/><path d="M14 40 Q30 30 44 38 T80 34" stroke="#d3dde8" stroke-width="5" fill="none" stroke-linecap="round"/>`],
  AB6: ['Route à caractère prioritaire', los('')],
  AB7: ['Fin du caractère prioritaire', los(`<path d="M26 66 L66 26 L74 34 L34 74Z" fill="${K}"/>`)],
  AB25: ['Carrefour à sens giratoire', tri([0, 120, 240].map(a => `<g transform="rotate(${a} 50 62)">${fleche('M50 47 A15 15 0 0 0 36 57', K, 5)}<path d="M29 56 L41 60 L34 67Z" fill="${K}"/></g>`).join(''))],
  // Interdiction
  B0: ['Circulation interdite à tout véhicule dans les deux sens', rond('')],
  B1: ['Sens interdit', `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="44" fill="${R}"/><rect x="16" y="41" width="68" height="18" fill="${W}"/>`],
  B2a: ['Interdiction de tourner à gauche', rond(fleche('M60 76 V50 Q60 41 51 41 H42', K, 9) + pointe(35, 41, -90, K, .85) + barre())],
  B2c: ['Interdiction de faire demi-tour', rond(fleche('M63 76 V44 Q63 32 51 32 Q39 32 39 44 V58', K, 9) + pointe(39, 64, 180, K, .8) + barre())],
  B3: ['Interdiction de dépasser', rond(auto(35, 50, .82, R) + auto(65, 50, .82, K))],
  B6a1: ['Stationnement interdit', `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="10"/>${barre(R, 10)}`],
  B6d: ['Arrêt et stationnement interdits', `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="10"/><path d="M22 22 L78 78 M78 22 L22 78" stroke="${R}" stroke-width="10"/>`],
  B9b: ['Accès interdit aux cycles', rond(velo(50, 48, 1.1, K))],
  B15: ['Cédez le passage à la circulation venant en sens inverse', rond(fleche('M37 30 V56', K, 11) + pointe(37, 64, 180, K, 1) + fleche('M64 72 V46', R, 6) + pointe(64, 36, 0, R, .75))],
  B14_30: ['Vitesse limitée à 30 km/h', rond(txt('30', 46, 67))],
  B14_50: ['Vitesse limitée à 50 km/h', rond(txt('50', 46, 67))],
  B14_70: ['Vitesse limitée à 70 km/h', rond(txt('70', 46, 67))],
  // Obligation
  B21b: ['Direction obligatoire à la prochaine intersection : tout droit', obl(fleche('M50 80 V38', W, 13) + pointe(50, 32, 0, W, 1.25))],
  B21c1: ['Direction obligatoire à la prochaine intersection : à droite', obl(fleche('M38 78 V56 Q38 44 50 44 H60', W, 12) + pointe(68, 44, 90, W, 1.15))],
  B22a: ['Piste ou bande obligatoire pour les cycles', obl(velo(50, 48, 1.25, W))],
  // Fin de prescription
  B31: ['Fin de toutes les interdictions précédemment signalées', `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="44" fill="${W}" stroke="${K}" stroke-width="3"/><path d="M14 74 L74 14 L86 26 L26 86Z" fill="${K}"/>`],
  // Zones
  B30: ['Entrée d’une zone 30', `<rect x="14" y="0" width="72" height="100" rx="7" fill="${W}"/><rect x="17" y="3" width="66" height="94" rx="5" fill="${W}" stroke="${R}" stroke-width="3"/>${txt('ZONE', 17, 24)}<circle cx="50" cy="61" r="25" fill="${W}" stroke="${R}" stroke-width="9"/>${txt('30', 28, 71)}`],
  B52: ['Entrée d’une zone de rencontre', carre(pieton(30, 56, 1.05, W) + velo(68, 44, .72, W) + auto(46, 21, .62, W) + `<circle cx="72" cy="74" r="15" fill="${W}" stroke="${R}" stroke-width="5"/>${txt('20', 16, 80, K, 72)}`)],
  B54: ['Entrée d’une aire piétonne', carre(`<g fill="${W}" stroke="${W}" stroke-linecap="round"><circle cx="38" cy="21" r="7" stroke="none"/><path d="M38 36 V56" stroke-width="15"/><path d="M34 58 V84 M42 58 V84" stroke-width="6.5"/><path d="M28 36 L26 56 M48 36 L56 56" stroke-width="5"/></g>` + enfant(68, 65, 1.1, W))],
  // Indication
  C12: ['Circulation à sens unique', carre(fleche('M50 84 V42', W, 17) + pointe(50, 36, 0, W, 1.7))],
  C13a: ['Impasse', carre(`<path d="M50 90 V34" stroke="${W}" stroke-width="15"/><rect x="26" y="18" width="48" height="17" fill="${R}" stroke="${W}" stroke-width="3"/>`)],
  C18: ['Priorité par rapport à la circulation venant en sens inverse', carre(fleche('M66 82 V42', W, 13) + pointe(66, 34, 0, W, 1.2) + fleche('M34 20 V62', R, 8) + pointe(34, 68, 180, R, .95))],
  C20a: ['Passage pour piétons', carre(`<path d="M50 14 L88 84 H12Z" fill="${W}"/>` + pieton(50, 56, .82, K) + [24, 36, 48, 60, 72].map(x => `<path d="M${x} 76 H${x + 6} L${x + 5} 81 H${x - 2}Z" fill="${K}"/>`).join(''))],
  C113: ['Piste ou bande cyclable conseillée et réservée aux cycles', carre(velo(50, 48, 1.3, W))],
  C207: ['Début d’une section d’autoroute', carre(`<path d="M30 86 L40 16 H48 L44 86Z M70 86 L60 16 H52 L56 86Z" fill="${W}"/><path d="M14 42 H86" stroke="${B}" stroke-width="15"/><path d="M14 40 H86" stroke="${W}" stroke-width="7"/><path d="M22 40 V54 M78 40 V54" stroke="${W}" stroke-width="5"/>`)],
};

/** Panneau d'agglomération : largeur variable, renvoyé dans une boîte 160×60. */
export const ville = (nom, fin) => `<rect width="160" height="56" rx="5" fill="${R}"/><rect x="4" y="4" width="152" height="48" rx="3" fill="${W}"/><text x="80" y="36" text-anchor="middle" font-family="Overpass,Arial,sans-serif" font-weight="800" font-size="24" fill="${K}">${nom}</text>${fin ? `<path d="M6 50 L154 6" stroke="${R}" stroke-width="7"/>` : ''}`;

export const signName = c => (SIGNS[c] || ['', ''])[0];
export const signG = c => { if (!SIGNS[c]) throw new Error('Panneau inconnu : ' + c); return SIGNS[c][1]; };
export const signSvg = (c, size = 72) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${signName(c)}">${signG(c)}</svg>`;
