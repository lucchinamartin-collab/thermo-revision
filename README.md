# thermo-revision

Site web statique de révision de **thermodynamique (L2 – CY Cergy Paris Université)**.

## Contenu

- **Cours complet des 5 chapitres** (`chapitre1.html` à `chapitre5.html`) : description des systèmes thermodynamiques, premier principe, entropie et deuxième principe, machines thermiques, changements d'état des corps purs.
- **Toutes les démonstrations de cours détaillées pas à pas**, organisées à partir des questions de cours : hypothèses → étapes numérotées → résultat encadré → pièges classiques.
- **7 schémas interactifs** (SVG/canvas, JavaScript sans dépendance) : gaz parfait microscopique avec piston, travail des forces de pression, Laplace vs isotherme, bilan d'entropie de deux corps en contact, cycle de Carnot (moteur/frigo/PAC), diagramme de phase \((P,T)\) manipulable, théorème des moments sur un mélange diphasé.
- **46 questions de quiz auto-corrigés** (`quiz.html`) avec explication renvoyant aux démonstrations, construites à partir des questions de cours et de leurs corrigés.
- **78 flashcards recto-verso** (`flashcards.html`) issues des corrigés du cours.
- **Suivi de progression** sauvegardé dans le navigateur (localStorage) : chapitres lus, meilleurs scores de quiz, sessions de flashcards.
- **Méthodes de révision** présentées sur la page d'accueil : rappel actif, refaire les démonstrations, répétition espacée, schémas interactifs, méthode Feynman, entrelacement.

## Utilisation

Site 100 % statique (HTML/CSS/JS) ; les formules mathématiques sont rendues avec **KaTeX** (chargé depuis un CDN, connexion internet requise pour l'affichage des formules).

- En local : ouvrir `index.html` dans un navigateur.
- En ligne : activer **GitHub Pages** sur ce dépôt (Settings → Pages → Deploy from branch `main`).

## Structure

```
index.html            Accueil : méthodes de révision, progression, plan du cours
chapitre1..5.html     Cours et démonstrations de chaque chapitre
quiz.html             Quiz auto-corrigés
flashcards.html       Flashcards
assets/css/style.css  Mise en forme
assets/js/common.js   Progression (localStorage), rendu KaTeX, navigation
assets/js/widgets.js  Schémas interactifs
assets/js/quiz*.js    Moteur et données des quiz
assets/js/cards*.js   Moteur et données des flashcards
```

## Sources

Documents de cours de thermodynamique L2 (C. Pinettes, CY Cergy Paris Université) : plan de cours, fiches de figures, questions de cours et corrigés, TD. Le contenu rédactionnel des démonstrations est aligné sur ce plan et ces questions de cours.
