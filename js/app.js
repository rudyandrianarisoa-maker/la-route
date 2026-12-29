// Interface de La Route. Aucune donnée ne quitte le téléphone.
import * as E from './engine.js';
import { scene, animer } from './scenes.js';
import { signSvg, signName } from './signs.js';
import { SOURCES, VERIF } from './sources.js';
import { THEMES, MEMO, CHIFFRES } from './lecons.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const vue = $('#vue'), nav = $('#onglets'), dlg = $('#fenetre');
const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const gras = s => h(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
/** Espaces insécables : ponctuation double, guillemets et unités ne passent jamais seuls à la ligne. */
const typo = html => html.replace(/>[^<]+/g, m => m.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=(m|km\/h|mètres?|min|s|jours?|points?|€|%|secondes?|\d{3})\b|€|%)/g, '$1\u00a0'));
const pl = (n, un, des) => `${n} ${n > 1 ? des || un + 's' : un}`;
let nettoyer = null; // arrête animation ou chronomètre de l'écran quitté

const I = {
  route: '<path d="M9 21 11 3M15 21 13 3M4 21 8 3M20 21 16 3" />', erreurs: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>', progres: '<path d="M5 20v-7M12 20V5M19 20v-10"/>', panneaux: '<path d="M12 3 21 18H3Z"/><path d="M12 18v3"/>',
  reglages: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', x: '<path d="M5 5 19 19M19 5 5 19"/>', ok: '<path d="M4 12.5 9.5 18 20 6.5"/>', retour: '<path d="M14.5 5 7.5 12l7 7"/>', suite: '<path d="M9.5 5l7 7-7 7"/>', chrono: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>', drapeau: '<path d="M5 21V4h12l-2.5 4.5L17 13H5"/>',
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('la'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('la'), 3200); };

/* ---------- Navigation ---------- */
const ONGLETS = [['', 'Route', 'route'], ['erreurs', 'Erreurs', 'erreurs'], ['progres', 'Progrès', 'progres'], ['panneaux', 'Panneaux', 'panneaux']];
const aller = p => { if (location.hash.slice(2) === p) afficher(); else location.hash = '#/' + p; };
function poser(html, { plein = false, haut = true } = {}) {
  nettoyer?.(); nettoyer = null;
  vue.innerHTML = typo(html); document.body.classList.toggle('plein', plein);
  if (haut) window.scrollTo(0, 0);
  const t = $('h1', vue); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
}
function onglets(actif) {
  const nb = E.erreurs().length;
  nav.innerHTML = ONGLETS.map(([p, t, i]) => `<a href="#/${p}" ${p === actif ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span>${p === 'erreurs' && nb ? `<b class="pastille" aria-label="${pl(nb, 'erreur')} à revoir">${nb}</b>` : ''}</a>`).join('');
}
function afficher() {
  if (dlg.open) dlg.close();
  const [p, a] = location.hash.slice(2).split('/');
  onglets(p);
  const f = { '': accueil, erreurs: ecranErreurs, progres, panneaux, reglages, bienvenue, diagnostic, seance, lecon: () => lecon(+a), serie, revision, question: () => seule(a), bilan }[p] || accueil;
  f();
}
addEventListener('hashchange', afficher);
const barre = (titre, retour = '') => `<header class="barre"><a class="rond" href="#/${retour}" aria-label="Retour">${ic('retour')}</a><h1>${titre}</h1></header>`;
const cta = (t, s, attr) => `<button class="direction" ${attr}><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></button>`;

/* ---------- Accueil : la route ---------- */
const X = [.3, .66, .72, .36, .26, .6, .74, .38, .27, .36], PAS = 118, LARG = 390;
const HAUT = 96 + PAS * 10;
const pt = i => [X[i] * LARG, 84 + i * PAS];
function paysage() {
  let d = `M${LARG * .5} -20 C${LARG * .5} 20 ${pt(0)[0]} 20 ${pt(0)[0]} ${pt(0)[1]}`;
  for (let i = 1; i < 10; i++) { const [a, b] = pt(i - 1), [c, e] = pt(i); d += ` C${a} ${b + PAS * .5} ${c} ${e - PAS * .5} ${c} ${e}`; }
  d += ` C${pt(9)[0]} ${pt(9)[1] + 60} ${LARG * .5} ${HAUT - 10} ${LARG * .5} ${HAUT + 30}`;
  const arbre = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="3" cy="3" rx="13" ry="5" fill="#000" opacity=".12"/><rect x="-2.5" y="-10" width="5" height="12" fill="var(--tronc)"/><path d="M0 -44 L14 -8 H-14Z" fill="var(--arbre)"/><path d="M0 -44 L14 -8 H0Z" fill="#000" opacity=".1"/></g>`;
  const rond = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="3" cy="3" rx="14" ry="5" fill="#000" opacity=".12"/><rect x="-2.5" y="-12" width="5" height="14" fill="var(--tronc)"/><circle cy="-23" r="15" fill="var(--arbre2)"/></g>`;
  const maison = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-17" y="-20" width="34" height="22" fill="var(--mur)"/><path d="M-22 -19 L0 -38 L22 -19Z" fill="${c}"/><rect x="-11" y="-13" width="8" height="8" fill="var(--fenetre)"/><rect x="3" y="-13" width="8" height="15" fill="#7a5a3c"/></g>`;
  const eau = 84 + PAS * 5.5;
  return `<svg class="paysage" viewBox="0 0 ${LARG} ${HAUT}" preserveAspectRatio="none" aria-hidden="true"><rect width="${LARG}" height="${HAUT}" fill="var(--pre)"/>
  <path d="M0 170 Q90 130 190 190 T390 160 V400 Q300 440 180 390 T0 420Z" fill="var(--pre2)"/><path d="M0 860 Q120 810 230 870 T390 840 V1080 Q240 1130 120 1070 T0 1100Z" fill="var(--pre2)"/>
  <path d="M-10 ${eau - 16} Q90 ${eau - 40} 190 ${eau - 8} T400 ${eau - 24} V${eau + 22} Q300 ${eau + 44} 190 ${eau + 34} T-10 ${eau + 26}Z" fill="var(--eau)"/><path d="M20 ${eau + 4} q14 -6 28 0 M330 ${eau + 4} q14 -6 28 0 M300 ${eau - 6} q10 -5 20 0" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>
  <path d="${d}" fill="none" stroke="var(--bord)" stroke-width="50"/><path id="laroute" d="${d}" fill="none" stroke="var(--bitume)" stroke-width="42"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="15 13" opacity=".9"/>
  <g>${arbre(30, 60)}${arbre(56, 74, .8)}${rond(352, 52)}${rond(370, 210, .9)}${maison(44, 250, '#c2553f')}${maison(84, 268, '#b8643f')}${rond(24, 330)}${arbre(350, 402)}${arbre(372, 416, .8)}${rond(30, 610)}${arbre(20, 520, .9)}${rond(356, 560)}${maison(40, 850, '#c2553f')}${arbre(76, 868, .7)}${rond(360, 905, .9)}${arbre(350, 1040)}${arbre(370, 1056, .8)}${rond(60, 1200)}${arbre(340, 1210, .9)}</g></svg>`;
}
function accueil() {
  if (!E.etat.diag && !Object.keys(E.etat.lecons).length) return bienvenue();
  const pro = E.prochaineLecon(), enC = E.seanceEnCours(), a = E.jour(), faite = !!E.etat.faites[a], n = E.joursDaffilee();
  const pas = enC ? null : E.composer(), rev = pas ? pas.filter(p => p.w === 'rev').length : 0, q = pas ? pas.filter(p => p.q).length - rev : 0;
  const detail = enC ? `Étape ${enC.i + 1} sur ${enC.pas.length}` : [rev && pl(rev, 'révision'), pas.some(p => p.l) && '1 leçon', q && pl(q, 'question')].filter(Boolean).join(', ') + `, environ ${E.minutes(pas)} min`;
  const reste = E.etat.exam ? E.ecart(a, E.etat.exam) : null;
  const actives = Object.keys(E.etat.faites).length, vieille = E.etat.sauve ? E.ecart(E.etat.sauve, a) : actives >= 3 ? 99 : 0;
  const bornes = E.LECONS.map((l, i) => {
    const lue = E.etat.lecons[l.id], b = E.bilanLecon(l.id), top = lue && b.bonnes === b.total, ici = pro?.id === l.id, [x, y] = pt(i), g = X[i] > .5;
    const st = top ? 'Tout est acquis' : lue ? `${b.bonnes} sur ${b.total} acquises` : ici ? 'Prochaine leçon' : l.s;
    return `<a class="borne ${lue ? 'lue' : ''} ${top ? 'top' : ''} ${ici ? 'ici' : ''} ${g ? 'g' : ''}" href="#/lecon/${l.id}" style="left:${x / LARG * 100}%;top:${y / HAUT * 100}%"><span class="pierre"><i>${top ? ic('ok') : ''}</i><b>${l.id}</b></span><span class="texte"><b>${l.t}</b><small>${st}</small></span></a>`;
  }).join('');
  poser(`<header class="tete"><div><h1>La Route</h1><p>${reste > 0 ? `Examen dans ${pl(reste, 'jour')}` : reste === 0 ? 'C’est aujourd’hui !' : 'Thème 1 : Circulation routière'}</p></div>
    <span class="jours" title="Jours d’affilée"><b>${n}</b><span>${n > 1 ? 'jours' : 'jour'}<br>d’affilée</span></span><a class="rond" href="#/reglages" aria-label="Réglages">${ic('reglages')}</a></header>
    ${!E.stockageOk ? '<p class="alerte">Ce navigateur n’enregistre pas ta progression. Quitte la navigation privée ou ouvre l’application depuis son icône.</p>' : ''}
    ${vieille > 7 ? `<a class="alerte lien" href="#/reglages">Pense à copier ta sauvegarde : ${E.etat.sauve ? `la dernière date du ${E.dateFr(E.etat.sauve)}` : 'tu n’en as pas encore'}.</a>` : ''}
    <section class="carte-route" aria-label="Les dix leçons">${paysage()}${bornes}</section>
    <section class="bloc"><h2>Les prochains thèmes</h2><p class="doux">Ils arriveront après tes premiers retours sur celui-ci.</p><ol class="themes" start="2">${THEMES.slice(1).map((t, i) => `<li><b>${i + 2}</b>${t}</li>`).join('')}</ol></section>
    <div class="socle">${cta(enC ? 'Reprendre ma séance' : faite ? 'Faire une séance de plus' : 'Ma séance du jour', detail, 'data-a="go"')}</div>`);
  $('[data-a=go]').onclick = () => { if (!enC) E.lancerSeance(pas); aller('seance'); };
  const cible = $('.borne.ici'); if (cible && pro.id > 3) window.scrollTo(0, cible.getBoundingClientRect().top + scrollY - innerHeight * .4);
}
function bienvenue() {
  const debout = matchMedia('(display-mode: standalone)').matches || navigator.standalone, ios = /iPhone|iPad/.test(navigator.userAgent);
  poser(`<section class="bienvenue"><div class="cadre">${scene({ t: 'vue', signes: [{ c: 'AB6' }], v: [{ x: -3.5, z: 30, face: 1, c: 'jaune' }] })}</div>
    <h1>Prends la route du code</h1><p>Dix questions pour commencer, sans chrono. Elles servent à choisir par quelle leçon débuter. Tu ne sais pas ? C’est normal, il y a un bouton pour ça.</p>
    ${ios && !debout ? '<p class="note"><b>D’abord, installe l’application.</b> Dans Safari, touche Partager, puis « Sur l’écran d’accueil ». Ouvre-la ensuite depuis son icône : ta progression y sera gardée et elle marchera sans réseau.</p>' : ''}
    ${cta('Commencer', '10 questions, environ 5 min', 'data-a="go"')}<button class="texte-b" data-a="non">Passer et ouvrir la première leçon</button></section>`, { plein: true });
  $('[data-a=go]').onclick = () => aller('diagnostic');
  $('[data-a=non]').onclick = () => { E.etat.diag = []; E.sauver(); aller(''); };
}

/* ---------- Leçon ---------- */
const table = t => `<table class="tab"><tbody>${t.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
function visuel(e) {
  if (e.sc) return `<div class="cadre">${scene(e.sc)}</div>`;
  if (e.p) return `<div class="cadre signes n${e.p.length}">${e.p.map(c => `<figure>${signSvg(c, 120)}<figcaption>${signName(c)}</figcaption></figure>`).join('')}</div>`;
  return `<div class="cadre tableau">${table(e.tab)}</div>`;
}
const srcs = ids => ids.map(s => `<li><a href="${SOURCES[s][1]}" target="_blank" rel="noopener">${SOURCES[s][0]}</a>${SOURCES[s][2] === 'extrait' ? ' <small>(texte vu en extrait)</small>' : ''}</li>`).join('');
function ouvrirLecon(l, fin, quitter) {
  let i = 0;
  const pas = () => {
    const e = l.e[i], der = i === l.e.length - 1, src = [...new Set(E.deLecon(l.id).flatMap(q => q.src))];
    poser(`${tetePas(i, l.e.length, `Leçon ${l.id}`)}<article class="lecon">${visuel(e)}<h1>${e.t}</h1><p>${gras(e.x)}</p>${der ? `<details class="sources"><summary>Sources de cette leçon</summary><ul>${srcs(src)}</ul><p>Vérifiées le ${VERIF}.</p></details>` : ''}</article>
      <div class="socle deux">${i ? `<button class="second" data-a="av">Précédent</button>` : ''}${cta(der ? fin.t : 'Suivant', '', 'data-a="ap"')}</div>`, { plein: true });
    $('[data-a=ap]').onclick = () => { if (der) { E.etat.lecons[l.id] ||= E.jour(); E.sauver(); fin.f(); } else { i++; pas(); } };
    const av = $('[data-a=av]'); if (av) av.onclick = () => { i--; pas(); };
    $('[data-a=quit]').onclick = quitter;
  };
  pas();
}
const tetePas = (i, n, t, extra = '') => `<header class="pas"><button class="rond" data-a="quit" aria-label="Quitter">${ic('x')}</button><div class="piste" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${i / n * 100}%"></i></div><span>${extra || t}</span></header>`;
function lecon(id) {
  const l = E.LECONS.find(x => x.id === id); if (!l) return aller('');
  ouvrirLecon(l, { t: 'Passer aux questions', f: () => { file = { ids: E.melange(E.deLecon(id).map(q => q.id)), titre: l.t }; aller('revision'); } }, () => aller(''));
}

/* ---------- Question ---------- */
const NOM = v => v === 'vous' ? 'Ma voiture' : `Véhicule ${v}`;
/** mode : 'entrainement' (correction immédiate), 'diag' (sans correction), 'chrono' (temps limité). */
function poserQuestion(q, { tete, mode = 'entrainement', suite, quitter, secondes }) {
  const ordre = !!q.ordre, opts = ordre ? [] : q.fixe ? q.a.map((_, i) => i) : E.melange(q.a.map((_, i) => i));
  const nb = ordre ? 0 : q.a.filter(a => a[1]).length; let choix = [], fini = false;
  const vs = ordre ? [...q.ordre].sort() : [];
  poser(`${tete}<article class="question"><div class="cadre">${scene(q.sc)}</div><h1>${h(q.q)}</h1>
    <p class="consigne">${ordre ? 'Du premier au dernier' : nb > 1 ? 'Plusieurs réponses attendues' : 'Une seule réponse attendue'}</p>
    <div class="reponses ${ordre ? 'ordre' : ''}">${ordre ? vs.map(v => `<button data-v="${v}" aria-pressed="false"><i></i><span>${NOM(v)}</span></button>`).join('') : opts.map((o, k) => `<button data-o="${o}" aria-pressed="false"><i>${'ABCD'[k]}</i><span>${h(q.a[o][0])}</span></button>`).join('')}</div>
    <div id="correction"></div></article><div class="socle">${mode === 'diag' ? '<button class="second" data-a="nsp">Je ne sais pas</button>' : ''}${cta('Valider', '', 'data-a="ok" disabled')}</div>`, { plein: true });
  const ok = $('[data-a=ok]');
  const maj = () => {
    $$('.reponses button').forEach(b => { const k = b.dataset.o ?? b.dataset.v, i = choix.indexOf(k); b.setAttribute('aria-pressed', i >= 0); if (ordre) $('i', b).textContent = i >= 0 ? i + 1 : ''; });
    if (ordre) $$('.scene .veh').forEach(g => g.classList.toggle('pris', choix.includes(g.dataset.v)));
    ok.disabled = ordre ? choix.length < q.ordre.length : !choix.length;
  };
  const bascule = k => {
    if (fini) return;
    if (choix.includes(k)) choix = ordre ? choix.slice(0, choix.indexOf(k)) : choix.filter(c => c !== k);
    else if (!ordre && nb === 1) choix = [k]; else choix.push(k);
    maj();
  };
  $$('.reponses button').forEach(b => b.onclick = () => bascule(b.dataset.o ?? b.dataset.v));
  if (ordre) $$('.scene .veh').forEach(g => { g.classList.add('touche'); g.onclick = () => bascule(g.dataset.v); });
  $('[data-a=quit]').onclick = quitter;
  let minuteur;
  const juger = () => ordre ? q.ordre.every((v, i) => choix[i] === v) : q.a.every((a, i) => !!a[1] === choix.includes(String(i)));
  const valider = (sait = true) => {
    if (fini) return; fini = true; clearInterval(minuteur);
    const juste = sait && juger();
    if (mode !== 'entrainement') return suite(juste, choix);
    corriger(q, choix, juste); ok.disabled = false; $('b', ok).textContent = 'Continuer'; ok.onclick = () => suite(juste, choix);
  };
  ok.onclick = () => valider();
  const nsp = $('[data-a=nsp]'); if (nsp) nsp.onclick = () => valider(false);
  if (secondes) {
    const fin = Date.now() + secondes * 1000, t = $('#temps'), b = $('.piste.temps i');
    const tic = () => { const r = Math.max(0, fin - Date.now()); t.textContent = `${Math.ceil(r / 1000)} s`; b.style.width = r / secondes / 10 + '%'; b.parentNode.classList.toggle('presse', r < 6000); if (!r) valider(); };
    minuteur = setInterval(tic, 200); tic(); nettoyer = () => clearInterval(minuteur);
  }
}
function explications(q, choix) {
  if (q.ordre) return `<ol class="ordre-ok">${q.ordre.map((v, i) => `<li class="${choix[i] === v ? 'bon' : 'faux'}"><b>${i + 1}</b><div><strong>${NOM(v)}</strong><p>${h(q.o[v])}</p></div></li>`).join('')}</ol>`;
  return '';
}
const regle = q => `<section class="regle"><h2>La règle</h2><p>${h(q.r)}</p><p class="retenir"><b>À retenir</b>${h(q.k)}</p><div class="src"><b>${q.src.length > 1 ? 'Sources' : 'Source'}</b><ul>${srcs(q.src)}</ul><p>Vérifié le ${VERIF}.</p></div><button class="texte-b" data-a="signaler">${ic('drapeau')}Signaler un problème</button></section>`;
function corriger(q, choix, juste) {
  $$('.reponses button').forEach(b => {
    b.disabled = true; const o = b.dataset.o; if (o == null) return;
    const vrai = !!q.a[o][1], pris = choix.includes(o);
    b.classList.add(vrai ? 'vrai' : pris ? 'erreur' : 'neutre');
    $('span', b).insertAdjacentHTML('beforeend', typo(`<em>${vrai ? (pris || q.a.filter(a => a[1]).length === 1 ? 'Bonne réponse' : 'Bonne réponse, oubliée') : pris ? 'À ne pas cocher' : 'Fausse'}</em><small>${h(q.a[o][2])}</small>`));
    $('i', b).innerHTML = vrai ? ic('ok') : pris ? ic('x') : $('i', b).textContent;
  });
  if (q.ordre) $('.reponses').hidden = true;
  const seq = q.ordre || q.anim;
  $('#correction').innerHTML = typo(`${explications(q, choix)}${seq ? '<button class="second" data-a="rejouer">Revoir le passage des véhicules</button>' : ''}${regle(q)}`);
  $('.consigne').outerHTML = `<p class="verdict ${juste ? 'bon' : 'faux'}" role="status">${ic(juste ? 'ok' : 'x')}${juste ? 'Bien vu !' : q.ordre ? 'Ce n’est pas le bon ordre.' : 'Pas tout à fait.'}${juste ? '' : ' <small>On la reverra bientôt.</small>'}</p>`;
  lierSignal(q);
  if (seq) {
    // À la fin, la scène de départ revient pour pouvoir la relire.
    const jouer = () => { let t; const arret = animer($('.cadre svg'), seq, () => { t = setTimeout(() => { $('.cadre').innerHTML = scene(q.sc); }, 1800); }); return () => { arret(); clearTimeout(t); }; };
    let stop = jouer();
    nettoyer = () => stop();
    $('[data-a=rejouer]').onclick = () => { stop(); $('.cadre').innerHTML = scene(q.sc); $('.cadre').scrollIntoView({ block: 'center' }); stop = jouer(); };
  }
  $('.verdict').scrollIntoView({ block: 'nearest' });
}
function lierSignal(q, r = vue) {
  $('[data-a=signaler]', r).onclick = () => {
    fenetre(`<h2>Signaler cette question</h2><p>Dis ce qui cloche : réponse, énoncé, image… C’est noté sur ton téléphone, et tu pourras tout copier depuis les Réglages.</p><label for="sig">Ta remarque</label><textarea id="sig" rows="4"></textarea><div class="boutons"><button class="second" data-a="non">Annuler</button><button class="plein-b" data-a="oui">Enregistrer</button></div>`);
    $('[data-a=oui]', dlg).onclick = () => { E.etat.signal.push({ id: q.id, txt: $('#sig').value.trim().slice(0, 500), d: E.jour() }); E.sauver(); dlg.close(); toast('Remarque enregistrée'); };
  };
}
function fenetre(html) { dlg.innerHTML = typo(html); dlg.showModal(); const n = $('[data-a=non]', dlg); if (n) n.onclick = () => dlg.close(); }

/* ---------- Déroulés ---------- */
function diagnostic() {
  let i = 0, bons = 0; const rates = [], ids = E.DIAGNOSTIC;
  const pas = () => i >= ids.length ? fin() : poserQuestion(E.Q[ids[i]], { tete: tetePas(i, ids.length, `${i + 1} / ${ids.length}`), mode: 'diag', quitter: () => aller('bienvenue'), suite: j => { j ? bons++ : rates.push(ids[i]); i++; pas(); } });
  const fin = () => {
    E.etat.diag = rates; E.sauver(); const l = E.prochaineLecon();
    poser(`<section class="bilan"><div class="score"><b>${bons}</b><span>sur 10</span></div><h1>${bons >= 8 ? 'Tu as déjà de bonnes bases' : bons >= 4 ? 'C’est un bon départ' : 'On part de zéro, et c’est très bien'}</h1><p>${bons === 10 ? 'On déroule les leçons dans l’ordre pour ne laisser aucun trou.' : 'Tu verras d’abord les leçons des questions manquées. Les corrections t’attendent dedans.'}</p>${cta('Voir ma route', `Première leçon : ${l.t}`, 'data-a="go"')}</section>`, { plein: true });
    $('[data-a=go]').onclick = () => aller('');
  };
  pas();
}
function seance() {
  const s = E.seanceEnCours(); if (!s) return aller('');
  const pas = () => {
    if (s.i >= s.pas.length) { E.etat.faites[E.jour()] = (E.etat.faites[E.jour()] || 0) + 1; E.sauver(); resume = { bons: s.bons, faits: s.faits, seance: true }; return aller('bilan'); }
    const p = s.pas[s.i], av = () => { s.i++; E.sauver(); pas(); };
    if (p.l) return ouvrirLecon(E.LECONS.find(l => l.id === p.l), { t: s.pas[s.i + 1]?.q ? 'Passer aux questions' : 'Terminer', f: av }, () => aller(''));
    const nom = { rev: 'Révision', lecon: 'Leçon', mix: 'Mélange', encore: 'Encore une fois' }[p.w] || '';
    poserQuestion(E.Q[p.q], { tete: tetePas(s.i, s.pas.length, nom), quitter: () => aller(''), suite: (j, c) => {
      E.noter(p.q, j, c); if (p.w !== 'encore') { s.faits++; if (j) s.bons++; }
      if (!j && s.pas.filter(x => x.q === p.q).length < 3) { const enc = { q: p.q, w: 'encore' }; let at = Math.min(s.pas.length, s.i + 5); while (at < s.pas.length && s.pas[at - 1]?.l) at++; s.pas.splice(at, 0, enc); }
      av();
    } });
  };
  pas();
}
let file = null, resume = null;
function revision() {
  if (!file) return aller('erreurs');
  const f = file, ids = [...f.ids]; file = null; let i = 0, bons = 0, faits = 0; const encore = new Set();
  const pas = () => {
    if (i >= ids.length) { resume = { bons, faits }; return aller('bilan'); }
    const id = ids[i]; poserQuestion(E.Q[id], { tete: tetePas(i, ids.length, `${i + 1} / ${ids.length}`), quitter: () => aller(''), suite: (j, c) => { E.noter(id, j, c); if (!encore.has(id)) { faits++; if (j) bons++; } if (!j && !encore.has(id)) { encore.add(id); ids.push(id); } i++; pas(); } });
  };
  pas();
}
function seule(id) { if (!E.Q[id]) return aller('erreurs'); file = { ids: [id] }; revision(); }
function bilan() {
  const r = resume; if (!r) return aller(''); resume = null;
  const tx = r.faits ? r.bons / r.faits : 1, er = E.erreurs().length, l = E.prochaineLecon(), n = E.joursDaffilee();
  poser(`<section class="bilan"><div class="score"><b>${r.bons}</b><span>sur ${r.faits}</span></div><h1>${tx === 1 ? 'Sans faute !' : tx >= .9 ? 'Très bonne séance' : tx >= .6 ? 'Ça avance bien' : 'C’est en se trompant qu’on retient'}</h1>
    <p>${r.bons === r.faits ? 'Ces questions reviendront de plus en plus rarement.' : `${pl(r.faits - r.bons, 'question ratée', 'questions ratées')} du premier coup : ${r.faits - r.bons > 1 ? 'elles reviennent' : 'elle revient'} dès demain.`}</p>
    ${r.seance ? `<ul class="faits"><li><b>${pl(n, 'jour')}</b> d’affilée</li><li><b>${Object.keys(E.etat.lecons).length} sur ${E.LECONS.length}</b> leçons lues</li><li><b>${er}</b> ${er > 1 ? 'erreurs' : 'erreur'} à reprendre</li></ul>` : ''}
    ${cta('Revenir à ma route', '', 'data-a="go"')}${r.seance && l ? `<button class="texte-b" data-a="plus">Continuer avec la leçon ${l.id} : ${l.t}</button>` : ''}</section>`, { plein: true });
  $('[data-a=go]').onclick = () => aller('');
  const p = $('[data-a=plus]'); if (p) p.onclick = () => { E.lancerSeance(E.composer(l)); aller('seance'); };
}
function serie() {
  const ids = E.tirerSerie(), res = []; let i = 0;
  poser(`${barre('Série chronométrée', 'progres')}<section class="bloc"><p>20 questions du thème, 20 secondes chacune, comme le jour de l’examen. Aucune correction avant la fin.</p><ul class="puces"><li>Quand le temps est écoulé, ta réponse est validée telle quelle.</li><li>Les questions ratées rejoignent tes révisions.</li><li>Prévois 7 minutes au calme.</li></ul></section><div class="socle">${cta('Lancer la série', '', 'data-a="go"')}</div>`, { plein: true });
  const pas = () => {
    if (i >= ids.length) return fin();
    const id = ids[i];
    poserQuestion(E.Q[id], { mode: 'chrono', secondes: 20, quitter, tete: `<header class="pas"><button class="rond" data-a="quit" aria-label="Quitter">${ic('x')}</button><div class="piste temps"><i></i></div><span class="chrono" id="temps">20 s</span></header><p class="num">Question ${i + 1} sur ${ids.length}</p>`, suite: (j, c) => { if (dlg.open) dlg.close(); res.push([id, j, c]); i++; pas(); } });
  };
  const quitter = () => { fenetre('<h2>Quitter la série ?</h2><p>Le temps continue de s’écouler. Si tu quittes, cette série ne comptera pas.</p><div class="boutons"><button class="second" data-a="non">Rester</button><button class="plein-b" data-a="oui">Quitter</button></div>'); $('[data-a=oui]', dlg).onclick = () => { dlg.close(); aller('progres'); }; };
  const fin = () => {
    const ok = res.filter(r => r[1]).length; res.forEach(([id, j, c]) => E.noter(id, j, c)); E.etat.series.push({ d: E.jour(), ok, n: ids.length }); E.sauver();
    poser(`<section class="bilan"><div class="score"><b>${ok}</b><span>sur ${ids.length}</span></div><h1>${ok >= 19 ? 'Excellente série' : ok >= 18 ? 'Tout près du but' : ok >= 14 ? 'Encore quelques réglages' : 'Reprends d’abord les leçons'}</h1><p>Le jour de l’examen, il faut 35 bonnes réponses sur 40. Toi, tu vises plus haut.</p></section>
      <section class="bloc">${ok < ids.length ? '<h2>À reprendre</h2>' + listeErreurs(res.filter(r => !r[1]).map(r => [r[0], r[2]])) : '<p>Rien à reprendre.</p>'}</section><div class="socle">${cta('Terminer', '', 'data-a="go"')}</div>`, { plein: true });
    $('[data-a=go]').onclick = () => aller('progres');
  };
  $('[data-a=go]').onclick = pas;
}

/* ---------- Mes erreurs ---------- */
const bonne = q => q.ordre ? q.ordre.map(NOM).join(', puis ') : q.a.filter(a => a[1]).map(a => a[0]).join(' ; ');
const donnee = (q, c) => !c?.length ? 'aucune réponse' : q.ordre ? c.map(NOM).join(', puis ') : c.map(i => q.a[i]?.[0]).filter(Boolean).join(' ; ');
const listeErreurs = l => `<ul class="erreurs">${l.map(([id, c]) => { const q = E.Q[id]; return `<li><details><summary><span class="vignette">${scene(q.sc)}</span><span>${h(q.q)}<small>Leçon ${q.l}</small></span></summary><div class="detail"><p><b>Tu avais répondu</b>${h(donnee(q, c))}</p><p class="b"><b>Il fallait</b>${h(bonne(q))}</p><p><b>Pourquoi</b>${h(q.r)}</p><a class="second" href="#/question/${id}">Refaire cette question</a></div></details></li>`; }).join('')}</ul>`;
function ecranErreurs() {
  const er = E.erreurs(), due = E.dues();
  poser(`<header class="tete simple"><h1>Mes erreurs</h1></header>${er.length || due.length ? `<section class="bloc"><p>${er.length ? `${pl(er.length, 'question à consolider', 'questions à consolider')}. Une erreur sort de cette liste quand tu réussis la question un autre jour.` : 'Aucune erreur en cours, mais des révisions t’attendent.'}</p>${listeErreurs(er.map(id => [id, E.etat.q[id].rep]))}</section><div class="socle">${cta('Tout revoir maintenant', pl(new Set([...er, ...due]).size, 'question'), 'data-a="go"')}</div>`
    : `<section class="vide"><div class="cadre rond-c">${signSvg('B31', 120)}</div><h2>Rien à revoir</h2><p>${Object.keys(E.etat.q).length ? 'Tes erreurs sont corrigées. Les nouvelles apparaîtront ici avec leur explication.' : 'Les questions que tu rates apparaîtront ici, avec ta réponse et la bonne.'}</p><a class="second" href="#/">Voir ma route</a></section>`}`);
  const b = $('[data-a=go]'); if (b) b.onclick = () => { file = { ids: E.melange([...new Set([...er, ...due])]) }; aller('revision'); };
}

/* ---------- Progrès ---------- */
function progres() {
  const c = E.conditions(), ok = c.filter(x => x.ok).length, tot = E.QUESTIONS.length, acq = E.LECONS.reduce((s, l) => s + E.bilanLecon(l.id).bonnes, 0), p = Math.floor(acq / tot * 100), a = E.jour(), peut = Object.keys(E.etat.lecons).length >= 4;
  const sem = Array.from({ length: 14 }, (_, i) => E.plus(a, i - 13));
  poser(`<header class="tete simple"><h1>Mes progrès</h1></header>
    <section class="bloc jauge"><div class="compteur" style="--p:${p}"><b>${p}<small>%</small></b></div><div><h2>Circulation routière</h2><p>${pl(acq, 'question acquise', 'questions acquises')} sur ${tot}. ${ok === 5 ? '<strong>Ce thème est maîtrisé.</strong>' : `${ok} condition${ok > 1 ? 's' : ''} sur 5 remplie${ok > 1 ? 's' : ''}.`}</p></div></section>
    <section class="bloc"><h2>Pour maîtriser ce thème</h2><ul class="conditions">${c.map(x => `<li class="${x.ok ? 'bon' : ''}"><i>${x.ok ? ic('ok') : ''}</i><span>${x.t}</span><b>${x.v}</b></li>`).join('')}</ul><p class="doux">Pour savoir si tu peux réserver l’examen, il faudra les dix thèmes et trois examens blancs. Cet indicateur arrivera avec eux.</p></section>
    <section class="bloc"><h2>Série chronométrée</h2><p>${peut ? '20 questions, 20 secondes chacune, correction à la fin.' : 'Elle s’ouvre après 4 leçons lues.'}</p>${E.etat.series.length ? `<ul class="series">${E.etat.series.slice(-6).map(s => `<li><b>${s.ok}<small>/${s.n}</small></b><span>${E.dateFr(s.d)}</span></li>`).join('')}</ul>` : ''}<button class="second" data-a="serie" ${peut ? '' : 'disabled'}>${ic('chrono')}Commencer une série</button></section>
    <section class="bloc"><h2>Par leçon</h2><ul class="barres">${E.LECONS.map(l => { const b = E.bilanLecon(l.id); return `<li><a href="#/lecon/${l.id}"><span>${l.id}. ${l.t}</span><b>${b.bonnes}/${b.total}</b><i><u style="width:${b.bonnes / b.total * 100}%"></u></i></a></li>`; }).join('')}</ul></section>
    <section class="bloc"><h2>Ces 14 derniers jours</h2><ol class="calendrier">${sem.map(d => { const j = E.etat.jours[d]; return `<li class="${E.etat.faites[d] ? 'fait' : j?.n ? 'peu' : ''} ${d === a ? 'auj' : ''}"><span class="sr">${E.dateFr(d)} : ${j?.n ? pl(j.n, 'question') : 'rien'}</span><b aria-hidden="true">${+d.slice(8)}</b></li>`; }).join('')}</ol><p class="doux">Plein : séance terminée. Bordé : quelques questions.</p></section>`);
  $('[data-a=serie]').onclick = () => aller('serie');
}

/* ---------- Aide-mémoire ---------- */
function panneaux() {
  poser(`<header class="tete simple"><h1>Panneaux et chiffres</h1></header>
    <nav class="sommaire" aria-label="Rubriques"><button data-r="chiffres">Chiffres clés</button>${MEMO.map((m, i) => `<button data-r="m${i}">${m[0]}</button>`).join('')}</nav>
    <section class="bloc" id="r-chiffres"><h2>Chiffres clés</h2>${CHIFFRES.map(([t, th, l, n, s]) => `<div class="chiffre"><h3>${t}</h3><table class="tab"><thead><tr>${th.map(x => x ? `<th scope="col">${x}</th>` : '<td></td>').join('')}</tr></thead><tbody>${l.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>${n ? `<p class="doux">${n}</p>` : ''}<details class="sources"><summary>Sources</summary><ul>${srcs(s)}</ul><p>Vérifiées le ${VERIF}.</p></details></div>`).join('')}</section>
    ${MEMO.map((m, i) => `<section class="bloc" id="r-m${i}"><h2>${m[0]}</h2><p class="doux">${m[1]}</p><ul class="grille">${m[2].map(([c, x]) => `<li>${signSvg(c, 64)}<span>${x}</span></li>`).join('')}</ul></section>`).join('')}`);
  $$('.sommaire button').forEach(b => b.onclick = () => $('#r-' + b.dataset.r).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
}

/* ---------- Réglages ---------- */
async function copier(t) { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }
function montrer(t, titre) { fenetre(`<h2>${titre}</h2><p>Touche le texte, choisis « Tout sélectionner », puis « Copier ».</p><textarea rows="6" readonly aria-label="${titre}">${h(t)}</textarea><div class="boutons"><button class="plein-b" data-a="non">Fermer</button></div>`); $('textarea', dlg).select(); }
function reglages() {
  const e = E.etat, s = e.signal;
  poser(`${barre('Réglages')}
    <section class="bloc"><h2>Date de l’examen</h2><p>Avec une date, les révisions se resserrent pour que tout soit revu à temps.</p><label for="dex">Jour de l’épreuve</label><input id="dex" type="date" min="${E.jour()}" value="${e.exam || ''}">${e.exam ? '<button class="texte-b" data-a="sansdate">Retirer la date</button>' : ''}</section>
    <section class="bloc"><h2>Sauvegarde</h2><p>Ta progression n’existe que sur ce téléphone. Copie-la de temps en temps dans une note ou un message à toi-même.</p><p class="doux">${e.sauve ? `Dernière sauvegarde : ${E.dateFr(e.sauve)}.` : 'Aucune sauvegarde pour l’instant.'}</p><button class="plein-b" data-a="copier">Copier ma sauvegarde</button>${navigator.share ? '<button class="second" data-a="partager">Envoyer ma sauvegarde</button>' : ''}<button class="texte-b" data-a="restaurer">Restaurer une sauvegarde</button></section>
    <section class="bloc"><h2>Mes remarques</h2><p>${s.length ? `${pl(s.length, 'question signalée', 'questions signalées')}. Copie-les et colle-les dans notre conversation.` : 'Sous chaque correction, « Signaler un problème » permet de noter une remarque. Elles arriveront ici.'}</p>${s.length ? `<ul class="puces">${s.map(x => `<li>${h(E.Q[x.id].q)}${x.txt ? ` <small>${h(x.txt)}</small>` : ''}</li>`).join('')}</ul><button class="second" data-a="remarques">Copier mes remarques</button><button class="texte-b" data-a="vider">Effacer les remarques</button>` : ''}</section>
    <section class="bloc"><h2>À propos des contenus</h2><p>Questions, textes et dessins sont originaux. Chaque règle renvoie à sa source officielle, vérifiée le ${VERIF}.</p><p>Certains articles du Code de la route n’ont pu être lus qu’en extrait : ils portent la mention « texte vu en extrait ». La durée de 20 secondes par question vient de Codes Rousseau, pas d’un texte officiel.</p><p>Cette application aide à préparer l’épreuve. Elle n’est pas officielle et ne garantit pas le résultat.</p></section>
    <section class="bloc"><button class="texte-b danger" data-a="effacer">Effacer toute ma progression</button></section>`);
  const on = (a, f) => { const b = $(`[data-a=${a}]`); if (b) b.onclick = f; };
  $('#dex').onchange = ev => { const d = ev.target.value; if (d && d < E.jour()) return toast('Choisis une date à venir'); E.fixerExamen(d || null); reglages(); toast(d ? `Examen le ${E.dateFr(d)}` : 'Date retirée'); };
  on('sansdate', () => { E.fixerExamen(null); reglages(); });
  on('copier', async () => { const t = E.exporter(); if (await copier(t)) { reglages(); toast('Sauvegarde copiée. Colle-la dans une note.'); } else montrer(t, 'Ma sauvegarde'); });
  on('partager', () => navigator.share({ title: 'Sauvegarde La Route', text: E.exporter() }).then(reglages, () => {}));
  on('restaurer', () => {
    fenetre('<h2>Restaurer une sauvegarde</h2><p>Colle ici le texte copié. Il remplacera ta progression actuelle.</p><label for="res">Sauvegarde</label><textarea id="res" rows="5" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><p class="err" role="alert"></p><div class="boutons"><button class="second" data-a="non">Annuler</button><button class="plein-b" data-a="oui">Remplacer</button></div>');
    $('[data-a=oui]', dlg).onclick = () => { const r = E.lireSauvegarde($('#res').value); if (!r) { $('.err', dlg).textContent = 'Ce texte n’est pas une sauvegarde complète. Il doit commencer par LAROUTE1.'; return; } E.restaurer(r); dlg.close(); onglets('reglages'); reglages(); toast('Progression restaurée'); };
  });
  on('remarques', async () => { const t = 'Remarques La Route\n' + s.map(x => `- ${x.id} (${E.Q[x.id].q}) : ${x.txt || 'sans commentaire'}`).join('\n'); if (await copier(t)) toast('Remarques copiées'); else montrer(t, 'Mes remarques'); });
  on('vider', () => { E.etat.signal = []; E.sauver(); reglages(); });
  on('effacer', () => { fenetre('<h2>Tout effacer ?</h2><p>Leçons lues, réponses et séries seront perdues. Copie d’abord ta sauvegarde si tu veux pouvoir revenir en arrière.</p><div class="boutons"><button class="second" data-a="non">Garder</button><button class="plein-b danger" data-a="oui">Effacer</button></div>'); $('[data-a=oui]', dlg).onclick = () => { E.effacer(); dlg.close(); aller(''); }; });
}

/* ---------- Démarrage ---------- */
E.charger(); afficher();
let dernierJour = E.jour();
document.addEventListener('visibilitychange', () => { if (!document.hidden && E.jour() !== dernierJour) { dernierJour = E.jour(); if (!document.body.classList.contains('plein')) afficher(); } });
if ('serviceWorker' in navigator) {
  const proposer = w => { const e = $('#toast'); e.innerHTML = 'Une nouvelle version est prête. <button>Mettre à jour</button>'; e.classList.add('la', 'maj'); $('button', e).onclick = () => w.postMessage('maj'); };
  const avait = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r => {
    if (r.waiting && avait) proposer(r.waiting);
    r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && avait) proposer(w); if (w.state === 'activated' && !avait) toast('Prête à fonctionner sans réseau'); }); });
  }).catch(() => {});
  let recharge = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (avait && !recharge) { recharge = true; location.reload(); } });
}
