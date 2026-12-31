# thermo-revision

Site web statique de révision de **thermodynamique et de mécanique (L2 – CY Cergy Paris Université)**.

## Contenu

### Thermodynamique

- **Cours complet des 5 chapitres** (`chapitre1.html` à `chapitre5.html`) : description des systèmes thermodynamiques, premier principe, entropie et deuxième principe, machines thermiques, changements d'état des corps purs.
- **Démonstrations détaillées pas à pas** : hypothèses → étapes numérotées → résultat encadré → pièges classiques.
- **7 schémas interactifs** : gaz parfait microscopique, travail des forces de pression, Laplace vs isotherme, contact thermique, cycle de Carnot, diagramme de phase \((P,T)\), théorème des moments.
- **46 questions de quiz** et **78 flashcards** issues des questions de cours et de leurs corrigés.

### Mécanique

- **Page `mecanique.html`** : reformulation pédagogique des **six CM fournis**, sans recopie mot à mot des scans. Les résultats et les notations sont conservés, avec des preuves express et des relations explicites entre les formules.
- **15 repères de démonstration (D1 à D15)** : les preuves essentielles restent détaillées, tandis que les preuves secondaires sont raccourcies pour privilégier la compréhension.
- **Cartes des formules et explications d'usage** : la carte du haut explique les démonstrations, une carte finale cliquable indique quelle formule utiliser dans un exercice, et des blocs « À quoi ça sert ? » précisent l'utilité de chaque CM. Le glossaire donne le sens physique, l'unité et un exemple de chaque grandeur ; des schémas SVG légendés accompagnent le centre de masse, le champ de vitesses, l'inertie et le roulement.
- **Compréhension en trois passes pour chaque CM** : intuition physique → démonstration cachée puis refaite → rappel actif avec quiz et flashcards, puis répétition espacée à J+1, J+3 et J+7.
- **36 questions de quiz de mécanique** (6 par CM) avec explications et liens vers les démonstrations.
- **36 flashcards de mécanique** (6 par CM) centrées sur le sens physique, la méthode et les pièges.
- **2 schémas interactifs** (`assets/js/meca-widgets.js`) : champ de vitesses \(\vec v_P=\vec v_O+\vec\Omega\wedge\vec{OP}\) et roue motorisée avec condition \(f_s\leq\mu N\).
- Les passages manuscrits illisibles ou absents des scans sont **signalés** plutôt que reconstitués sans source. Les trois TD de mécanique fournis ne sont pas encore intégrés.

### Quiz, flashcards et progression

- Les pages `quiz.html` et `flashcards.html` proposent un **sélecteur Thermodynamique / Mécanique** et un sélecteur de chapitre ou de CM.
- Les anciens liens `#chap1`…`#chap5` restent valides ; les liens de mécanique utilisent `#meca`, `#meca-cm1`…`#meca-cm6`.
- Les scores et sessions sont sauvegardés dans le navigateur (localStorage), avec des clés distinctes `meca-cm1`…`meca-cm6` pour ne pas écraser la progression de thermodynamique. L'accueil affiche aussi le nombre de CM de mécanique avec quiz ou session de flashcards terminée.
- La page d'accueil présente les **méthodes de révision** : rappel actif, démonstrations refaites, répétition espacée, schémas interactifs, Feynman et entrelacement.

## Utilisation

Site 100 % statique (HTML/CSS/JS) ; les formules mathématiques sont rendues avec **KaTeX** (chargé depuis un CDN, connexion internet requise pour l'affichage des formules).

- En local : ouvrir `index.html` dans un navigateur.
- En ligne : activer **GitHub Pages** sur ce dépôt (Settings → Pages → Deploy from branch `main`).

## Structure

```
index.html                 Accueil : méthodes, progression, thermodynamique et mécanique
chapitre1..5.html          Cours et démonstrations de thermodynamique
mecanique.html             Reformulation des 6 CM, carte des formules, schémas, D1 à D15 et passes de compréhension
quiz.html                  Quiz des deux matières avec sélecteur de matière
flashcards.html            Flashcards des deux matières avec sélecteur de matière
assets/css/style.css       Mise en forme commune
assets/js/common.js        Progression (localStorage), rendu KaTeX, navigation
assets/js/widgets.js       Schémas interactifs de thermodynamique
assets/js/meca-widgets.js  Schémas interactifs de mécanique
assets/js/quiz-data.js     Banque de quiz de thermodynamique
assets/js/meca-quiz-data.js Banque de quiz de mécanique
assets/js/cards-data.js    Banque de flashcards de thermodynamique
assets/js/meca-cards-data.js Banque de flashcards de mécanique
assets/js/quiz.js          Moteur de quiz des deux matières
assets/js/cards.js         Moteur de flashcards des deux matières
```

## Sources

- Thermodynamique : documents de cours L2 (C. Pinettes, CY Cergy Paris Université) — plan de cours, fiches de figures, questions de cours et corrigés, TD.
- Mécanique : six CM manuscrits fournis (`CM1_6-11-2026.pdf`, `CM1_17-11-2026.pdf`, `CM3_19-11-2026.pdf`, `CM4_24-11-2026.pdf`, `CM5_26-11-2026.pdf`, `CM6_1-12-2026.pdf`). La reformulation conserve les démonstrations et signale les limites de lisibilité des scans.
