// Questions originales. a : [proposition, juste ?, explication]. ordre : question « touche les véhicules ».
// fixe : garder l'ordre d'affichage (valeurs chiffrées).
const G = { vous: { id: 'vous', p: [218, 244], a: 0, lab: [-42, 10], clig: '', d: 'M218 244 V230 Q222 204 246 188 Q266 172 284 155 H460' }, un: { id: '1', c: 'rouge', p: [134, 135], a: 180, clig: '', d: 'M134 135 A66 66 0 0 0 252 176 Q272 156 300 155 H460' } };
export const QUESTIONS = [
/* ---- 1. Lire un panneau ---- */
{ id: 'c101', l: 1, sc: { t: 'panneau', c: 'A1a' }, q: 'Ce panneau annonce :', a: [
  ['un virage à droite', 1, 'Triangle à bord rouge : c’est un danger. La flèche courbée vers la droite montre le virage à venir.'],
  ['une obligation de tourner à droite', 0, 'Une obligation serait un rond bleu avec une flèche blanche.'],
  ['une interdiction de tourner à droite', 0, 'Une interdiction serait un rond à bord rouge avec une flèche barrée.']],
  r: 'Les panneaux triangulaires à bord rouge signalent un danger : ils demandent de ralentir et de redoubler d’attention.', k: 'Triangle = danger. Rond rouge = interdiction. Rond bleu = obligation.', src: ['i2'] },
{ id: 'c102', l: 1, sc: { t: 'panneau', c: 'AB4neige', ville: 1 }, q: 'La neige cache l’inscription de ce panneau. Je dois :', a: [
  ['marquer un arrêt complet', 1, 'La forme octogonale est réservée au Stop. Même illisible, le panneau impose l’arrêt.'],
  ['céder le passage aux usagers de la route que j’aborde', 1, 'Après l’arrêt, je cède à droite comme à gauche, et je m’engage quand c’est sans danger.'],
  ['ne pas en tenir compte, puisqu’il est illisible', 0, 'Sa forme suffit à le reconnaître : c’est tout l’intérêt d’une forme unique.']],
  r: 'Le Stop impose de s’arrêter à la limite de la route abordée, puis de céder le passage.', k: 'Huit côtés = Stop, toujours.', src: ['i3', 'R4156'] },
{ id: 'c103', l: 1, sc: { t: 'panneau', c: 'AB6' }, q: 'Ce panneau m’indique que :', a: [
  ['je circule sur une route prioritaire', 1, 'Le losange jaune annonce ou rappelle le caractère prioritaire de ma route.'],
  ['je dois céder le passage aux véhicules venant de ma droite', 0, 'C’est l’inverse : les routes qui croisent la mienne ont un Stop ou un Cédez le passage.'],
  ['ma priorité se termine à la prochaine intersection', 0, 'La fin de priorité est signalée par le même losange, barré de noir.']],
  r: 'La route garde son caractère prioritaire jusqu’au panneau de fin de priorité (losange barré).', k: 'Losange jaune = je suis prioritaire, tant qu’il n’est pas barré.', src: ['i3'] },
{ id: 'c104', l: 1, sc: { t: 'panneau', c: 'B21b', ville: 1 }, q: 'Ce panneau m’indique :', a: [
  ['l’obligation d’aller tout droit à la prochaine intersection', 1, 'Rond bleu = obligation. La flèche montre la seule direction permise.'],
  ['une rue à sens unique', 0, 'Le sens unique est annoncé par la même flèche, mais dans un carré bleu.'],
  ['une route prioritaire', 0, 'La route prioritaire est annoncée par un losange jaune.']],
  r: 'La direction obligatoire s’applique à la prochaine intersection.', k: 'Rond bleu : je dois. Carré bleu : on m’informe.', src: ['i4'] },
{ id: 'c105', l: 1, sc: { t: 'vue', route: 'ville', vit: 30, sens: 1, signes: [{ c: 'C12', z: 8 }] }, q: 'Dans cette rue :', a: [
  ['la circulation est à sens unique', 1, 'Carré bleu à flèche blanche : tous les véhicules circulent dans le même sens que moi.'],
  ['je suis obligé d’aller tout droit à la prochaine intersection', 0, 'L’obligation serait signalée par un rond bleu. Ici, je pourrai tourner si rien ne l’interdit.'],
  ['je dois m’attendre à croiser des voitures en face', 0, 'Le sens unique signifie justement que les voitures ne viennent pas en face.']],
  r: 'Le panneau carré à flèche verticale indique une circulation à sens unique. Il informe, il n’impose pas de direction.', k: 'Flèche dans un carré = sens unique.', src: ['i5'] },
{ id: 'c106', l: 1, sc: { t: 'vue', route: 'ville', vit: 30, signes: [{ c: 'B31', z: 8 }] }, q: 'Je suis en agglomération et je roulais dans une rue limitée à 30 km/h par un panneau. Après ce nouveau panneau :', a: [
  ['la limitation à 30 km/h ne s’applique plus', 1, 'Ce panneau met fin à toutes les interdictions signalées auparavant.'],
  ['je peux rouler jusqu’à 50 km/h', 1, 'La règle générale reprend. Je suis toujours en agglomération : 50 km/h au maximum.'],
  ['je peux rouler jusqu’à 80 km/h', 0, 'Le panneau n’efface pas les règles générales. Je n’ai pas quitté l’agglomération.']],
  r: 'Le rond blanc barré de noir met fin aux prescriptions signalées par panneaux, mais pas à celles qui découlent d’un texte général, comme les 50 km/h en agglomération.', k: 'Fin des interdictions ≠ fin de l’agglomération.', src: ['i4', 'vit'] },

/* ---- 2. Dangers et interdictions ---- */
{ id: 'c201', l: 2, fixe: 1, sc: { t: 'vue', vit: 80, signes: [{ c: 'A13a' }] }, q: 'Hors agglomération, ce panneau n’a pas de panonceau. Le danger annoncé se trouve à environ :', a: [
  ['50 mètres', 0, '50 m, c’est l’ordre de grandeur en agglomération, où l’on roule moins vite.'],
  ['150 mètres', 1, 'Sur route, le panneau de danger est placé aussi près que possible de 150 m avant le danger.'],
  ['500 mètres', 0, 'Une distance inhabituelle serait écrite sur un panonceau placé sous le panneau.']],
  r: 'Hors agglomération, un panneau de danger est normalement implanté entre 100 et 200 m avant le danger, le plus près possible de 150 m sur route.', k: 'Danger : 150 m hors agglomération, 50 m au plus en agglomération.', src: ['i2'] },
{ id: 'c202', l: 2, fixe: 1, sc: { t: 'panneau', c: 'A13b', ville: 1 }, q: 'En agglomération, ce panneau sans panonceau annonce un passage pour piétons situé à :', a: [
  ['50 mètres au plus', 1, 'En agglomération, la distance normale est comprise entre 0 et 50 m.'],
  ['150 mètres environ', 0, 'C’est la distance habituelle hors agglomération.'],
  ['300 mètres environ', 0, 'À cette distance, le danger serait bien trop loin pour qu’on fasse le lien.']],
  r: 'En agglomération, un panneau de danger est placé entre 0 et 50 m avant le danger, le plus près possible de 50 m.', k: 'En ville, le danger est tout de suite là.', src: ['i2'] },
{ id: 'c203', l: 2, sc: { t: 'vue', vit: 70, ligne: 'T1', signes: [{ c: 'A18' }] }, q: 'Je circulais sur une chaussée à sens unique. À partir de ce panneau :', a: [
  ['je peux croiser des véhicules venant en face', 1, 'La circulation se fait dans les deux sens dès le panneau.'],
  ['je dois me placer dans la partie droite de la chaussée', 1, 'En double sens, je tiens ma droite : la voie de gauche est pour ceux qui arrivent.'],
  ['le double sens ne commence que 150 mètres plus loin', 0, 'C’est l’exception : ce panneau de danger est placé au début même de la zone.']],
  r: 'Contrairement aux autres panneaux de danger, celui-ci est implanté au début de la zone à signaler, et non à l’avance.', k: 'Deux flèches opposées : le double sens commence ici.', src: ['i2'] },
{ id: 'c204', l: 2, sc: { t: 'panneau', c: 'B0', ville: 1 }, q: 'Ce panneau interdit la circulation :', a: [
  ['des voitures', 1, 'Rond blanc à bord rouge, sans dessin : aucun véhicule ne peut circuler ici.'],
  ['des vélos', 1, 'Le vélo est un véhicule : il est concerné aussi.'],
  ['des piétons', 0, 'Le panneau vise les véhicules. L’interdiction aux piétons montre une silhouette qui marche.']],
  r: 'Ce panneau indique que toute circulation de véhicules est interdite, dans les deux sens.', k: 'Rond vide = aucun véhicule. Barre blanche = sens interdit.', src: ['i4'] },
{ id: 'c205', l: 2, sc: { t: 'vue', route: 'ville', vit: 30, signes: [{ c: 'B2a', z: 8 }] }, q: 'À la prochaine intersection, je peux :', a: [
  ['continuer tout droit', 1, 'Seul le virage à gauche est interdit par ce panneau.'],
  ['tourner à droite', 1, 'Rien ne l’interdit ici.'],
  ['tourner à gauche', 0, 'C’est exactement ce que le panneau interdit.']],
  r: 'L’interdiction de tourner s’applique à la prochaine intersection. Au-delà, elle ne vaut plus.', k: 'Interdit de tourner : une seule intersection, la prochaine.', src: ['i4'] },
{ id: 'c206', l: 2, sc: { t: 'vue', vit: 70, signes: [{ c: 'B3', x: 3.3 }], v: [{ x: 0, z: 30, c: 'gris' }] }, q: 'Si toutes les autres conditions sont réunies, après ce panneau je peux dépasser :', a: [
  ['une voiture qui roule lentement', 0, 'Le panneau interdit de dépasser les véhicules à moteur, même lents.'],
  ['un cycliste', 1, 'Un vélo n’est pas un véhicule à moteur : il n’est pas visé par ce panneau.'],
  ['une moto sans side-car', 1, 'Les deux-roues sans side-car font exception à l’interdiction.']],
  r: 'Le panneau interdit de dépasser tous les véhicules à moteur autres que les deux-roues sans side-car.', k: 'Interdit de dépasser… sauf les deux-roues.', src: ['i4'] },

/* ---- 3. Obligations, informations, zones ---- */
{ id: 'c301', l: 3, sc: { t: 'panneau', c: 'B52', ville: 1 }, q: 'Dans la zone annoncée par ce panneau :', a: [
  ['ma vitesse est limitée à 20 km/h', 1, 'C’est la limite de la zone de rencontre, rappelée sur le panneau.'],
  ['les piétons sont prioritaires sur moi', 1, 'Ils bénéficient de la priorité sur tous les véhicules, sauf les tramways.'],
  ['les piétons doivent rester sur les trottoirs', 0, 'Ils ont le droit de marcher sur la chaussée, sans y stationner.']],
  r: 'Zone de rencontre : ouverte à tous les usagers, piétons prioritaires et autorisés sur la chaussée, 20 km/h au maximum.', k: 'Zone de rencontre = 20 km/h et piétons rois.', src: ['R110', 'i4'] },
{ id: 'c302', l: 3, sc: { t: 'panneau', c: 'B54', ville: 1 }, q: 'Dans la zone annoncée par ce panneau :', a: [
  ['seuls certains véhicules sont autorisés, comme ceux qui desservent la zone', 1, 'L’espace est réservé aux piétons. Les véhicules n’y entrent que pour la desserte ou s’ils y sont autorisés.'],
  ['les véhicules autorisés roulent à l’allure du pas', 1, 'Pas 30, ni même 20 km/h : l’allure d’une personne qui marche.'],
  ['je peux traverser en voiture pour gagner du temps', 0, 'Le transit n’est pas de la desserte. Je dois faire le tour.']],
  r: 'Aire piétonne : seuls les véhicules nécessaires à la desserte interne circulent, à l’allure du pas, et les piétons sont prioritaires.', k: 'Un adulte et un enfant sur fond bleu : c’est leur espace, pas le mien.', src: ['R110', 'i4'] },
{ id: 'c303', l: 3, sc: { t: 'vue', route: 'ville', vit: 30, signes: [{ c: 'B30', z: 7.5 }] }, q: 'La limitation annoncée par ce panneau :', a: [
  ['s’applique dans toute la zone', 1, 'Le mot « ZONE » veut dire que la limite vaut pour toutes les rues qui en font partie.'],
  ['prend fin à la première intersection', 0, 'Une limitation de zone continue après les intersections, jusqu’au panneau de sortie ou au début d’une autre zone.'],
  ['concerne seulement les poids lourds', 0, 'Aucun panonceau ne limite le panneau à une catégorie de véhicules.']],
  r: 'La zone 30 est signalée à chaque entrée. Elle se termine par un panneau de sortie, l’entrée d’une autre zone ou un changement d’agglomération.', k: 'ZONE écrit dessus = valable jusqu’à la sortie de zone.', src: ['i4'] },
{ id: 'c304', l: 3, sc: { t: 'panneau', c: 'C13a', ville: 1 }, q: 'Je me trouve devant ce panneau :', a: [
  ['la rue n’a pas d’issue pour les voitures', 1, 'Le trait rouge représente le bout de la rue : c’est une impasse.'],
  ['j’ai le droit de m’y engager', 1, 'C’est un panneau d’information. Il n’interdit rien.'],
  ['la rue est réservée aux riverains', 0, 'Rien ne l’indique. Il faudrait un panneau d’interdiction avec un panonceau « sauf riverains ».']],
  r: 'Le panneau d’impasse est un panneau d’indication : il renseigne sans interdire.', k: 'Impasse : je peux entrer, mais je devrai ressortir par là.', src: ['i5'] },
{ id: 'c305', l: 3, sc: { t: 'panneau', c: ['C113', 'B22a'], ville: 1 }, q: 'Quelle est la différence entre ces deux panneaux ?', a: [
  ['Le panneau 1 indique une piste ou bande conseillée aux cyclistes', 1, 'Carré bleu : information. La voie est conseillée et réservée aux cycles.'],
  ['Le panneau 2 indique une piste ou bande obligatoire pour les cyclistes', 1, 'Rond bleu : obligation.'],
  ['Le panneau 1 autorise les voitures à circuler sur la piste', 0, 'Conseillée aux cyclistes ne veut pas dire ouverte aux voitures : elle leur est réservée.']],
  r: 'Carré : voie conseillée et réservée aux cycles. Rond : voie obligatoire pour les cycles.', k: 'Même vélo : le rond oblige, le carré conseille.', src: ['i5', 'i4'] },
{ id: 'c306', l: 3, sc: { t: 'panneau', c: 'C207' }, q: 'Après ce panneau :', a: [
  ['le demi-tour et la marche arrière sont interdits', 1, 'Ils sont interdits partout sur autoroute, même en utilisant une ouverture dans la bande centrale.'],
  ['je ne devrais croiser aucun piéton ni cyclomoteur', 1, 'Leur accès à l’autoroute est interdit.'],
  ['je peux m’arrêter sur la bande d’arrêt d’urgence pour téléphoner', 0, 'La bande d’arrêt d’urgence est réservée aux cas de nécessité absolue. Pour téléphoner, je rejoins une aire.']],
  r: 'Ce panneau marque le début d’une section d’autoroute et des règles qui vont avec.', k: 'Autoroute : ni demi-tour, ni marche arrière, ni arrêt sans nécessité absolue.', src: ['autor', 'i5'] },

/* ---- 4. Feux, agents, marquages ---- */
{ id: 'c401', l: 4, sc: { t: 'vue', route: 'ville', vit: 45, stop: 19, feu: { etat: 'jaune', z: 20 } }, q: 'J’arrive à 45 km/h, personne ne me suit. Le feu, encore loin, passe au jaune :', a: [
  ['je m’arrête', 1, 'J’ai la distance pour freiner sans danger : le jaune fixe m’impose l’arrêt.'],
  ['j’accélère pour passer avant le rouge', 0, 'C’est interdit et dangereux : le jaune ne sert pas à se dépêcher.'],
  ['je passe, car seul le rouge oblige à s’arrêter', 0, 'Le jaune fixe oblige aussi à s’arrêter, sauf si je ne peux plus le faire dans de bonnes conditions de sécurité.']],
  r: 'Tout conducteur doit s’arrêter au feu jaune fixe, sauf s’il ne peut plus le faire dans des conditions de sécurité suffisantes.', k: 'Jaune fixe = arrêt, sauf danger à freiner.', src: ['R41231'] },
{ id: 'c402', l: 4, sc: { t: 'vue', route: 'ville', vit: 25, feu: { etat: 'clignotant', z: 7, signe: 'AB3a' } }, q: 'Le feu est au jaune clignotant. À cette intersection :', a: [
  ['je peux passer sans m’arrêter si la voie est libre', 1, 'Le jaune clignotant autorise le passage. « Cédez le passage » n’impose pas l’arrêt si personne n’arrive.'],
  ['je cède le passage aux véhicules venant de droite et de gauche', 1, 'Le feu ne règle plus la priorité : c’est le panneau placé dessous qui s’applique.'],
  ['je suis prioritaire', 0, 'Le jaune clignotant ne donne aucune priorité.']],
  r: 'Le feu jaune clignotant autorise le passage, sous réserve de respecter les règles de priorité ou la signalisation en place.', k: 'Jaune clignotant : je lis le panneau. Pas de panneau ? Priorité à droite.', src: ['R41232', 'inter'] },
{ id: 'c403', l: 4, sc: { t: 'vue', route: 'ville', vit: 0, stop: 7, feu: { etat: 'rouge', z: 8 }, v: [{ k: 'agent', x: -.6, z: 10 }] }, q: 'Le feu est rouge, mais l’agent me fait signe d’avancer :', a: [
  ['j’avance avec prudence', 1, 'Les indications de l’agent l’emportent sur tous les feux et panneaux.'],
  ['j’attends que le feu passe au vert', 0, 'En restant arrêté, je n’obéis pas à l’agent et je bloque la circulation.'],
  ['j’avance seulement si une voiture me suit', 0, 'L’ordre de l’agent vaut pour moi, que je sois suivi ou non.']],
  r: 'Les indications données par les agents réglant la circulation prévalent sur toutes les signalisations, les feux et les règles de circulation.', k: 'Agent > feu > panneau > priorité à droite.', src: ['R41128', 'inter'] },
{ id: 'c404', l: 4, sc: { t: 'vue', vit: 60, ligne: 'mixte', v: [{ k: 'tracteur', z: 13, c: 'vert' }] }, q: 'La visibilité est bonne et personne n’arrive en face. Au vu du marquage :', a: [
  ['je peux dépasser ce tracteur', 1, 'La ligne la plus proche de moi est discontinue : j’ai le droit de franchir l’ensemble.'],
  ['je dois m’être rabattu avant la fin de la ligne discontinue', 1, 'La manœuvre doit être terminée avant que la ligne devienne continue de mon côté.'],
  ['je ne peux pas dépasser, car il y a une ligne continue', 0, 'La ligne continue est du côté opposé : elle s’adresse à ceux qui viennent en face.']],
  r: 'Avec deux lignes accolées, on peut franchir l’ensemble si la ligne discontinue est la plus proche de soi au début de la manœuvre, et si la manœuvre s’achève avant la fin de cette ligne.', k: 'Ligne mixte : je regarde celle qui est de mon côté.', src: ['R41220', 'crois'] },
{ id: 'c405', l: 4, sc: { t: 'vue', vit: 40, ligne: 'continue', v: [{ k: 'velo', x: .9, z: 10, c: 'jaune' }] }, q: 'Hors agglomération, la visibilité est bonne et personne n’arrive en face. Pour dépasser ce cycliste :', a: [
  ['je peux chevaucher la ligne continue', 1, 'C’est l’exception prévue pour dépasser un cycle ou un engin de déplacement personnel motorisé.'],
  ['je laisse au moins 1,50 m entre lui et moi', 1, 'Hors agglomération, la distance latérale minimale est de 1,50 m.'],
  ['je reste dans ma voie, même si je dois le frôler', 0, 'Le frôler est dangereux et interdit. Si je ne peux pas laisser 1,50 m, j’attends.']],
  r: 'La ligne continue ne peut être ni franchie ni chevauchée, sauf chevauchement pour dépasser un cycle, avec visibilité suffisante et distance latérale respectée.', k: 'Ligne continue + cycliste : je peux mordre la ligne pour lui laisser 1,50 m.', src: ['R41219', 'R4144'] },
{ id: 'c406', l: 4, sc: { t: 'vue', vit: 80, ligne: 'rabat', v: [{ k: 'camion', z: 26, c: 'blanc' }] }, q: 'J’envisageais de dépasser ce camion. Les flèches au sol :', a: [
  ['annoncent une ligne continue', 1, 'Elles préviennent que le marquage va bientôt interdire de franchir l’axe.'],
  ['m’indiquent de renoncer à dépasser', 1, 'Dès la première flèche, il est trop tard pour commencer un dépassement.'],
  ['m’obligent à tourner à droite', 0, 'Ces flèches courbées ne sont pas des flèches de direction : elles demandent de se rabattre dans sa voie.']],
  r: 'Les flèches de rabattement annoncent une ligne continue ou la fin d’un créneau de dépassement.', k: 'Première flèche de rabattement = je reste derrière.', src: ['crois', 'i7'] },

/* ---- 5. Priorité à droite, Stop, Cédez ---- */
{ id: 'c501', l: 5, sc: { t: 'carrefour', ville: 1, v: [{ id: 'vous', de: 'S', go: 't' }, { id: '1', de: 'E', go: 't', c: 'rouge' }] }, anim: ['1', 'vous'], q: 'Il n’y a ni panneau ni feu. À cette intersection :', a: [
  ['je cède le passage à la voiture 1', 1, 'Elle arrive par ma droite : sans signalisation, elle passe avant moi.'],
  ['je passe en premier, car je vais tout droit', 0, 'Aller tout droit ne donne aucune priorité sur un véhicule venant de droite.'],
  ['le premier arrivé passe le premier', 0, 'Cette règle n’existe pas en France.']],
  r: 'Quand deux conducteurs arrivent à une intersection par des routes différentes, celui qui vient par la gauche cède le passage à l’autre, sauf dispositions contraires.', k: 'Pas de signalisation = priorité à droite.', src: ['R4155', 'inter'] },
{ id: 'c502', l: 5, sc: { t: 'carrefour', v: [{ id: 'vous', de: 'S', go: 't' }, { id: '1', de: 'E', go: 't', c: 'rouge' }, { id: '2', de: 'O', go: 't', c: 'jaune' }] }, ordre: ['1', 'vous', '2'], q: 'Il n’y a ni panneau ni feu. Touche les véhicules dans l’ordre où ils doivent passer.',
  o: { 1: 'La voiture 1 n’a personne à sa droite : elle passe la première.', vous: 'J’ai la voiture 1 à ma droite : je passe après elle, mais avant la voiture 2.', 2: 'La voiture 2 m’a à sa droite : elle passe la dernière.' },
  r: 'On applique la priorité à droite, véhicule par véhicule.', k: 'Commence toujours par celui qui n’a personne à sa droite.', src: ['R4155', 'inter'] },
{ id: 'c503', l: 5, sc: { t: 'carrefour', signes: { S: 'AB6', N: 'AB6', E: 'AB4', O: 'AB4' }, v: [{ id: 'vous', de: 'S', go: 'g' }, { id: '1', de: 'N', go: 't', c: 'vert' }] }, anim: ['1', 'vous'], q: 'Je tourne à gauche. La voiture 1, en face, va tout droit :', a: [
  ['je la laisse passer', 1, 'En tournant à gauche, je coupe sa trajectoire : c’est à moi de céder.'],
  ['je passe avant elle, car ma route est prioritaire', 0, 'La sienne aussi : c’est la même route. Entre nous deux, le losange ne départage pas.'],
  ['elle doit s’arrêter, car elle me voit clignoter', 0, 'Le clignotant annonce mon intention. Il ne me donne aucune priorité.']],
  r: 'Le conducteur qui tourne à gauche cède le passage aux véhicules venant en sens inverse sur la route qu’il quitte.', k: 'Tourner à gauche = céder à ceux d’en face.', src: ['inter'] },
{ id: 'c504', l: 5, sc: { t: 'carrefour', bras: ['S', 'E', 'O'], signes: { S: 'AB4' }, v: [{ id: 'vous', de: 'S', go: 'd' }] }, q: 'J’arrive à ce Stop. La route semble vide :', a: [
  ['je marque un arrêt complet', 1, 'L’arrêt est obligatoire dans tous les cas, même si personne n’arrive.'],
  ['je vérifie à droite et à gauche avant de m’engager', 1, 'Je cède le passage à tous les usagers de la route que j’aborde.'],
  ['je peux passer au ralenti si la visibilité est bonne', 0, 'Rouler très lentement n’est pas s’arrêter : les roues doivent être immobiles.']],
  r: 'Au Stop, on s’arrête à la limite de la route abordée, puis on cède le passage avant de s’engager sans danger.', k: 'Stop : les roues ne tournent plus.', src: ['R4156', 'inter'] },
{ id: 'c505', l: 5, sc: { t: 'carrefour', bras: ['S', 'E', 'O'], signes: { S: 'AB3a' }, v: [{ id: 'vous', de: 'S', go: 'd' }, { id: '1', de: 'O', go: 't', c: 'rouge' }] }, anim: ['1', 'vous'], q: 'Je veux tourner à droite à cette intersection :', a: [
  ['je laisse passer la voiture 1', 1, 'Elle circule sur la route que j’aborde : je lui cède, même si elle vient de ma gauche.'],
  ['je cède seulement aux véhicules venant de ma droite', 0, 'Au Cédez le passage, je cède à droite et à gauche.'],
  ['l’arrêt y est obligatoire, même quand la route est vide', 0, 'C’est la règle du Stop. Ici, je m’arrête seulement si c’est nécessaire pour céder.']],
  r: 'Au Cédez le passage, on cède aux véhicules circulant sur l’autre route et on ne s’engage que si c’est sans danger.', k: 'Cédez : à droite ET à gauche, arrêt si nécessaire.', src: ['R4157', 'i3'] },
{ id: 'c506', l: 5, sc: { t: 'carrefour', bras: ['N', 'S', 'E'], terre: ['E'], v: [{ id: 'vous', de: 'S', go: 't' }, { id: '1', de: 'E', go: 'g', c: 'vert' }] }, anim: ['vous', '1'], q: 'La voiture 1 sort d’un chemin de terre privé, à ma droite :', a: [
  ['elle doit me céder le passage', 1, 'Un accès non ouvert à la circulation publique ne donne pas la priorité à droite.'],
  ['je reste prudent, car elle pourrait s’engager', 1, 'Avoir la priorité n’est pas un droit absolu : je surveille et je me tiens prêt à freiner.'],
  ['je lui cède le passage, car elle vient de droite', 0, 'La priorité à droite ne vaut qu’entre deux routes ouvertes à la circulation publique.']],
  r: 'Le conducteur qui débouche d’un chemin de terre, d’un parking ou en franchissant un trottoir ne s’engage qu’après s’être assuré qu’il peut le faire sans danger.', k: 'Parking, chemin de terre, trottoir : jamais prioritaire.', src: ['inter'] },

/* ---- 6. Giratoires et cas particuliers ---- */
{ id: 'c601', l: 6, sc: { t: 'giratoire', v: [G.vous, G.un] }, anim: ['1', 'vous'], q: 'J’arrive à ce carrefour à sens giratoire :', a: [
  ['je cède le passage à la voiture 1', 1, 'Elle circule déjà sur l’anneau : elle est prioritaire.'],
  ['je passe avant elle, car j’arrive par sa droite', 0, 'Le carrefour à sens giratoire inverse l’habitude : ceux qui entrent cèdent à ceux qui y sont.'],
  ['l’arrêt est toujours obligatoire avant d’entrer', 0, 'Il n’y a pas de Stop : si l’anneau est libre, j’entre sans m’arrêter.']],
  r: 'En abordant un carrefour à sens giratoire, on cède le passage aux usagers circulant sur la chaussée qui le ceinture.', k: 'Giratoire : je regarde à gauche et je cède.', src: ['R41510'] },
{ id: 'c602', l: 6, sc: { t: 'giratoire', v: [G.vous, G.un, { id: '2', c: 'jaune', p: [318, 119], a: 270, clig: '', lab: [34, 0], sansFleche: 1, d: 'M318 119 H296 Q276 116 262 104 A70 70 0 0 0 188 70 Q160 78 132 104 Q118 116 90 116 H-60' }] }, q: 'Quels véhicules sont prioritaires sur moi à l’entrée de ce carrefour ?', a: [
  ['La voiture 1, déjà sur l’anneau', 1, 'Elle circule sur l’anneau et arrive par ma gauche : je la laisse passer.'],
  ['La voiture 2, qui attend pour entrer', 0, 'Elle aussi doit céder à ceux qui sont sur l’anneau. Elle n’a pas de priorité sur moi.'],
  ['Aucun : je suis le plus proche', 0, 'La proximité ne compte pas. Seuls les usagers de l’anneau sont prioritaires.']],
  r: 'La priorité appartient aux usagers qui circulent sur l’anneau, pas à ceux qui attendent aux autres entrées.', k: 'Sur l’anneau = prioritaire. À l’entrée = j’attends.', src: ['R41510'] },
{ id: 'c603', l: 6, sc: { t: 'vue', vit: 70, signes: [{ c: 'AB2' }] }, q: 'Ce panneau m’indique que :', a: [
  ['j’aurai la priorité à la prochaine intersection', 1, 'Les usagers de l’autre route ont un Stop ou un Cédez le passage.'],
  ['j’aurai la priorité à toutes les intersections suivantes', 0, 'Ce triangle ne vaut que pour une intersection. C’est le losange jaune qui vaut pour toute la route.'],
  ['je devrai céder le passage à droite', 0, 'L’intersection avec priorité à droite est annoncée par un triangle contenant une croix.']],
  r: 'Ce signal avancé annonce une intersection avec une route dont les usagers doivent céder le passage.', k: 'Grande flèche barrée d’un petit trait = priorité, une seule fois.', src: ['i3'] },
{ id: 'c604', l: 6, sc: { t: 'carrefour', ville: 1, signes: { S: 'AB6', N: 'AB6', E: 'AB3a', O: 'AB3a' }, v: [{ id: 'vous', de: 'S', go: 't' }, { id: '1', de: 'O', go: 't', k: 'pompier', c: 'rouge' }] }, anim: ['1', 'vous'], q: 'Le véhicule de pompiers 1 a son gyrophare et sa sirène en marche :', a: [
  ['je le laisse passer', 1, 'Avec ses avertisseurs en marche, il est prioritaire sur tous les autres.'],
  ['je passe, car je suis sur une route prioritaire', 0, 'Ma priorité s’efface devant un véhicule de secours qui signale son approche.'],
  ['je passe, car il a un Cédez le passage', 0, 'En intervention, il n’est pas soumis aux règles habituelles de priorité.']],
  r: 'Tout conducteur cède le passage aux véhicules d’intérêt général prioritaires annonçant leur approche par leurs avertisseurs spéciaux.', k: 'Sirène et gyrophare : je cède, quoi que disent les panneaux.', src: ['inter'] },
{ id: 'c605', l: 6, sc: { t: 'vue', route: 'ville', vit: 40, v: [{ k: 'bus', x: .5, z: 13, c: 'vert', clig: 'g' }] }, q: 'En agglomération, ce bus quitte son arrêt :', a: [
  ['je ralentis pour le laisser repartir', 1, 'En agglomération, je dois faciliter son départ.'],
  ['je m’arrête si c’est nécessaire', 1, 'Si ralentir ne suffit pas, je m’arrête pour qu’il puisse s’insérer.'],
  ['j’accélère pour passer avant lui', 0, 'C’est dangereux : le bus commence sa manœuvre, et des piétons peuvent traverser devant lui.']],
  r: 'En agglomération, le conducteur ralentit et s’arrête si nécessaire pour permettre aux autobus de quitter leur arrêt.', k: 'Bus qui clignote en ville : je le laisse partir.', src: ['inter'] },
{ id: 'c606', l: 6, sc: { t: 'carrefour', signes: { N: 'AB6', S: 'AB6', E: 'AB3a', O: 'AB3a' }, v: [{ id: 'vous', de: 'O', go: 't' }, { id: '1', de: 'S', go: 't', c: 'rouge' }, { id: '2', de: 'N', go: 'g', c: 'jaune' }] }, ordre: ['1', '2', 'vous'], q: 'Touche les véhicules dans l’ordre où ils doivent passer.',
  o: { 1: 'La voiture 1 est sur la route prioritaire et va tout droit : elle passe la première.', 2: 'La voiture 2 est aussi sur la route prioritaire, mais elle tourne à gauche : elle cède à la voiture 1, en face.', vous: 'J’ai un Cédez le passage : je laisse passer les deux voitures de la route prioritaire.' },
  r: 'On sépare d’abord les routes (prioritaire ou non), puis on départage ceux de la même route : qui tourne à gauche cède à ceux d’en face.', k: 'D’abord les panneaux, ensuite le virage à gauche.', src: ['inter', 'R4157'] },
{ id: 'c607', l: 6, sc: { t: 'vue', route: 'ville', vit: 15, stop: 8, feu: { etat: 'vert', z: 9 }, v: [{ z: 17, c: 'gris', frein: 1 }, { z: 26, c: 'rouge', frein: 1 }] }, q: 'Mon feu est vert, mais les voitures sont arrêtées de l’autre côté du carrefour :', a: [
  ['j’attends avant le carrefour qu’une place se libère', 1, 'Si je risque de rester coincé au milieu, je ne m’engage pas, même au vert.'],
  ['je m’engage, puisque le feu est vert', 0, 'Je bloquerais les usagers des autres voies quand leur feu passera au vert.'],
  ['je klaxonne pour faire avancer la file', 0, 'La file est bloquée : klaxonner ne sert à rien et gêne tout le monde.']],
  r: 'On ne s’engage dans une intersection que si le véhicule ne risque pas d’y être immobilisé et d’empêcher le passage des autres.', k: 'Feu vert ne veut pas dire place libre.', src: ['inter'] },

/* ---- 7. Vitesses ---- */
{ id: 'c701', l: 7, fixe: 1, sc: { t: 'vue', v: [{ x: -3.5, z: 28, face: 1, c: 'blanc' }] }, q: 'Hors agglomération, sur cette route à double sens sans séparateur central et sans panneau, la vitesse est limitée à :', a: [
  ['70 km/h', 0, 'Cette valeur n’existe que si un panneau l’indique.'],
  ['80 km/h', 1, 'C’est la règle générale sur une route à double sens sans séparateur central.'],
  ['110 km/h', 0, 'Il faudrait deux chaussées séparées par un terre-plein central.']],
  r: 'Route à double sens sans séparateur central : 80 km/h. L’autorité locale peut relever la limite à 90 km/h, avec des panneaux.', k: 'Double sens hors agglomération : 80, sauf panneau.', src: ['vit', 'R4132'] },
{ id: 'c702', l: 7, fixe: 1, sc: { t: 'vue', route: 'autoroute', meteo: 'pluie', v: [{ z: 24, c: 'blanc' }] }, q: 'Il pleut sur cette autoroute limitée à 130 km/h par temps sec. Je peux rouler au maximum à :', a: [
  ['100 km/h', 0, 'C’est la limite par temps de pluie sur une route à chaussées séparées.'],
  ['110 km/h', 1, 'Sous la pluie, la limite de 130 km/h passe à 110 km/h.'],
  ['130 km/h', 0, 'Cette limite ne vaut que par temps sec.']],
  r: 'Par temps de pluie : 110 km/h sur autoroute, 100 sur chaussées séparées, 80 sur les autres routes hors agglomération.', k: 'Pluie : 110 – 100 – 80.', src: ['vit', 'R4132'] },
{ id: 'c703', l: 7, fixe: 1, sc: { t: 'vue', route: 'autoroute', v: [{ x: -3.5, z: 26, c: 'rouge' }] }, q: 'Cette route n’est pas une autoroute. Ses deux chaussées sont séparées par un terre-plein central. Sans panneau et par temps sec, la limite est de :', a: [
  ['90 km/h', 0, 'C’est la limite sur une section à au moins deux voies dans le même sens, sans terre-plein central.'],
  ['110 km/h', 1, 'Deux chaussées séparées par un terre-plein central : 110 km/h.'],
  ['130 km/h', 0, 'Cette limite est réservée aux autoroutes.']],
  r: 'Hors agglomération, sur une route à deux chaussées séparées par un terre-plein central, la vitesse est limitée à 110 km/h, et à 100 km/h sous la pluie.', k: 'Terre-plein central = 110. Autoroute = 130.', src: ['vit'] },
{ id: 'c704', l: 7, fixe: 1, sc: { t: 'vue', route: 'autoroute', meteo: 'brouillard', v: [{ z: 13, c: 'rouge' }] }, q: 'Je suis sur autoroute et le brouillard réduit la visibilité à moins de 50 mètres. Je roule au maximum à :', a: [
  ['50 km/h', 1, 'Sous 50 m de visibilité, la limite est de 50 km/h sur toutes les routes.'],
  ['80 km/h', 0, 'À 80 km/h, je ne pourrais pas m’arrêter dans la distance que je vois.'],
  ['110 km/h', 0, 'C’est la limite sous la pluie, pas par brouillard épais.']],
  r: 'Quand la visibilité est inférieure à 50 m, la vitesse maximale est de 50 km/h sur l’ensemble du réseau, autoroutes comprises.', k: 'Moins de 50 m : 50 km/h.', src: ['vit', 'srvit'] },
{ id: 'c705', l: 7, fixe: 1, sc: { t: 'vue', route: 'autoroute', v: [{ z: 30, c: 'gris' }] }, q: 'Je suis en permis probatoire. Sur cette autoroute limitée à 130 km/h, par temps sec, je ne dépasse pas :', a: [
  ['100 km/h', 0, 'C’est ma limite sur une route à chaussées séparées, ou une autoroute limitée à moins de 130.'],
  ['110 km/h', 1, 'En période probatoire, la limite est de 110 km/h là où les autres peuvent rouler à 130.'],
  ['130 km/h', 0, 'Cette limite vaut seulement après la période probatoire.']],
  r: 'En période probatoire : 110 km/h sur autoroute (100 si elle est limitée à moins de 130), 100 sur chaussées séparées, 80 sur les autres routes.', k: 'Probatoire : 110 – 100 – 80, comme sous la pluie.', src: ['vit', 'srvit'] },
{ id: 'c706', l: 7, fixe: 1, sc: { t: 'vue', signes: [{ ville: 'Valmont' }], v: [] }, q: 'Je dépasse ce panneau d’entrée. Aucune autre limitation n’est indiquée. Je peux rouler au maximum à :', a: [
  ['30 km/h', 0, 'Il faudrait un panneau de limitation ou de zone 30.'],
  ['50 km/h', 1, 'Le panneau d’entrée d’agglomération suffit : la limite devient 50 km/h.'],
  ['70 km/h', 0, 'Certaines voies peuvent être relevées à 70 km/h, mais un panneau l’indique.']],
  r: 'Le panneau d’entrée d’agglomération suffit à imposer la limite générale de 50 km/h.', k: 'Nom de ville sur fond blanc, bord rouge = 50 km/h.', src: ['i4', 'vit'] },
{ id: 'c707', l: 7, sc: { t: 'vue', route: 'ville', vit: 72, signes: [{ c: 'B14_50', z: 8 }] }, q: 'Un radar retient 72 km/h alors que la limite est de 50 km/h. Je risque :', a: [
  ['une amende forfaitaire de 135 €', 1, 'C’est le montant pour un excès de 20 à 29 km/h.'],
  ['un retrait de 2 points', 1, '22 km/h d’excès : la tranche de 20 à 29 km/h coûte 2 points.'],
  ['un simple avertissement', 0, 'Tout excès de vitesse est sanctionné.']],
  r: 'Excès de 20 à 29 km/h : amende forfaitaire de 135 € et retrait de 2 points.', k: 'Excès de 20 = 2 points, de 30 = 3 points, de 40 = 4 points.', src: ['vit'] },
{ id: 'c708', l: 7, sc: { t: 'vue', vit: 132, v: [{ x: -3.5, z: 30, face: 1, c: 'vert' }] }, q: 'Je suis contrôlé à 132 km/h (vitesse retenue) sur une route limitée à 80 km/h. Cet excès :', a: [
  ['est un délit', 1, 'À partir de 50 km/h au-dessus de la limite, c’est un délit depuis le 29 décembre 2025.'],
  ['entraîne le retrait de 6 points', 1, 'C’est la tranche la plus lourde : 6 points.'],
  ['est une simple contravention', 0, 'C’était le cas avant le 29 décembre 2025, hors récidive. Ce n’est plus vrai.']],
  r: 'Un excès de 50 km/h ou plus est un délit : 6 points, jusqu’à 3 750 € d’amende et 3 mois de prison.', k: '50 de trop = délit et 6 points.', src: ['vit', 'delit'] },

/* ---- 8. Distances ---- */
{ id: 'c801', l: 8, sc: { t: 'arret', r: 14, f: 14, max: 32, masque: 1 }, q: 'La distance d’arrêt correspond à :', a: [
  ['la distance parcourue pendant le temps de réaction, plus la distance de freinage', 1, 'La partie 1 est la réaction, la partie 2 le freinage. L’arrêt, c’est les deux.'],
  ['la distance de freinage seule', 0, 'On oublierait les mètres parcourus avant d’appuyer sur le frein.'],
  ['la distance à garder avec le véhicule de devant', 0, 'Ça, c’est la distance de sécurité : au moins 2 secondes.']],
  r: 'La distance d’arrêt est la somme de la distance parcourue pendant le temps de réaction et de la distance de freinage.', k: 'Arrêt = réaction + freinage.', src: ['srcond'] },
{ id: 'c802', l: 8, fixe: 1, sc: { t: 'vue', vit: 90, v: [{ z: 22, c: 'rouge' }] }, q: 'Je roule à 90 km/h. La distance de sécurité minimale avec cette voiture est d’environ :', a: [
  ['25 mètres', 0, 'C’est ce que je parcours en 1 seconde. Il en faut au moins 2.'],
  ['50 mètres', 1, 'À 90 km/h, je parcours 25 m par seconde, donc 50 m en 2 secondes.'],
  ['90 mètres', 0, 'Garder plus de distance est toujours possible, mais le minimum est la distance de 2 secondes.']],
  r: 'La distance de sécurité correspond à la distance parcourue pendant au moins 2 secondes.', k: 'Deux secondes. À 90 km/h, cela fait 50 m.', src: ['R41212', 'srcond'] },
{ id: 'c803', l: 8, fixe: 1, sc: { t: 'vue', route: 'ville', vit: 50, v: [{ k: 'pieton', x: 2.4, z: 13, c: 'jaune' }] }, q: 'À 50 km/h, avec un temps de réaction de 1 seconde, je parcours avant de commencer à freiner environ :', a: [
  ['5 mètres', 0, 'C’est ce qu’on parcourt en 1 seconde à moins de 20 km/h.'],
  ['14 mètres', 1, '50 km/h, c’est 50 000 m en 3 600 s, soit près de 14 m par seconde.'],
  ['28 mètres', 0, 'C’est la distance parcourue en 2 secondes à cette vitesse.']],
  r: 'Le temps de réaction est de 1 à 2 secondes. Pendant ce temps, la voiture avance sans ralentir.', k: 'Dizaines × 3 : 5 × 3 = environ 15 m par seconde à 50 km/h.', src: ['srcond'] },
{ id: 'c804', l: 8, sc: { t: 'vue', route: 'autoroute', vit: 130, t4: -34, v: [{ z: 40, c: 'gris' }] }, q: 'Sur autoroute, pour vérifier ma distance de sécurité :', a: [
  ['je garde au moins deux traits de la ligne de la bande d’arrêt d’urgence', 1, 'C’est le repère recommandé : 1 trait = danger, 2 traits = sécurité.'],
  ['je peux aussi compter 2 secondes à partir d’un repère fixe', 1, 'La règle des 2 secondes s’applique sur toutes les routes.'],
  ['un seul trait suffit par beau temps', 0, 'Un trait mesure moins de 40 m : à 130 km/h, cela fait à peine plus d’une seconde.']],
  r: 'Sur autoroute, maintenir une distance au moins égale à deux traits de la bande d’arrêt d’urgence.', k: 'Un trait, danger. Deux traits, sécurité.', src: ['srcond', 'i7'] },
{ id: 'c805', l: 8, sc: { t: 'vue', meteo: 'pluie', vit: 80, v: [{ z: 20, c: 'blanc', frein: 1 }] }, q: 'Ma distance d’arrêt augmente :', a: [
  ['si je roule plus vite', 1, 'La vitesse allonge à la fois la réaction et le freinage.'],
  ['si je suis fatigué', 1, 'La fatigue retarde ma réaction : je commence à freiner plus tard.'],
  ['si la chaussée est mouillée', 1, 'Les pneus adhèrent moins : le freinage s’allonge.'],
  ['si je regarde loin devant moi', 0, 'Au contraire : anticiper me fait réagir plus tôt.']],
  r: 'La distance d’arrêt dépend de l’état du conducteur (réaction), de la vitesse et de l’état de la chaussée (freinage).', k: 'Conducteur, vitesse, route : les trois comptent.', src: ['srcond'] },
{ id: 'c806', l: 8, sc: { t: 'vue', route: 'autoroute', vit: 110, v: [{ x: -.6, z: 9.5, c: 'jaune', clig: 'd' }] }, q: 'Cette voiture vient de se rabattre juste devant moi :', a: [
  ['je relâche l’accélérateur pour reprendre mes 2 secondes', 1, 'C’est à moi, qui suis derrière, de rétablir la distance.'],
  ['je reste à cette distance, puisque c’est elle qui est en tort', 0, 'Même si elle s’est mal rabattue, rester si près me met en danger.'],
  ['je me rapproche pour lui montrer son erreur', 0, 'Coller un véhicule est dangereux et interdit.']],
  r: 'Le conducteur qui suit doit garder une distance suffisante pour éviter une collision en cas de freinage brusque ou d’arrêt subit.', k: 'On me prend ma distance ? Je la recrée.', src: ['R41212'] },

/* ---- 9. Croiser et dépasser ---- */
{ id: 'c901', l: 9, fixe: 1, sc: { t: 'vue', vit: 60, v: [{ k: 'velo', x: .9, z: 9, c: 'rouge' }] }, q: 'Hors agglomération, pour dépasser ce cycliste, je laisse une distance latérale d’au moins :', a: [
  ['50 centimètres', 0, 'C’est très dangereux : un simple écart et c’est la collision.'],
  ['1 mètre', 0, 'C’est le minimum en agglomération, pas ici.'],
  ['1,50 mètre', 1, 'Hors agglomération, on roule plus vite : le souffle et les écarts demandent plus d’espace.']],
  r: 'Distance latérale minimale pour dépasser un cycliste ou un piéton : 1 m en agglomération, 1,50 m hors agglomération.', k: 'Ville : 1 m. Campagne : 1,50 m.', src: ['R4144'] },
{ id: 'c902', l: 9, sc: { t: 'vue', route: 'ville', vit: 30, v: [{ k: 'velo', x: .8, z: 9, c: 'jaune' }, { x: -3.5, z: 15, face: 1, c: 'gris' }] }, q: 'En agglomération, une voiture arrive en face et je ne peux pas laisser 1 mètre au cycliste :', a: [
  ['je reste derrière lui', 1, 'Je le dépasserai quand la place sera suffisante.'],
  ['je le dépasse en roulant doucement', 0, 'La vitesse ne remplace pas la distance : il faut au moins 1 m en agglomération.'],
  ['je klaxonne pour qu’il se serre', 0, 'Il a le droit de rouler là. Le surprendre pourrait le faire tomber.']],
  r: 'On ne dépasse que si l’on peut se déporter suffisamment : au moins 1 m en agglomération pour un cycliste.', k: 'Pas la place ? Pas de dépassement.', src: ['R4144', 'crois'] },
{ id: 'c903', l: 9, sc: { t: 'vue', vit: 65, cote: 1, v: [{ z: 13, c: 'gris' }] }, q: 'La route est à double sens et j’approche du sommet d’une côte. Je peux dépasser cette voiture :', a: [
  ['non, car je ne vois pas ce qui arrive en face', 1, 'Un véhicule peut surgir du sommet au moment où je suis sur la voie de gauche.'],
  ['oui, car la ligne est discontinue', 0, 'La ligne ne suffit pas : il faut aussi une bonne visibilité vers l’avant.'],
  ['oui, si je fais un appel de phares', 0, 'Un appel de phares ne me permet pas de voir derrière le sommet.']],
  r: 'Sur une chaussée à double sens, tout dépassement est interdit quand la visibilité vers l’avant est insuffisante, notamment en virage ou au sommet d’une côte.', k: 'Je ne vois pas = je ne dépasse pas.', src: ['crois', 'R414'] },
{ id: 'c904', l: 9, sc: { t: 'vue', vit: 80, retro: { c: 'jaune', x: 40, s: .17, clig: 'g' }, v: [{ x: -3.5, z: 60, face: 1, c: 'blanc' }] }, q: 'La voiture visible dans mon rétroviseur commence à me dépasser :', a: [
  ['je serre à droite', 1, 'Je lui laisse la place nécessaire.'],
  ['je n’accélère pas', 1, 'Accélérer allongerait son dépassement : c’est dangereux et sanctionné.'],
  ['j’accélère pour que ce soit plus vite fini', 0, 'Au contraire, elle resterait plus longtemps sur la voie de gauche.']],
  r: 'Le conducteur sur le point d’être dépassé serre immédiatement sur sa droite, sans accélérer l’allure.', k: 'On me dépasse : à droite et sans accélérer.', src: ['crois', 'R414'] },
{ id: 'c905', l: 9, sc: { t: 'panneau', c: 'B15' }, q: 'Un passage étroit suit ce panneau :', a: [
  ['je cède le passage aux véhicules venant en face', 1, 'Ma flèche, celle qui monte, est rouge : je n’ai pas la priorité.'],
  ['je peux m’engager sans m’arrêter si personne n’arrive', 1, 'L’arrêt n’est obligatoire que si quelqu’un vient en face.'],
  ['les véhicules venant en face doivent me céder le passage', 0, 'C’est l’inverse. De l’autre côté, ils voient un panneau carré bleu qui leur donne la priorité.']],
  r: 'Ce panneau interdit de s’engager dans le passage étroit tant qu’on obligerait les véhicules venant en face à s’arrêter.', k: 'Ma flèche est rouge : je laisse passer.', src: ['i4', 'crois'] },
{ id: 'c906', l: 9, sc: { t: 'panneau', c: 'C18' }, q: 'Un passage étroit suit ce panneau :', a: [
  ['j’ai la priorité sur les véhicules venant en face', 1, 'Ma flèche, celle qui monte, est blanche et large : je passe en premier.'],
  ['si un véhicule est déjà engagé, je le laisse finir', 1, 'La priorité n’est pas un droit absolu : je n’entre pas face à lui.'],
  ['la route est à sens unique', 0, 'La flèche rouge montre justement que des véhicules arrivent en face.']],
  r: 'Ce panneau donne la priorité par rapport à la circulation venant en sens inverse. Un usager déjà engagé doit pouvoir terminer.', k: 'Carré bleu, ma flèche est blanche : priorité, avec prudence.', src: ['i5', 'crois'] },
{ id: 'c907', l: 9, sc: { t: 'vue', montagne: 1, vit: 30, rive: false, v: [{ x: -3.4, z: 15, face: 1, c: 'vert' }] }, q: 'Sur une route de montagne étroite et pentue, je descends. Une voiture monte et le croisement est difficile :', a: [
  ['je m’arrête à temps, le premier', 1, 'En descente, c’est à moi de m’arrêter : repartir en montée est plus difficile.'],
  ['c’est à la voiture qui monte de s’arrêter la première', 0, 'La règle dit l’inverse : le véhicule descendant s’arrête le premier.'],
  ['je continue, car celui qui descend est prioritaire', 0, 'Descendre ne donne aucune priorité.']],
  r: 'Sur les routes de montagne et à forte déclivité, si le croisement est difficile, le véhicule descendant s’arrête à temps le premier.', k: 'Croisement difficile en pente : celui qui descend s’arrête.', src: ['R4143', 'crois'] },
{ id: 'c908', l: 9, sc: { t: 'rue', v: [{ id: 'vous', x: 70, y: 180 }, { id: '1', x: 210, y: 157, c: 'rouge', clig: 'g', lab: -25 }] }, q: 'La voiture 1 a son clignotant gauche et s’est placée près de l’axe. L’espace à sa droite est suffisant :', a: [
  ['je peux la dépasser par la droite', 1, 'C’est l’exception : quand un véhicule signale qu’il tourne à gauche, on le dépasse par la droite.'],
  ['je la dépasse par la gauche, comme toujours', 0, 'Elle va tourner à gauche : je risquerais de la percuter.'],
  ['tout dépassement par la droite est interdit', 0, 'C’est la règle générale, mais il existe des exceptions, dont celle-ci.']],
  r: 'Les dépassements s’effectuent à gauche. Par exception, on dépasse par la droite un véhicule qui signale son intention de tourner à gauche, si l’espace est suffisant.', k: 'Il tourne à gauche ? Je passe à droite, si j’ai la place.', src: ['crois', 'R414'] },

/* ---- 10. Arrêt et stationnement ---- */
{ id: 'c1001', l: 10, sc: { t: 'rue', v: [{ id: 'vous', x: 190, y: 197, clig: '2' }], perso: [[176, 226], [204, 226]] }, q: 'Je m’immobilise le temps de faire descendre deux passagers, en restant au volant. C’est :', a: [
  ['un arrêt', 1, 'L’immobilisation dure juste le temps de la descente, et je peux déplacer la voiture à tout moment.'],
  ['un stationnement', 0, 'Ce serait le cas si je m’éloignais ou si je restais au-delà du temps nécessaire.'],
  ['un stationnement abusif', 0, 'Le stationnement abusif, c’est notamment rester plus de 7 jours au même endroit.']],
  r: 'Arrêt : immobilisation momentanée pour la montée, la descente ou le chargement, le conducteur restant aux commandes ou à proximité.', k: 'Je reste prêt à repartir = arrêt. Je m’en vais = stationnement.', src: ['R110'] },
{ id: 'c1002', l: 10, sc: { t: 'rue', signes: [['B6a1', 90, 220]], v: [{ x: 300, y: 104, g: 1, c: 'rouge' }] }, q: 'Ce panneau est placé sur le trottoir de droite. Il interdit :', a: [
  ['de stationner du côté où il est placé', 1, 'L’interdiction ne vaut que de ce côté de la route.'],
  ['de stationner jusqu’à la prochaine intersection', 1, 'Elle commence au panneau et s’arrête à la prochaine intersection.'],
  ['de déposer rapidement un passager', 0, 'Une seule barre : le stationnement est interdit, mais l’arrêt reste possible.']],
  r: 'L’interdiction s’applique du côté du panneau, au-delà du signal dans le sens de la marche, jusqu’à la prochaine intersection.', k: 'Une barre = pas de stationnement, arrêt possible.', src: ['i4'] },
{ id: 'c1003', l: 10, sc: { t: 'vue', route: 'ville', vit: 25, signes: [{ c: 'B6d', z: 8 }] }, q: 'Je veux m’arrêter juste après ce panneau, à droite, pour déposer un passager :', a: [
  ['c’est interdit', 1, 'La croix rouge interdit à la fois l’arrêt et le stationnement.'],
  ['c’est autorisé si je reste au volant', 0, 'Rester au volant en fait un arrêt, et l’arrêt est justement interdit ici.'],
  ['c’est autorisé avec les feux de détresse', 0, 'Les feux de détresse ne donnent aucun droit.']],
  r: 'Ce panneau interdit l’arrêt et le stationnement, de son côté, jusqu’à la prochaine intersection.', k: 'Croix = ni arrêt, ni stationnement.', src: ['i4'] },
{ id: 'c1004', l: 10, sc: { t: 'rue', passage: 260, cote: [225, 260, '3 m'], v: [{ id: 'vous', x: 203, y: 197, lab: -24 }], perso: [[278, 226]] }, q: 'Je stationne 3 mètres avant ce passage piéton, sans emplacement tracé au sol :', a: [
  ['c’est interdit', 1, 'Il faut laisser au moins 5 m libres avant le passage.'],
  ['je peux masquer un piéton aux autres conducteurs', 1, 'C’est la raison de la règle : ma voiture cache celui qui s’apprête à traverser.'],
  ['c’est autorisé, car je ne suis pas sur le passage', 0, 'Les 5 mètres situés avant le passage sont protégés aussi.']],
  r: 'Hors emplacements matérialisés, l’arrêt et le stationnement d’une voiture sont très gênants à moins de 5 m en amont d’un passage piéton.', k: '5 mètres libres avant un passage piéton.', src: ['R41711', 'stat'] },
{ id: 'c1005', l: 10, sc: { t: 'rue', jaune: [120, 330], v: [{ x: 60, y: 197, c: 'gris' }] }, q: 'La bordure du trottoir porte une ligne jaune continue. Le long de cette ligne :', a: [
  ['l’arrêt est interdit', 1, 'La ligne continue interdit de s’arrêter, même un instant.'],
  ['le stationnement est interdit', 1, 'Interdire l’arrêt, c’est aussi interdire le stationnement.'],
  ['je peux m’arrêter pour décharger un colis', 0, 'Ce serait possible avec une ligne jaune discontinue, qui n’interdit que le stationnement.']],
  r: 'Ligne jaune discontinue : stationnement interdit. Ligne jaune continue : arrêt et stationnement interdits.', k: 'Jaune continu = rien du tout. Jaune discontinu = arrêt possible.', src: ['i7', 'i4'] },
{ id: 'c1006', l: 10, sc: { t: 'rue', sensUnique: 1, v: [{ id: 'vous', x: 70, y: 170 }, { x: 250, y: 83, c: 'vert' }, { x: 330, y: 197, c: 'rouge' }] }, q: 'Dans cette rue à sens unique en agglomération, sans autre signalisation, je peux stationner :', a: [
  ['du côté droit', 1, 'C’est possible à double sens comme à sens unique.'],
  ['du côté gauche', 1, 'À sens unique, les deux côtés sont permis, si la largeur le permet et que rien ne l’interdit.'],
  ['en double file', 0, 'C’est un stationnement gênant, même pour quelques minutes.']],
  r: 'En agglomération : côté droit si la chaussée est à double sens, côté droit ou gauche si elle est à sens unique.', k: 'Sens unique : les deux côtés. Double sens : à droite.', src: ['stat'] },
{ id: 'c1007', l: 10, fixe: 1, sc: { t: 'rue', places: [[150, 230, 'b'], [230, 310, 'b']], v: [{ x: 190, y: 198, c: 'jaune' }] }, q: 'Sauf règle locale plus stricte, le stationnement au même endroit devient abusif au-delà de :', a: [
  ['24 heures', 0, 'Une commune peut fixer une durée plus courte, mais ce n’est pas la règle générale.'],
  ['7 jours', 1, 'Au-delà de 7 jours sans bouger, le stationnement est considéré comme abusif.'],
  ['30 jours', 0, 'À ce stade, le véhicule est en infraction depuis longtemps.']],
  r: 'Est abusif le stationnement ininterrompu au même point de la voie publique pendant plus de 7 jours, ou plus que la durée fixée localement.', k: 'Une semaine au maximum au même endroit.', src: ['stat'] },
{ id: 'c1008', l: 10, sc: { t: 'rue', v: [{ x: 130, y: 199, c: 'gris' }, { x: 200, y: 199, c: 'rouge' }, { x: 270, y: 199, c: 'vert' }, { id: 'vous', x: 200, y: 166, clig: '2', lab: -24 }] }, q: 'Je laisse ma voiture en double file, feux de détresse allumés, pour une course de deux minutes :', a: [
  ['c’est un stationnement gênant', 1, 'La double file est gênante quelle que soit la durée.'],
  ['ma voiture peut être mise en fourrière', 1, 'En mon absence, l’immobilisation et la mise en fourrière peuvent être prescrites.'],
  ['c’est toléré grâce aux feux de détresse', 0, 'Ils servent à prévenir d’un danger, pas à autoriser un stationnement.']],
  r: 'L’arrêt et le stationnement en double file d’une voiture sont considérés comme gênants.', k: 'Les feux de détresse n’autorisent rien.', src: ['stat'] },
];

/** Dix questions couvrant les dix leçons, posées le premier jour. */
export const DIAGNOSTIC = ['c101', 'c206', 'c301', 'c403', 'c501', 'c601', 'c702', 'c802', 'c903', 'c1002'];
