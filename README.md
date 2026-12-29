# La Route

Entraînement au code de la route français (permis B) : leçons illustrées, questions corrigées, révision espacée des erreurs, séries chronométrées. Fonctionne hors ligne une fois installée sur l'écran d'accueil.

- Contenus originaux. Chaque règle cite sa source officielle, vérifiée le 29 décembre 2026.
- Aucune donnée personnelle n'est envoyée : la progression reste dans le navigateur.
- Projet non officiel, sans garantie de résultat à l'examen.
- Police Overpass, licence SIL OFL (`fonts/OFL.txt`).

## Organisation

- `js/questions.js`, `js/lecons.js`, `js/sources.js` : contenus
- `js/scenes.js`, `js/signs.js` : dessins (SVG)
- `js/engine.js` : progression et révisions
- `js/app.js`, `app.css` : interface
- `sw.js` : mode hors ligne ; changer `VERSION` à chaque publication

Aucune compilation. Pour essayer : `python3 -m http.server`, puis ouvrir la page.
