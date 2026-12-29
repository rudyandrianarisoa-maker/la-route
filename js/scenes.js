// Moteur de scènes. Chaque scène est un objet { t: type, ... } rendu en SVG 400×270.
import { signG, signName, ville } from './signs.js';

const W = 400, H = 270;
const C = { vous: '#2f6fe0', rouge: '#d8323a', jaune: '#f2b711', vert: '#2f9e5b', blanc: '#eef1f4', gris: '#8b95a1', noir: '#2a2f38' };
const n = v => Math.round(v * 10) / 10;
const pts = a => a.map(p => n(p[0]) + ',' + n(p[1])).join(' ');
const wrap = (inner, label) => `<svg class="scene" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label || ''}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
let uid = 0;

/* ---------- Véhicules vus de dessus (nez vers le haut, centrés en 0,0) ---------- */
function dessus(kind, color, o = {}) {
  const c = C[color] || color;
  const clig = (x, y) => `<circle class="clig" cx="${x}" cy="${y}" r="3.4" fill="#ff9d00"/>`;
  const sig = (w, h) => o.clig === 'g' ? clig(-w, -h) + clig(-w, h) : o.clig === 'd' ? clig(w, -h) + clig(w, h) : o.clig === '2' ? clig(-w, -h) + clig(-w, h) + clig(w, -h) + clig(w, h) : '';
  const ombre = (w, h) => `<rect x="${-w / 2 + 2}" y="${-h / 2 + 3}" width="${w}" height="${h}" rx="6" fill="#000" opacity=".22"/>`;
  if (kind === 'velo') return `<ellipse cx="1" cy="2" rx="6" ry="13" fill="#000" opacity=".2"/><path d="M0 -15 V15" stroke="#22262d" stroke-width="3" stroke-linecap="round"/><path d="M-7 -7 H7" stroke="#22262d" stroke-width="2.4" stroke-linecap="round"/><ellipse cy="2" rx="6.5" ry="7" fill="${c}"/><circle cy="-2" r="4.6" fill="#fff"/><circle cy="-2" r="2.6" fill="${c}"/>`;
  if (kind === 'moto') return `<ellipse cx="1" cy="2" rx="7" ry="16" fill="#000" opacity=".2"/><path d="M0 -17 V17" stroke="#22262d" stroke-width="6" stroke-linecap="round"/><path d="M-9 -8 H9" stroke="#22262d" stroke-width="3" stroke-linecap="round"/><ellipse cy="3" rx="8" ry="8" fill="${c}"/><circle cy="-1" r="5.4" fill="#22262d"/>${sig(6, 13)}`;
  if (kind === 'camion' || kind === 'bus') {
    const L = kind === 'bus' ? 74 : 68;
    return ombre(26, L) + (kind === 'bus'
      ? `<rect x="-13" y="${-L / 2}" width="26" height="${L}" rx="5" fill="${c}"/><rect x="-10" y="${-L / 2 + 2}" width="20" height="7" rx="2" fill="#24313f"/><rect x="-8" y="-20" width="16" height="14" rx="2" fill="#fff" opacity=".35"/><rect x="-8" y="8" width="16" height="14" rx="2" fill="#fff" opacity=".35"/>`
      : `<rect x="-12" y="${-L / 2}" width="24" height="17" rx="4" fill="${c}"/><rect x="-10" y="${-L / 2 + 2}" width="20" height="5" rx="2" fill="#24313f"/><rect x="-13" y="${-L / 2 + 19}" width="26" height="${L - 19}" rx="2" fill="#f5f6f8" stroke="#c5ccd4"/>`) + sig(12, L / 2 - 4);
  }
  const amb = kind === 'pompier' || kind === 'police';
  const cc = kind === 'pompier' ? '#d8232c' : kind === 'police' ? '#f4f6f9' : c;
  return ombre(21, 40) + `<rect x="-10.5" y="-20" width="21" height="40" rx="6.5" fill="${cc}"/><rect x="-10.5" y="-20" width="21" height="40" rx="6.5" fill="none" stroke="#000" stroke-opacity=".18"/><path d="M-8 -9 Q0 -13.5 8 -9 L6.8 -2 H-6.8Z" fill="#24313f"/><path d="M-7 13.5 Q0 15.5 7 13.5 L6.2 8.5 H-6.2Z" fill="#24313f"/><path d="M-8.8 -5 V9 M8.8 -5 V9" stroke="#24313f" stroke-width="1.8"/><rect x="-9" y="-19.5" width="5" height="2.6" rx="1" fill="#fff8d6"/><rect x="4" y="-19.5" width="5" height="2.6" rx="1" fill="#fff8d6"/><rect x="-9" y="17.4" width="5" height="2.2" rx="1" fill="#b3161f"/><rect x="4" y="17.4" width="5" height="2.2" rx="1" fill="#b3161f"/>${kind === 'police' ? '<path d="M-10 4 H10" stroke="#1f4fa3" stroke-width="3"/>' : ''}${amb ? '<rect x="-7" y="1" width="14" height="4" rx="2" fill="#0b2d6b"/><circle class="gyro" cx="-3.5" cy="3" r="5" fill="#2b8cff"/><circle class="gyro g2" cx="3.5" cy="3" r="5" fill="#2b8cff"/>' : ''}${sig(9.5, 17)}`;
}
const etiquette = (x, y, s, vous) => `<g transform="translate(${n(x)} ${n(y)})" class="etq">${vous ? `<path d="M-19 -9 H19 Q23 -9 23 -5 V5 Q23 9 19 9 H-19 Q-23 9 -23 5 V-5 Q-23 -9 -19 -9Z" fill="#fff" stroke="${C.vous}" stroke-width="2.4"/><text y="4.6" text-anchor="middle" font-size="13" font-weight="800" fill="${C.vous}">Vous</text>` : `<circle r="10" fill="#fff" stroke="#16181d" stroke-width="2"/><text y="4.8" text-anchor="middle" font-size="13.5" font-weight="800" fill="#16181d">${s}</text>`}</g>`;

/* ---------- Décor vu de dessus ---------- */
function herbe(ville_) {
  let s = `<rect width="${W}" height="${H}" fill="${ville_ ? '#c9cdc6' : '#8dbb6a'}"/>`;
  const T = [[30, 30], [78, 52], [38, 84], [330, 24], [372, 62], [312, 60], [26, 236], [76, 214], [54, 252], [334, 246], [376, 208], [318, 212]];
  if (ville_) {
    const m = (x, y, w, h, c) => `<rect x="${x + 4}" y="${y + 5}" width="${w}" height="${h}" fill="#000" opacity=".16"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x} ${y + h / 2} H${x + w}" stroke="#000" stroke-opacity=".16" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${h / 2}" fill="#fff" opacity=".1"/>`;
    s += m(6, 4, 52, 44, '#b9654a') + m(66, 4, 40, 36, '#a8573f') + m(300, 4, 44, 40, '#c2735a') + m(352, 4, 46, 44, '#8f98a3') + m(4, 226, 50, 44, '#8f98a3') + m(62, 234, 44, 40, '#b9654a') + m(302, 230, 46, 40, '#a8573f') + m(356, 224, 44, 48, '#c2735a');
  } else for (const [x, y] of T) s += `<circle cx="${x + 3}" cy="${y + 4}" r="15" fill="#000" opacity=".14"/><circle cx="${x}" cy="${y}" r="15" fill="#4f8f45"/><circle cx="${x - 4}" cy="${y - 4}" r="8" fill="#67a657"/>`;
  return s;
}
const BIT = '#5a616b', LIG = '#f6f7f8';

/* ---------- Carrefour vu de dessus ---------- */
const DIR = { S: { p: [220, 212], a: 0 }, N: { p: [180, 58], a: 180 }, E: { p: [280, 115], a: 270 }, O: { p: [120, 155], a: 90 } };
const OUT = { N: [220, -50], S: [180, 320], E: [460, 155], O: [-60, 115] };
const VERS = { S: { g: 'O', t: 'N', d: 'E' }, N: { g: 'E', t: 'S', d: 'O' }, E: { g: 'S', t: 'O', d: 'N' }, O: { g: 'N', t: 'E', d: 'S' } };
const SIGNPOS = { S: [262, 200], N: [138, 70], E: [274, 70], O: [126, 200] };

function chemin(de, go, start) {
  const [x, y] = start || DIR[de].p, o = OUT[VERS[de][go]];
  if (go === 't') return `M${x} ${y} L${o[0]} ${o[1]}`;
  const vertical = de === 'S' || de === 'N', cx = vertical ? x : o[0], cy = vertical ? o[1] : y, r = go === 'd' ? 20 : 34;
  const kx = vertical ? cx : cx, corner = vertical ? [x, o[1]] : [o[0], y];
  const u = [Math.sign(corner[0] - x), Math.sign(corner[1] - y)], w = [Math.sign(o[0] - corner[0]), Math.sign(o[1] - corner[1])];
  return `M${x} ${y} L${corner[0] - u[0] * r} ${corner[1] - u[1] * r} Q${corner[0]} ${corner[1]} ${corner[0] + w[0] * r} ${corner[1] + w[1] * r} L${o[0]} ${o[1]}`;
}
function fleches(de, go, couleur, start) {
  const [x, y] = start || DIR[de].p, a = DIR[de].a;
  const d = go === 't' ? 'M0 -26 V-62' : go === 'd' ? 'M0 -26 V-42 Q0 -56 14 -56 H22' : 'M0 -26 V-72 Q0 -92 -20 -92 H-28';
  const e = go === 't' ? [0, -66, 0] : go === 'd' ? [27, -56, 90] : [-33, -92, -90];
  return `<g transform="translate(${x} ${y}) rotate(${a})" class="intent"><path d="${d}" fill="none" stroke="#fff" stroke-width="7.5" opacity=".95"/><path d="${d}" fill="none" stroke="${couleur}" stroke-width="4"/><path d="M0 -8 L8 5 H-8Z" transform="translate(${e[0]} ${e[1]}) rotate(${e[2]})" fill="${couleur}" stroke="#fff" stroke-width="1.6"/></g>`;
}
const signAt = (code, x, y, s = 36, panonceau) => `<g><title>${signName(code)}</title><path d="M${x} ${y} V${y + s * .78}" stroke="#7b848e" stroke-width="3"/><g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})">${signG(code)}</g>${panonceau ? `<g transform="translate(${x} ${y + s / 2 + 7})"><rect x="-19" y="-6" width="38" height="13" rx="2" fill="#fff" stroke="#16181d"/><text y="4" text-anchor="middle" font-size="9.5" font-weight="800" fill="#16181d">${panonceau}</text></g>` : ''}</g>`;
const feuMini = (x, y, etat) => `<g transform="translate(${x} ${y})"><path d="M0 0 V28" stroke="#7b848e" stroke-width="3"/><rect x="-8" y="-20" width="16" height="42" rx="6" fill="#16181d"/><circle cy="-12" r="5" fill="${etat === 'rouge' ? '#ff3b3b' : '#4a1f22'}"/><circle cy="1" r="5" class="${etat === 'clignotant' ? 'clig' : ''}" fill="${etat === 'jaune' || etat === 'clignotant' ? '#ffb400' : '#4a3a14'}"/><circle cy="14" r="5" fill="${etat === 'vert' ? '#2fdc78' : '#153a26'}"/></g>`;

function vehicules(list, id) {
  let s = '', intents = '';
  for (const v of list) {
    const d = DIR[v.de] || {}, p = v.p || d.p, a = v.a ?? d.a ?? 0;
    const col = v.id === 'vous' ? 'vous' : v.c;
    const clig = v.clig ?? (v.go === 'g' ? 'g' : v.go === 'd' ? 'd' : '');
    if (v.go && !v.sansFleche) intents += fleches(v.de, v.go, v.id === 'vous' ? C.vous : '#16181d', p);
    const lab = v.lab || (a % 180 === 0 ? [0, (v.k === 'bus' || v.k === 'camion' ? 50 : 34) * (a === 0 ? 1 : -1)] : [(v.k === 'bus' || v.k === 'camion' ? 50 : v.id === 'vous' ? 46 : 34) * (a === 90 ? -1 : 1), 0]);
    s += `<g class="veh" data-v="${v.id}" tabindex="-1"><g class="mob" transform="translate(${p[0]} ${p[1]}) rotate(${a})">${dessus(v.k || 'voiture', col, { clig })}</g>${v.sansEtq ? '' : etiquette(p[0] + lab[0], p[1] + lab[1], v.id, v.id === 'vous')}</g>`;
    if (v.go || v.d) s += `<path id="${id}-${v.id}" class="trajet" d="${v.d || chemin(v.de, v.go, p)}" fill="none"/>`;
  }
  return intents + s;
}

function carrefour(o) {
  const id = 'sc' + (++uid), arms = o.bras || ['N', 'S', 'E', 'O'], terre = o.terre || [];
  let s = herbe(o.ville);
  const rect = { N: [160, 0, 80, 96], S: [160, 174, 80, 96], E: [239, 95, 161, 80], O: [0, 95, 161, 80] };
  const trot = o.ville ? 11 : 4, tc = o.ville ? '#e3e5e2' : '#a9ab8e';
  for (const a of arms) { const [x, y, w, h] = rect[a]; const v = a === 'N' || a === 'S'; s += terre.includes(a) ? '' : `<rect x="${v ? x - trot : x}" y="${v ? y : y - trot}" width="${v ? w + 2 * trot : w}" height="${v ? h : h + 2 * trot}" fill="${tc}"/>`; }
  if (!arms.includes('N')) s += `<rect x="160" y="${95 - trot}" width="80" height="${trot}" fill="${tc}"/>`;
  if (!arms.includes('S')) s += `<rect x="160" y="175" width="80" height="${trot}" fill="${tc}"/>`;
  for (const a of arms) {
    let [x, y, w, h] = rect[a];
    if (terre.includes(a)) { s += a === 'E' ? `<path d="M238 108 Q300 100 400 112 V160 Q300 168 238 164Z" fill="#c8a877"/><path d="M240 124 H400 M240 146 H400" stroke="#ad8b59" stroke-width="7" opacity=".65"/>` : ''; continue; }
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${BIT}"/>`;
  }
  s += `<rect x="160" y="95" width="80" height="80" fill="${BIT}"/>`;
  const dash = 'stroke-dasharray="14 11"', L = (d, w = 3, x = '') => `<path d="${d}" stroke="${LIG}" stroke-width="${w}" fill="none" ${x}/>`;
  const sg = o.signes || {};
  if (arms.includes('N')) s += L('M200 88 V0', 3, dash);
  if (arms.includes('S')) s += L('M200 182 V270', 3, dash);
  if (arms.includes('E') && !terre.includes('E')) s += L('M248 135 H400', 3, dash);
  if (arms.includes('O')) s += L('M152 135 H0', 3, dash);
  const lig = { S: 'M202 180 H238', N: 'M162 90 H198', E: 'M244 97 V133', O: 'M156 137 V173' };
  for (const k in sg) {
    const cs = [].concat(sg[k]);
    if (cs.includes('AB4')) s += L(lig[k], 6);
    if (cs.includes('AB3a')) s += L(lig[k], 5, 'stroke-dasharray="6 5"');
  }
  if (o.feux) for (const k in o.feux) s += L(lig[k], 4, 'stroke-dasharray="6 5"');
  for (const k in sg) [].concat(sg[k]).forEach((c, i) => { const [x, y] = SIGNPOS[k]; s += signAt(c, x + (k === 'S' || k === 'E' ? 1 : -1) * i * 40, y); });
  if (o.feux) for (const k in o.feux) { const [x, y] = SIGNPOS[k]; s += feuMini(x + (sg[k] ? (k === 'S' || k === 'E' ? 32 : -32) : 0), y, o.feux[k]); }
  s += vehicules(o.v, id);
  return `<svg class="scene plan" data-sid="${id}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt || 'Intersection vue du ciel'}" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
}

/* ---------- Giratoire ---------- */
function giratoire(o) {
  const id = 'sc' + (++uid);
  let s = herbe(o.ville) + `<g fill="#e3e5e2"><rect x="156" width="88" height="270"/><rect y="91" width="400" height="88"/><circle cx="200" cy="135" r="99"/></g><g fill="${BIT}"><rect x="163" width="74" height="270"/><rect y="98" width="400" height="74"/><circle cx="200" cy="135" r="94"/></g>`;
  s += `<circle cx="200" cy="135" r="43" fill="#e3e5e2"/><circle cx="200" cy="135" r="38" fill="#7db05c"/><circle cx="200" cy="135" r="15" fill="#4f8f45"/><circle cx="196" cy="131" r="8" fill="#67a657"/>`;
  s += [[200, 18, 0], [200, 252, 180], [382, 135, 90], [18, 135, 270]].map(([x, y, a]) => `<path d="M0 26 L-9 0 V-30 H9 V0Z" transform="translate(${x} ${y}) rotate(${a + 180}) scale(.7 .8)" fill="#e3e5e2"/>`).join('');
  s += `<g stroke="${LIG}" stroke-width="5" stroke-dasharray="6 5" fill="none"><path d="M205 229 Q222 229 237 222"/><path d="M195 41 Q178 41 163 48"/><path d="M294 130 Q294 113 287 98"/><path d="M106 140 Q106 157 113 172"/></g>`;
  const P = { S: [266, 236], N: [134, 34], E: [312, 76], O: [88, 196] };
  for (const k of ['S', 'N', 'E', 'O']) if ((o.signes || ['S', 'N', 'E', 'O']).includes(k)) s += signAt('AB3a', ...P[k], 30);
  s += vehicules(o.v, id);
  return `<svg class="scene plan" data-sid="${id}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt || 'Carrefour à sens giratoire vu du ciel'}" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
}

/* ---------- Rue vue de dessus (circulation de gauche à droite en bas) ---------- */
function rue(o) {
  let s = `<rect width="400" height="270" fill="#c9cdc6"/>`;
  const maison = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h / 2}" fill="#fff" opacity=".12"/>`;
  s += maison(8, -10, 92, 44, '#b9654a') + maison(112, -10, 70, 40, '#8f98a3') + maison(196, -10, 98, 44, '#a8573f') + maison(308, -10, 84, 38, '#c2735a') + maison(20, 246, 80, 40, '#8f98a3') + maison(118, 242, 96, 40, '#c2735a') + maison(232, 246, 70, 40, '#b9654a') + maison(316, 242, 80, 40, '#a8573f');
  s += `<rect y="42" width="400" height="196" fill="#e3e5e2"/><rect y="66" width="400" height="148" fill="${BIT}"/><path d="M0 66 H400 M0 214 H400" stroke="#b4b8b5" stroke-width="3"/>`;
  if (!o.sensUnique) s += `<path d="M0 140 H400" stroke="${LIG}" stroke-width="3" stroke-dasharray="16 13"/>`;
  else s += [70, 290].map(x => `<path d="M${x} 140 h34 m0 0 l-9 -8 m9 8 l-9 8" stroke="${LIG}" stroke-width="5" fill="none"/>`).join('');
  if (o.passage) s += Array.from({ length: 10 }, (_, i) => `<rect x="${o.passage}" y="${70 + i * 14.4}" width="38" height="8" fill="${LIG}"/>`).join('');
  if (o.jaune) s += `<path d="M${o.jaune[0]} 217 H${o.jaune[1]}" stroke="#ffc400" stroke-width="5" ${o.tirets ? 'stroke-dasharray="14 10"' : ''}/>`;
  if (o.zigzag) { let z = `M${o.zigzag[0]} 208`; for (let x = o.zigzag[0], i = 0; x < o.zigzag[1]; x += 13, i++) z += ` L${x + 13} ${i % 2 ? 208 : 182}`; s += `<path d="${z}" stroke="#ffc400" stroke-width="3.5" fill="none"/>`; }
  for (const c of o.places || []) s += `<path d="M${c[0]} ${c[2] === 'h' ? 68 : 212} V${c[2] === 'h' ? 96 : 184} M${c[1]} ${c[2] === 'h' ? 68 : 212} V${c[2] === 'h' ? 96 : 184}" stroke="${LIG}" stroke-width="2.5"/>`;
  if (o.cote) { const [a, b, t] = o.cote; s += `<g stroke="#16181d" stroke-width="2"><path d="M${a} 172 H${b} M${a} 164 V180 M${b} 164 V180"/></g><rect x="${(a + b) / 2 - 20}" y="146" width="40" height="19" rx="4" fill="#fff"/><text x="${(a + b) / 2}" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="#16181d">${t}</text>`; }
  for (const g of o.signes || []) s += signAt(g[0], g[1], g[2], 38, g[3]);
  for (const v of o.v || []) s += `<g transform="translate(${v.x} ${v.y}) rotate(${v.g ? 270 : 90})">${dessus(v.k || 'voiture', v.id === 'vous' ? 'vous' : v.c, { clig: v.clig })}</g>${v.id ? etiquette(v.x, v.y + (v.lab ?? -26), v.id, v.id === 'vous') : ''}`;
  if (o.perso) s += o.perso.map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="7" ry="4.5" fill="#5b3f8f"/><circle r="3.6" fill="#4a2f1d"/></g>`).join('');
  return wrap(s, o.alt || 'Rue vue du ciel');
}

/* ---------- Vue du conducteur : projection perspective ---------- */
const HZ = 112;
function vue(o) {
  const id = 'vu' + (++uid), curve = (o.virage || 0), zmax = o.cote ? 34 : 160;
  const P = (X, Z, Y = 0) => { const s = 4 / Z; return [200 + (X + curve * Z * Z / 900) * 80 * s, HZ + (158 - Y * 80) * s]; };
  const bande = (x1, x2, z1, z2, fill, op) => { const a = [], b = []; z2 = Math.min(z2, zmax); if (z1 >= z2) return ''; const N = curve ? 16 : 1; for (let i = 0; i <= N; i++) { const z = z1 * Math.pow(z2 / z1, i / N); a.push(P(x1, z)); b.unshift(P(x2, z)); } return `<polygon points="${pts([...a, ...b])}" fill="${fill}"${op ? ` opacity="${op}"` : ''}/>`; };
  const ligne = (x, plein, vide, w = .13, c = LIG, z0 = 3.2, z1 = 130) => { let s = ''; if (!vide) return bande(x - w / 2, x + w / 2, z0, z1, c); for (let z = z0 - (o.phase || 0); z < z1; z += plein + vide) if (z + plein > 3.2) s += bande(x - w / 2, x + w / 2, Math.max(z, 3.2), z + plein, c); return s; };
  const kind = o.route || 'double', nuit = false, fog = o.meteo === 'brouillard', pluie = o.meteo === 'pluie';
  const ciel = fog ? ['#cfd5da', '#dfe3e6'] : pluie ? ['#8693a1', '#b9c2ca'] : ['#6fb3ea', '#d5ecfa'];
  const sol = fog ? '#9fae96' : pluie ? '#6f9560' : '#86b865', bit = pluie ? '#4a525d' : '#646b75';
  let s = `<defs><linearGradient id="${id}c" x2="0" y2="1"><stop stop-color="${ciel[0]}"/><stop offset="1" stop-color="${ciel[1]}"/></linearGradient><linearGradient id="${id}f" x2="0" y2="1"><stop stop-color="#e2e6e9"/><stop offset=".22" stop-color="#e2e6e9" stop-opacity=".93"/><stop offset=".62" stop-color="#e2e6e9" stop-opacity=".25"/><stop offset="1" stop-color="#e2e6e9" stop-opacity="0"/></linearGradient></defs><rect width="400" height="${HZ + 2}" fill="url(#${id}c)"/>`;
  if (!pluie && !fog) s += `<g fill="#fff" opacity=".85"><ellipse cx="86" cy="34" rx="34" ry="8"/><ellipse cx="104" cy="28" rx="20" ry="9"/><ellipse cx="322" cy="46" rx="28" ry="6"/></g>`;
  if (o.montagne) s += `<path d="M0 ${HZ} L0 70 L46 34 L92 78 L140 22 L206 84 L262 40 L322 86 L370 50 L400 74 V${HZ}Z" fill="#7d93a8"/><path d="M140 22 L122 43 L136 46 L148 40 L160 42Z M46 34 L32 45 L46 50 L58 45Z M262 40 L250 50 L264 54 L276 51Z" fill="#fff"/>`;
  else if (!fog) s += `<path d="M0 ${HZ} V96 Q60 84 130 98 T260 92 T400 98 V${HZ}Z" fill="${pluie ? '#6d8574' : '#6da36a'}"/>`;
  s += `<rect y="${HZ}" width="400" height="${H - HZ}" fill="${sol}"/>`;
  const villeB = kind === 'ville';
  // Bas-côtés urbains
  if (villeB) {
    const mur = (x, z1, z2, h, c) => { const a = P(x, z1), b = P(x, z2), cH = P(x, z2, h), d = P(x, z1, h); let w = `<polygon points="${pts([a, b, cH, d])}" fill="${c}"/>`; for (let f = 0; f < 3; f++) for (const y of [1.2, 4]) { if (y + 1.6 > h) continue; const za = z1 + (z2 - z1) * (.12 + f * .3), zb = za + (z2 - z1) * .16; w += `<polygon points="${pts([P(x, za, y), P(x, zb, y), P(x, zb, y + 1.6), P(x, za, y + 1.6)])}" fill="#dfeaf2" opacity=".85"/>`; } return w; };
    for (const [z1, z2, h, c] of [[34, 70, 7, '#c9a98c'], [20, 33, 6.4, '#d8bfa2'], [11, 19.5, 7, '#b98f77'], [4.2, 10.6, 6.2, '#d5c3ad']]) s += mur(-8.2, z1, z2, h, c) + mur(5.6, z1, z2, h, c);
    s += bande(-8.2, -5.25, 3.2, 130, '#cfd2ce') + bande(1.75, 5.6, 3.2, 130, '#cfd2ce') + bande(-5.4, -5.25, 3.2, 130, '#a7aca9') + bande(1.75, 1.9, 3.2, 130, '#a7aca9');
  }
  if (kind === 'autoroute') {
    s += bande(-14.5, -7, 3.2, 130, bit) + ligne(-10.7, 3, 10) + bande(-6.9, 5, 3.2, 130, bit) + ligne(-5.35, 0, 0, .18) + ligne(-1.75, 3, 10, .15) + ligne(1.85, 39, 13, .22, LIG, 3.2 + (o.t4 ?? -26));
    s += `<polygon points="${pts([P(-6.5, 3.2, .3), P(-6.5, 130, .3), P(-6.5, 130, .85), P(-6.5, 3.2, .85)])}" fill="#aab3bc"/>`;
    for (let z = 26; z > 3.2; z -= 3) { const a = P(-6.5, z), b = P(-6.5, z, .85); s += `<path d="M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}" stroke="#7b848e" stroke-width="${n(16 / z)}"/>`; }
  } else {
    s += (villeB ? '' : bande(-6, 2.5, 3.2, 130, fog ? '#a9a994' : '#b7b48d')) + bande(-5.25, 1.75, 3.2, 130, bit);
    if (!villeB && o.rive !== false) s += ligne(-5.1, 3, 3.5, .18) + ligne(1.6, 3, 3.5, .18);
    const m = o.ligne || (villeB ? 'T1v' : 'T1');
    if (o.sens) ; else if (m === 'T1') s += ligne(-1.75, 3, 10);
    else if (m === 'T1v') s += ligne(-1.75, 1.5, 5);
    else if (m === 'continue') s += ligne(-1.75, 0, 0, .15);
    else if (m === 'mixte') s += ligne(-1.86, 0, 0, .13) + ligne(-1.62, 3, 10);
    else if (m === 'rabat') { s += ligne(-1.75, 3, 1.33, .12, LIG, 3.2, 26) + ligne(-1.75, 0, 0, .15, LIG, 26, 130); for (const z of [5.6, 11, 18]) s += `<polygon points="${pts([[-2.55, z], [-2.25, z], [-1.45, z + 1.7], [-1.2, z + 1.35], [-.95, z + 3], [-2.1, z + 2.35], [-1.75, z + 2]].map(q => P(...q)))}" fill="${LIG}"/>`; }
  }
  if (o.cote) { const y = P(0, 34)[1]; s += `<path d="M-10 ${HZ + 26} Q120 ${y - 3} 200 ${y - 1} T410 ${HZ + 24} V${HZ - 14} Q300 ${HZ + 2} 200 ${HZ + 4} T-10 ${HZ - 10}Z" fill="#79aa5b"/><rect x="-1" y="${HZ - 60}" width="0" height="0"/>`; }
  if (pluie) s += bande(-5, 1.5, 3.4, 30, '#dfe8f0', '.13');
  if (o.zebra) { for (let x = -5.0; x < 1.6; x += 1) s += bande(x, x + .5, o.zebra, o.zebra + 3, LIG); }
  if (o.stop) s += bande(-1.6, 1.6, o.stop, o.stop + .5, LIG);
  // Objets triés du plus loin au plus proche
  const ob = [];
  const arbre = (X, Z, k = 1) => ob.push([Z, () => { const [x, y] = P(X, Z), u = 320 / Z * k; return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(u) / 100})"><rect x="-14" y="-170" width="28" height="170" fill="#7a5a3c"/><circle cx="0" cy="-300" r="135" fill="#4c8a43"/><circle cx="-60" cy="-240" r="95" fill="#437d3b"/><circle cx="50" cy="-340" r="80" fill="#5f9f50"/></g>`; }]);
  if (!villeB && !o.nu) (kind === 'autoroute' ? [[9, 20], [10, 34], [-19, 28], [10, 60], [-20, 52]] : [[-9, 13], [7.5, 24], [-10, 30], [8, 44], [-9, 52], [9, 70]]).filter(q => q[1] < zmax).forEach(q => arbre(...q));
  for (const v of o.v || []) ob.push([v.z, () => { const [x, y] = P(v.x || 0, v.z), u = 320 / v.z / 100; return `<g transform="translate(${n(x)} ${n(y)}) scale(${Math.round(u * 1000) / 1000})">${arriere(v)}</g>`; }]);
  for (const g of o.signes || []) ob.push([g.z || 7, () => { const Z = g.z || 7, [x, y] = P(g.x ?? 3.1, Z), u = 320 / Z / 100, T = (g.taille || 1.25) * 100, h = (g.h || 2.2) * 100; const w = g.ville ? 230 : T; return `<g transform="translate(${n(x)} ${n(y)}) scale(${Math.round(u * 1000) / 1000})"><rect x="-4" y="${-h}" width="8" height="${h}" fill="#8b949e"/>${g.ville ? `<g transform="translate(-115 ${-h - 40}) scale(1.44)">${ville(g.ville, g.fin)}</g>` : `<g transform="translate(${-T / 2} ${-h - T / 2}) scale(${T / 100})">${signG(g.c)}</g>`}${g.p ? `<g transform="translate(0 ${-h + T / 2 + 6})"><rect x="-55" y="0" width="110" height="34" rx="5" fill="#fff" stroke="#16181d" stroke-width="3"/><text y="26" text-anchor="middle" font-size="27" font-weight="800" fill="#16181d">${g.p}</text></g>` : ''}</g>`; }]);
  if (o.feu) ob.push([o.feu.z || 8, () => { const Z = o.feu.z || 8, [x, y] = P(2.7, Z), u = 320 / Z / 100, e = o.feu.etat; return `<g transform="translate(${n(x)} ${n(y)}) scale(${Math.round(u * 1000) / 1000})"><rect x="-6" y="-250" width="12" height="250" fill="#5b646e"/><rect x="-27" y="-345" width="54" height="138" rx="16" fill="#16181d"/><circle cy="-319" r="18" fill="${e === 'rouge' ? '#ff3030' : '#4a1f22'}"/><circle cy="-276" r="18" class="${e === 'clignotant' ? 'clig' : ''}" fill="${e === 'jaune' || e === 'clignotant' ? '#ffb000' : '#4a3a14'}"/><circle cy="-233" r="18" fill="${e === 'vert' ? '#2fe07a' : '#153a26'}"/>${o.feu.signe ? `<g transform="translate(-45 -200) scale(.9)">${signG(o.feu.signe)}</g>` : ''}</g>`; }]);
  s += ob.sort((a, b) => b[0] - a[0]).map(q => q[1]()).join('');
  if (fog) s += `<rect y="0" width="400" height="${H}" fill="url(#${id}f)"/><rect width="400" height="${HZ}" fill="#e2e6e9" opacity=".82"/>`;
  if (pluie) { let r = ''; for (let i = 0; i < 46; i++) { const x = (i * 71) % 410, y = (i * 43) % 236; r += `M${x} ${y} l-3 13 `; } s += `<path d="${r}" stroke="#eaf1f7" stroke-width="1.2" opacity=".6"/>`; }
  // Poste de conduite
  s += `<path d="M0 270 V256 Q200 236 400 256 V270Z" fill="#1d222a"/><path d="M0 256 Q200 236 400 256" stroke="#3a424e" stroke-width="2" fill="none"/>`;
  if (o.vit != null) s += `<g transform="translate(46 236)"><rect x="-38" y="-19" width="76" height="38" rx="10" fill="#11151b" stroke="#4a5462" stroke-width="1.5"/><text x="-9" y="8" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">${o.vit}</text><text x="24" y="7" text-anchor="middle" font-size="8.5" fill="#b9c3cf">km/h</text></g>`;
  if (o.retro) s += `<g transform="translate(290 6)"><rect width="100" height="34" rx="9" fill="#11151b"/><svg x="4" y="4" width="92" height="26" viewBox="0 0 92 26"><rect width="92" height="26" rx="6" fill="#b9d6ea"/><rect y="12" width="92" height="14" fill="#86b865"/><path d="M34 26 L44 12 H50 L74 26Z" fill="#646b75"/><g transform="translate(${o.retro.x ?? 47} 25) scale(${o.retro.s ?? .13})">${avant({ k: 'voiture', c: o.retro.c || 'rouge', clig: o.retro.clig })}</g></svg></g>`;
  return wrap(s, o.alt || 'Vue depuis le poste de conduite');
}

/* ---------- Usagers vus de derrière / de face, en centimètres, posés sur y = 0 ---------- */
function arriere(v) {
  const c = C[v.c] || v.c || C.rouge, k = v.k || 'voiture';
  if (v.face) return avant(v);
  const cl = (x, y) => `<circle class="clig" cx="${x}" cy="${y}" r="13" fill="#ff9d00"/>`;
  const om = w => `<ellipse cy="2" rx="${w}" ry="9" fill="#000" opacity=".28"/>`;
  if (k === 'velo') return om(34) + `<rect x="-5" y="-66" width="10" height="66" rx="5" fill="#1d222a"/><path d="M-26 -100 H26" stroke="#1d222a" stroke-width="7" stroke-linecap="round"/><path d="M-15 -86 L-13 -34 M15 -86 L13 -48" stroke="#2a3a55" stroke-width="15" stroke-linecap="round"/><path d="M-21 -88 Q-25 -140 -12 -148 H12 Q25 -140 21 -88Z" fill="${c}"/><path d="M-20 -140 L-30 -104 M20 -140 L30 -104" stroke="${c}" stroke-width="11" stroke-linecap="round"/><circle cy="-164" r="15" fill="#f5f6f8"/><circle cy="-73" r="5" fill="#ff2b2b"/>`;
  if (k === 'moto') return om(42) + `<rect x="-9" y="-62" width="18" height="62" rx="8" fill="#1d222a"/><path d="M-40 -98 H40" stroke="#1d222a" stroke-width="7"/><path d="M-24 -78 Q-28 -140 -14 -148 H14 Q28 -140 24 -78Z" fill="${c}"/><circle cy="-163" r="17" fill="#1d222a"/><rect x="-13" y="-76" width="26" height="12" rx="3" fill="#ff2b2b"/>${v.clig === 'g' ? cl(-34, -72) : ''}`;
  if (k === 'pieton') return om(26) + `<path d="M-8 -80 L-14 0 M8 -80 L15 -2" stroke="#2a3a55" stroke-width="15" stroke-linecap="round"/><path d="M-19 -80 Q-22 -138 -10 -144 H10 Q22 -138 19 -80Z" fill="${c}"/><path d="M-18 -136 L-28 -88 M18 -136 L28 -90" stroke="${c}" stroke-width="10" stroke-linecap="round"/><circle cy="-161" r="13" fill="#8a5a3c"/>`;
  if (k === 'agent') return om(28) + `<path d="M-9 -84 V0 M9 -84 V0" stroke="#16233f" stroke-width="17" stroke-linecap="round"/><path d="M-23 -80 Q-25 -144 -12 -150 H12 Q25 -144 23 -80Z" fill="#d9f01f"/><path d="M-23 -108 H23" stroke="#fff" stroke-width="9"/><path d="M-20 -140 L-62 -146" stroke="#16233f" stroke-width="12" stroke-linecap="round"/><path d="M20 -140 L40 -112 L16 -100" stroke="#16233f" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-66" cy="-147" r="8" fill="#fff"/><circle cx="14" cy="-100" r="8" fill="#fff"/><circle cy="-166" r="13" fill="#c98f6b"/><path d="M-16 -170 H16 L12 -184 H-12Z" fill="#16233f"/><path d="M-16 -170 H16" stroke="#fff" stroke-width="4"/>`;
  if (k === 'camion' || k === 'bus') { const h = k === 'bus' ? 300 : 370; return om(134) + `<rect x="-112" y="-40" width="44" height="40" rx="6" fill="#16181d"/><rect x="68" y="-40" width="44" height="40" rx="6" fill="#16181d"/><rect x="-125" y="${-h}" width="250" height="${h - 34}" rx="${k === 'bus' ? 18 : 5}" fill="${c}"/>${k === 'bus' ? `<rect x="-104" y="${-h + 48}" width="208" height="84" rx="8" fill="#24313f"/><rect x="-80" y="${-h + 10}" width="160" height="30" rx="4" fill="#16181d"/><text y="${-h + 34}" text-anchor="middle" font-size="26" font-weight="800" fill="#ffb400">BUS</text>` : `<path d="M0 ${-h + 8} V-46" stroke="#000" stroke-opacity=".25" stroke-width="5"/><rect x="-125" y="-60" width="250" height="26" fill="#2a2f38"/>`}<rect x="-118" y="-84" width="26" height="20" rx="3" fill="#ff2b2b"/><rect x="92" y="-84" width="26" height="20" rx="3" fill="#ff2b2b"/>${v.clig === 'g' ? cl(-105, -104) : v.clig === 'd' ? cl(105, -104) : ''}`; }
  if (k === 'tracteur') return om(118) + `<rect x="-112" y="-150" width="56" height="150" rx="16" fill="#1d222a"/><rect x="56" y="-150" width="56" height="150" rx="16" fill="#1d222a"/><rect x="-54" y="-130" width="108" height="86" fill="${c}"/><path d="M-60 -130 L-50 -262 H50 L60 -130Z" fill="#cfe3ef" stroke="${c}" stroke-width="10"/><path d="M-62 -264 H62" stroke="${c}" stroke-width="16" stroke-linecap="round"/><circle cx="-1" cy="-190" r="20" fill="#2a3a55"/><rect x="-104" y="-172" width="30" height="16" fill="#ff2b2b"/><rect x="74" y="-172" width="30" height="16" fill="#ff2b2b"/>`;
  return om(102) + `<rect x="-86" y="-36" width="30" height="36" rx="6" fill="#16181d"/><rect x="56" y="-36" width="30" height="36" rx="6" fill="#16181d"/><path d="M-92 -26 V-84 Q-92 -92 -84 -94 L-66 -142 Q-63 -149 -54 -149 H54 Q63 -149 66 -142 L84 -94 Q92 -92 92 -84 V-26 Q92 -20 84 -20 H-84 Q-92 -20 -92 -26Z" fill="${c}"/><path d="M-70 -96 L-56 -138 H56 L70 -96Z" fill="#24313f"/><path d="M-54 -134 H-20 L-40 -100 H-65Z" fill="#fff" opacity=".18"/><rect x="-90" y="-82" width="30" height="19" rx="4" fill="${v.frein ? '#ff1f1f' : '#b8202a'}"/><rect x="60" y="-82" width="30" height="19" rx="4" fill="${v.frein ? '#ff1f1f' : '#b8202a'}"/><rect x="-27" y="-60" width="54" height="15" rx="2" fill="#fff"/><path d="M-90 -42 H90" stroke="#000" stroke-opacity=".25" stroke-width="4"/>${v.frein ? '<rect x="-16" y="-132" width="32" height="6" fill="#ff1f1f"/>' : ''}${v.clig === 'g' ? cl(-80, -56) : v.clig === 'd' ? cl(80, -56) : v.clig === '2' ? cl(-80, -56) + cl(80, -56) : ''}`;
}
function avant(v) {
  const c = v.k === 'pompier' ? '#d8232c' : C[v.c] || v.c || C.rouge, L = v.k === 'camion';
  const cl = (x, y) => `<circle class="clig" cx="${x}" cy="${y}" r="13" fill="#ff9d00"/>`;
  if (L) return `<ellipse cy="2" rx="134" ry="9" fill="#000" opacity=".28"/><rect x="-112" y="-40" width="40" height="40" rx="6" fill="#16181d"/><rect x="72" y="-40" width="40" height="40" rx="6" fill="#16181d"/><rect x="-125" y="-370" width="250" height="150" fill="#f0f2f4"/><rect x="-122" y="-300" width="244" height="272" rx="14" fill="${c}"/><rect x="-104" y="-276" width="208" height="96" rx="8" fill="#24313f"/><rect x="-70" y="-150" width="140" height="60" rx="5" fill="#16181d"/><circle cx="-94" cy="-70" r="16" fill="#fff6cf"/><circle cx="94" cy="-70" r="16" fill="#fff6cf"/>`;
  return `<ellipse cy="2" rx="102" ry="9" fill="#000" opacity=".28"/><rect x="-86" y="-36" width="30" height="36" rx="6" fill="#16181d"/><rect x="56" y="-36" width="30" height="36" rx="6" fill="#16181d"/><path d="M-92 -26 V-72 Q-92 -84 -80 -88 L-64 -142 Q-61 -149 -52 -149 H52 Q61 -149 64 -142 L80 -88 Q92 -84 92 -72 V-26 Q92 -20 84 -20 H-84 Q-92 -20 -92 -26Z" fill="${c}"/><path d="M-70 -90 L-55 -138 H55 L70 -90Z" fill="#24313f"/><circle cx="-70" cy="-64" r="14" fill="#fff6cf"/><circle cx="70" cy="-64" r="14" fill="#fff6cf"/><rect x="-42" y="-68" width="84" height="16" rx="4" fill="#16181d"/><rect x="-27" y="-46" width="54" height="14" rx="2" fill="#fff"/>${v.k === 'pompier' ? '<circle class="gyro" cx="-26" cy="-158" r="16" fill="#2b8cff"/><circle class="gyro g2" cx="26" cy="-158" r="16" fill="#2b8cff"/>' : ''}${v.clig === 'g' ? cl(80, -44) : v.clig === 'd' ? cl(-80, -44) : ''}`;
}

/* ---------- Panneau en gros plan ---------- */
function panneau(o) {
  const cs = [].concat(o.c), k = cs.length, t = k === 1 ? 128 : 112, id = 'pn' + (++uid);
  let s = `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#6fb3ea"/><stop offset="1" stop-color="#d5ecfa"/></linearGradient></defs><rect width="400" height="270" fill="url(#${id})"/>`;
  if (o.ville) s += `<rect x="-6" y="70" width="90" height="180" fill="#d8bfa2"/><path d="M-12 74 L36 38 L92 74Z" fill="#a8573f"/><rect x="14" y="100" width="22" height="32" fill="#dfeaf2"/><rect x="50" y="100" width="22" height="32" fill="#dfeaf2"/><rect x="14" y="156" width="22" height="32" fill="#dfeaf2"/><rect x="50" y="156" width="22" height="32" fill="#dfeaf2"/><rect x="326" y="86" width="90" height="160" fill="#c9a98c"/><path d="M318 90 L366 54 L416 90Z" fill="#8f98a3"/><rect x="344" y="112" width="22" height="32" fill="#dfeaf2"/><rect x="378" y="112" width="22" height="32" fill="#dfeaf2"/>`;
  else s += `<path d="M0 270 V196 Q80 168 180 192 T400 180 V270Z" fill="#6da36a"/><g><rect x="50" y="160" width="9" height="50" fill="#7a5a3c"/><circle cx="54" cy="140" r="34" fill="#4c8a43"/><circle cx="42" cy="130" r="18" fill="#5f9f50"/><rect x="352" y="166" width="8" height="44" fill="#7a5a3c"/><circle cx="356" cy="148" r="28" fill="#437d3b"/></g>`;
  s += `<path d="M0 270 V232 Q200 214 400 230 V270Z" fill="${o.ville ? '#b9bdb9' : '#86b865'}"/>`;
  cs.forEach((c, i) => {
    const x = k === 1 ? 200 : 122 + i * 156, y = 100;
    s += `<rect x="${x - 4}" y="${y}" width="8" height="${152}" fill="#87909a"/><g transform="translate(${x - t / 2} ${y - t / 2}) scale(${t / 100})">${signG(c)}</g>`;
    const p = [].concat(o.p || [])[i]; if (p) s += `<g transform="translate(${x} ${y + t / 2 + 6})"><rect x="-46" width="92" height="30" rx="5" fill="#fff" stroke="#16181d" stroke-width="2"/><text y="21.5" text-anchor="middle" font-size="19" font-weight="800" fill="#16181d">${p}</text></g>`;
    if (k > 1) s += `<g transform="translate(${x} 252)"><circle r="12" fill="#16181d"/><text y="5" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${i + 1}</text></g>`;
  });
  return wrap(s, o.alt || cs.map(signName).join(', '));
}

/* ---------- Schéma de la distance d'arrêt ---------- */
function arret(o) {
  const x0 = 62, u = (330 - x0) / o.max, r = x0 + o.r * u, f = r + o.f * u, flou = o.masque;
  const cote = (a, b, y, c, t) => `<rect x="${a}" y="${y}" width="${b - a}" height="24" fill="${c}"/><text x="${(a + b) / 2}" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${t}</text>`;
  return wrap(`<rect width="400" height="270" fill="#d5ecfa"/><path d="M0 130 V96 Q90 74 200 96 T400 88 V130Z" fill="#6da36a"/><rect y="124" width="400" height="58" fill="${BIT}"/><path d="M0 153 H400" stroke="${LIG}" stroke-width="3" stroke-dasharray="18 14"/><rect y="182" width="400" height="88" fill="#fff"/>
  <g transform="translate(${x0 - 22} 166) rotate(90)">${dessus('voiture', 'vous')}</g>${etiquette(x0 - 22, 140, '', true)}
  <g transform="translate(${Math.min(f + 34, 370)} 166)"><circle r="9" fill="#5b3f8f"/><circle r="4.6" fill="#4a2f1d"/></g><path d="M${x0} 124 V240 M${f} 124 V240" stroke="#16181d" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M${r} 176 V222" stroke="#16181d" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="${x0}" y="64" font-size="14" font-weight="700" fill="#16181d">${o.titre || ''}</text>
  ${cote(x0, r, 190, '#c2700a', flou ? '1' : o.lr || '')}${cote(r, f, 190, '#d5202b', flou ? '2' : o.lf || '')}
  <path d="M${x0} 234 H${f} M${x0} 228 V240 M${f} 228 V240" stroke="#16181d" stroke-width="2"/><rect x="${(x0 + f) / 2 - 76}" y="224" width="152" height="20" fill="#fff"/><text x="${(x0 + f) / 2}" y="239" text-anchor="middle" font-size="14" font-weight="800" fill="#16181d">Distance d’arrêt</text>`, o.alt || 'Schéma de la distance d’arrêt');
}

/* ---------- Deux traits sur autoroute, à l'échelle (3 px par mètre) ---------- */
function traits() {
  const car = (x, y, c) => `<g transform="translate(${x} ${y}) rotate(90) scale(.62)">${dessus('voiture', c)}</g>`;
  const cote = (a, b, t) => `<path d="M${a} 218 H${b} M${a} 211 V225 M${b} 211 V225" stroke="#fff" stroke-width="2"/><circle cx="${(a + b) / 2}" cy="218" r="12" fill="#ffc61a"/><text x="${(a + b) / 2}" y="223" text-anchor="middle" font-size="14" font-weight="800" fill="#16181d">${t}</text>`;
  return wrap(`<rect width="400" height="270" fill="#8dbb6a"/><rect y="44" width="400" height="196" fill="${BIT}"/><rect y="34" width="400" height="7" fill="#aab3bc"/><path d="M0 54 H400" stroke="${LIG}" stroke-width="3"/><path d="M0 118 H400" stroke="${LIG}" stroke-width="3" stroke-dasharray="9 30"/><path d="M-91 184 H400" stroke="${LIG}" stroke-width="5" stroke-dasharray="117 39"/>${car(40, 151, 'vous')}${car(358, 151, 'rouge')}${etiquette(40, 130, '', true)}${cote(65, 182, 1)}${cote(221, 338, 2)}`, 'Autoroute vue du ciel : deux traits de la bande d’arrêt d’urgence séparent les deux voitures');
}

const TYPES = { traits, carrefour, giratoire, rue, vue, panneau, arret };
export function scene(o) { const f = TYPES[o.t]; if (!f) throw new Error('Scène inconnue : ' + o.t); return f(o); }

/** Anime les véhicules d'un plan dans l'ordre donné. Renvoie une fonction d'arrêt. */
export function animer(svg, ordre, fini) {
  const sid = svg.dataset.sid, reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stop = false, i = 0;
  svg.classList.add('anime');
  const suite = () => {
    if (stop || i >= ordre.length) { fini?.(); return; }
    const v = ordre[i++], g = svg.querySelector(`.veh[data-v="${v}"]`), p = svg.querySelector(`#${sid}-${v}`);
    if (!g || !p) return suite();
    if (reduit) { g.style.opacity = .25; setTimeout(suite, 500); return; }
    const m = g.querySelector('.mob'), L = p.getTotalLength(), T = Math.max(1100, L * 5.2), t0 = performance.now(); let lance = false;
    const pas = t => {
      if (stop) return;
      const q = Math.min(1, (t - t0) / T), d = L * (q < .3 ? q * q / .6 : (q - .15) / .85), a = p.getPointAtLength(d), b = p.getPointAtLength(Math.min(L, d + 2)), c = p.getPointAtLength(Math.max(0, d - 2));
      m.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI + 90})`);
      const e = g.querySelector('.etq'); if (e) e.style.opacity = 0;
      if (q > .62 && !lance) { lance = true; suite(); }
      if (q < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };
  suite();
  return () => { stop = true; };
}
