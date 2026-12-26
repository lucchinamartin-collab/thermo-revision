# thermo-revision

Site web statique de révision de **thermodynamique et de mécanique (L2 – CY Cergy Paris Université)**.

## Contenu

### Thermodynamique

- **Cours complet des 5 chapitres** (`chapitre1.html` à `chapitre5.html`) : description des systèmes thermodynamiques, premier principe, entropie et deuxième principe, machines thermiques, changements d'état des corps purs.
- **Toutes les démonstrations de cours détaillées pas à pas**, organisées à partir des questions de cours : hypothèses → étapes numérotées → résultat encadré → pièges classiques.
- **7 schémas interactifs** (SVG/canvas, JavaScript sans dépendance) : gaz parfait microscopique avec piston, travail des forces de pression, Laplace vs isotherme, bilan d'entropie de deux corps en contact, cycle de Carnot (moteur/frigo/PAC), diagramme de phase \((P,T)\) manipulable, théorème des moments sur un mélange diphasé.
- **46 questions de quiz auto-corrigés** (`quiz.html`) avec explication renvoyant aux démonstrations, construites à partir des questions de cours et de leurs corrigés.
- **78 flashcards recto-verso** (`flashcards.html`) issues des corrigés du cours.

### Mécanique

- **Page `mecanique.html`** : transcription nettoyée et structurée des **six CM fournis** sur la mécanique du corps rigide.
- **15 démonstrations importantes repérées (D1 à D15)** : quantité de mouvement et centre de masse, moment cinétique, condition de rigidité, forces équivalentes, poids au centre de masse, champ de vitesses et Varignon, Koenig I et II, \(L_\Delta=I_\Delta\omega\), moment d'inertie du cylindre, équation de rotation, énergie de rotation, Steiner, théorème du moment cinétique dans \(R^*\), roue motorisée.
- **2 schémas interactifs** (`assets/js/meca-widgets.js`) : champ de vitesses \(\vec v_P=\vec v_O+\vec\Omega\wedge\vec{OP}\) et roue motorisée avec condition de non-glissement \(f_s\leq\mu N\).
- Les passages manuscrits illisibles ou absents des scans sont **signalés** dans la page plutôt que reconstitués sans source. Les trois TD de mécanique fournis ne sont pas encore intégrés.

### Transversal

- **Suivi de progression** sauvegardé dans le navigateur (localStorage) : chapitres de thermodynamique lus, meilleurs scores de quiz, sessions de flashcards et page de mécanique marquée comme révisée.
- **Méthodes de révision** présentées sur la page d'accueil : rappel actif, refaire les démonstrations, répétition espacée, schémas interactifs, méthode Feynman, entrelacement.

## Utilisation

Site 100 % statique (HTML/CSS/JS) ; les formules mathématiques sont rendues avec **KaTeX** (chargé depuis un CDN, connexion internet requise pour l'affichage des formules).

- En local : ouvrir `index.html` dans un navigateur.
- En ligne : activer **GitHub Pages** sur ce dépôt (Settings → Pages → Deploy from branch `main`).

## Structure

```
index.html                 Accueil : méthodes, progression, thermodynamique et mécanique
chapitre1..5.html          Cours et démonstrations de thermodynamique
mecanique.html             Transcription des 6 CM et démonstrations D1 à D15
quiz.html                  Quiz auto-corrigés de thermodynamique
flashcards.html            Flashcards de thermodynamique
assets/css/style.css       Mise en forme commune
assets/js/common.js        Progression (localStorage), rendu KaTeX, navigation
assets/js/widgets.js       Schémas interactifs de thermodynamique
assets/js/meca-widgets.js  Schémas interactifs de mécanique
assets/js/quiz*.js         Moteur et données des quiz
assets/js/cards*.js        Moteur et données des flashcards
```

## Sources

- Thermodynamique : documents de cours L2 (C. Pinettes, CY Cergy Paris Université) — plan de cours, fiches de figures, questions de cours et corrigés, TD.
- Mécanique : six CM manuscrits fournis (`CM1_6-11-2026.pdf`, `CM1_17-11-2026.pdf`, `CM3_19-11-2026.pdf`, `CM4_24-11-2026.pdf`, `CM5_26-11-2026.pdf`, `CM6_1-12-2026.pdf`). La transcription harmonise les notations et signale les limites de lisibilité des scans.
