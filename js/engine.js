// Mémoire de l'application : progression, répétition espacée, composition des séances.
import { QUESTIONS, DIAGNOSTIC } from './questions.js';
import { LECONS } from './lecons.js';

const CLE = 'laroute.v1';
const DELAIS = [1, 1, 3, 7, 16, 30]; // jours avant la prochaine révision, selon le niveau
export const Q = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const neuf = () => ({ v: 1, q: {}, lecons: {}, jours: {}, exam: null, series: [], diag: null, seance: null, faites: {}, sauve: null, signal: [] });

export const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const enDate = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j, 12); };
export const plus = (s, n) => { const d = enDate(s); d.setDate(d.getDate() + n); return jour(d); };
export const ecart = (a, b) => Math.round((enDate(b) - enDate(a)) / 864e5);
export const dateFr = s => enDate(s).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

export let etat = neuf();
export let stockageOk = true;
export function charger() {
  try { const t = localStorage.getItem(CLE); if (t) { const e = valider(JSON.parse(t)); if (e) etat = e; } } catch { stockageOk = false; }
  try { navigator.storage?.persist?.().catch(() => {}); } catch {}
}
export function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); stockageOk = true; } catch { stockageOk = false; } }

const estDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);
const obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
/** Ne garde que des données bien formées : une sauvegarde abîmée ne peut pas casser l'application. */
function valider(o) {
  if (!o || typeof o !== 'object' || o.v !== 1) return null;
  const e = neuf();
  for (const [id, r] of Object.entries(obj(o.q))) if (Q[id] && r && estDate(r.due) && estDate(r.vu)) e.q[id] = { n: +r.n || 1, ok: +r.ok || 0, last: r.last ? 1 : 0, box: Math.min(5, Math.max(0, r.box | 0)), due: r.due, vu: r.vu, rep: Array.isArray(r.rep) ? r.rep.map(String).slice(0, 6) : [] };
  for (const l of LECONS) if (estDate(obj(o.lecons)[l.id])) e.lecons[l.id] = o.lecons[l.id];
  for (const [d, r] of Object.entries(obj(o.jours))) if (estDate(d)) e.jours[d] = { n: +obj(r).n || 0, ok: +obj(r).ok || 0 };
  for (const [d, n] of Object.entries(obj(o.faites))) if (estDate(d) && +n) e.faites[d] = +n;
  if (Array.isArray(o.series)) e.series = o.series.filter(s => s && estDate(s.d)).map(s => ({ d: s.d, ok: +s.ok || 0, n: +s.n || 20 }));
  if (estDate(o.exam)) e.exam = o.exam;
  if (estDate(o.sauve)) e.sauve = o.sauve;
  if (Array.isArray(o.diag)) e.diag = o.diag.filter(id => Q[id]);
  if (Array.isArray(o.signal)) e.signal = o.signal.filter(s => s && Q[s.id]).map(s => ({ id: s.id, txt: String(s.txt || '').slice(0, 500), d: estDate(s.d) ? s.d : jour() }));
  const s = o.seance;
  if (s && estDate(s.d) && Array.isArray(s.pas) && s.pas.every(p => p && (p.l ? LECONS.some(l => l.id === p.l) : Q[p.q]))) e.seance = { d: s.d, pas: s.pas, i: Math.max(0, s.i | 0), bons: +s.bons || 0, faits: +s.faits || 0 };
  return e;
}
export function exporter() { etat.sauve = jour(); sauver(); return 'LAROUTE1.' + btoa(unescape(encodeURIComponent(JSON.stringify(etat)))); }
export function lireSauvegarde(t) {
  try { const m = String(t).replace(/\s+/g, '').match(/LAROUTE1\.([A-Za-z0-9+/=]+)/); return m ? valider(JSON.parse(decodeURIComponent(escape(atob(m[1]))))) : null; } catch { return null; }
}
export function restaurer(e) { etat = e; sauver(); }
export function effacer() { etat = neuf(); sauver(); }

/* ---------- Répétition espacée ---------- */
function delai(box) {
  let d = DELAIS[box];
  if (etat.exam) { const reste = ecart(jour(), etat.exam); if (reste > 0) d = Math.min(d, Math.max(1, Math.floor(reste / 3))); }
  return d;
}
export function noter(id, juste, rep = []) {
  const a = jour(), p = etat.q[id];
  const r = p || { n: 0, ok: 0, last: 0, box: 0, due: a, vu: a, rep: [] };
  r.n++; if (juste) r.ok++;
  if (!juste) { r.box = 0; r.rep = rep; }
  else if (!p) r.box = 2;
  else if (p.vu !== a) r.box = Math.min(5, p.box + 1);
  // Réussie le même jour (par exemple juste après une erreur) : le niveau ne bouge pas, on la reverra comme prévu.
  r.last = juste ? 1 : 0; r.vu = a; r.due = plus(a, delai(r.box));
  etat.q[id] = r;
  const j = etat.jours[a] ||= { n: 0, ok: 0 }; j.n++; if (juste) j.ok++;
  sauver();
}
/** Une date d'examen rapproche les révisions déjà programmées ; sans date, on revient au rythme normal. */
export function fixerExamen(d) { etat.exam = d; for (const r of Object.values(etat.q)) r.due = plus(r.vu, delai(r.box)); sauver(); }

export const dues = () => QUESTIONS.filter(q => etat.q[q.id] && etat.q[q.id].due <= jour()).sort((a, b) => etat.q[a.id].box - etat.q[b.id].box || (etat.q[a.id].due < etat.q[b.id].due ? -1 : 1)).map(q => q.id);
export const erreurs = () => QUESTIONS.filter(q => etat.q[q.id]?.box === 0).map(q => q.id);
export const deLecon = l => QUESTIONS.filter(q => q.l === l);
export const melange = t => { t = [...t]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[t[i], t[j]] = [t[j], t[i]]; } return t; };

export function prochaineLecon() {
  const reste = LECONS.filter(l => !etat.lecons[l.id]);
  if (!etat.diag?.length) return reste[0];
  const ratees = new Set(etat.diag.map(id => Q[id].l));
  return reste.find(l => ratees.has(l.id)) || reste[0];
}

/* ---------- Séance du jour ---------- */
export function composer(lecon = prochaineLecon()) {
  const rev = dues().slice(0, 15), pris = new Set(rev), pas = rev.map(q => ({ q, w: 'rev' }));
  if (lecon) { pas.push({ l: lecon.id }); for (const q of deLecon(lecon.id)) if (!pris.has(q.id)) { pas.push({ q: q.id, w: 'lecon' }); pris.add(q.id); } }
  const vues = Object.keys(etat.q).filter(id => !pris.has(id) && etat.q[id].vu !== jour());
  const faibles = vues.sort((a, b) => etat.q[a].ok / etat.q[a].n - etat.q[b].ok / etat.q[b].n || etat.q[a].box - etat.q[b].box);
  for (const id of faibles.slice(0, lecon ? 4 : Math.max(4, 15 - rev.length))) pas.push({ q: id, w: 'mix' });
  return pas;
}
export const minutes = pas => Math.max(1, Math.round(pas.reduce((s, p) => s + (p.l ? 4 : .75), 0)));
export function lancerSeance(pas) { etat.seance = { d: jour(), pas, i: 0, bons: 0, faits: 0 }; sauver(); }
export function seanceEnCours() { const s = etat.seance; return s && s.d === jour() && s.i < s.pas.length ? s : null; }
export const tirerSerie = () => melange(QUESTIONS).slice(0, 20).map(q => q.id);

/* ---------- Indicateurs ---------- */
export function joursDaffilee() { let d = jour(), n = 0; if (!etat.faites[d]) d = plus(d, -1); while (etat.faites[d]) { n++; d = plus(d, -1); } return n; }
export function bilanLecon(l) {
  const qs = deLecon(l), vues = qs.filter(q => etat.q[q.id]);
  return { vues: vues.length, bonnes: vues.filter(q => etat.q[q.id].last && etat.q[q.id].box > 0).length, total: qs.length };
}
export function conditions() {
  const nl = LECONS.filter(l => etat.lecons[l.id]).length, vues = QUESTIONS.filter(q => etat.q[q.id]).length;
  const bonnes = QUESTIONS.filter(q => etat.q[q.id]?.last && etat.q[q.id].box > 0).length, ret = dues().length, d2 = etat.series.slice(-2);
  return [
    { t: 'Toutes les leçons lues', v: `${nl} sur ${LECONS.length}`, ok: nl === LECONS.length },
    { t: 'Toutes les questions vues', v: `${vues} sur ${QUESTIONS.length}`, ok: vues === QUESTIONS.length },
    { t: 'Au moins 90 % de questions acquises', v: `${Math.floor(100 * bonnes / QUESTIONS.length)} %`, ok: bonnes >= .9 * QUESTIONS.length },
    { t: 'Aucune révision en attente', v: !vues ? 'Pas commencé' : ret ? `${ret} à faire` : 'À jour', ok: vues > 0 && !ret },
    { t: 'Deux séries chronométrées de suite à 19 sur 20 ou plus', v: d2.length ? d2.map(s => `${s.ok}/${s.n}`).join(' puis ') : 'Aucune', ok: d2.length === 2 && d2.every(s => s.ok >= 19) },
  ];
}
export { QUESTIONS, DIAGNOSTIC, LECONS };
