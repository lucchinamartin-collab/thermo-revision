const QUIZ = {
  1: [
    {
      q: "Quelles sont les hypothèses du modèle du gaz parfait ?",
      choices: [
        "Particules ponctuelles, sans interaction à distance hors chocs, chocs élastiques",
        "Particules avec interactions attractives fortes et chocs inélastiques",
        "Particules de volume propre non négligeable, sans choc sur les parois",
        "Particules ponctuelles en interaction permanente à distance"
      ],
      answer: 0,
      explain: "GP = particules ponctuelles (volume propre négligeable), aucune interaction à distance (pas d'énergie potentielle d'interaction), chocs élastiques. Demo 1 du chapitre 1."
    },
    {
      q: "Dans quel domaine de pression l'équation \\(PV = nRT\\) est-elle valable pour un gaz réel ?",
      choices: [
        "Aux hautes pressions, quand les molécules sont serrées",
        "Aux basses pressions : pour tous les gaz, \\(PV/(nT) \\to R\\) quand \\(P \\to 0\\)",
        "Uniquement au voisinage de la liquéfaction",
        "Uniquement pour les gaz monoatomiques"
      ],
      answer: 1,
      explain: "Aux basses pressions les molécules sont loin les unes des autres : interactions et volume propre négligeables. C'est la limite \\(P \\to 0\\) qui définit le gaz parfait."
    },
    {
      q: "Quelle relation lie la température cinétique à la vitesse quadratique moyenne ?",
      choices: [
        "\\(\\tfrac12 m v_{quad}^2 = \\tfrac12 k_B T\\)",
        "\\(\\tfrac12 m v_{quad}^2 = k_B T\\)",
        "\\(\\tfrac12 m v_{quad}^2 = \\tfrac32 k_B T\\)",
        "\\(\\tfrac12 m v_{quad}^2 = 3 k_B T\\)"
      ],
      answer: 2,
      explain: "L'énergie cinétique moyenne de translation vaut \\(\\tfrac32 k_B T\\) (3 degrés de liberté × \\(\\tfrac12 k_B T\\), équipartition). Donc \\(v_{quad} = \\sqrt{3RT/M}\\)."
    },
    {
      q: "Ordre de grandeur de la vitesse quadratique moyenne du diazote (\\(M = 28\\) g/mol) à 300 K ?",
      choices: ["\\(\\approx 5\\) m/s", "\\(\\approx 50\\) m/s", "\\(\\approx 500\\) m/s", "\\(\\approx 50\\,000\\) m/s"],
      answer: 2,
      explain: "\\(v_{quad} = \\sqrt{3RT/M} = \\sqrt{3 \\times 8{,}314 \\times 300 / 0{,}028} \\approx 5{,}2\\times10^2\\) m/s. À retenir : quelques centaines de m/s à température ambiante."
    },
    {
      q: "Pour un gaz parfait, la densité de particules \\(n^*\\) et la masse volumique \\(\\rho\\) valent :",
      choices: [
        "\\(n^* = P/(k_B T)\\) et \\(\\rho = MP/(RT)\\)",
        "\\(n^* = k_B T/P\\) et \\(\\rho = RT/(MP)\\)",
        "\\(n^* = nRT/P\\) et \\(\\rho = MRT/P\\)",
        "\\(n^* = P V/(k_B T)\\) et \\(\\rho = M P V/(RT)\\)"
      ],
      answer: 0,
      explain: "De \\(PV = Nk_BT\\) on tire \\(n^* = N/V = P/(k_BT)\\) ; avec \\(m_{tot} = nM\\), \\(\\rho = nM/V = MP/(RT)\\). Demo 4 du chapitre 1."
    },
    {
      q: "Dans l'équation de Van der Waals \\(\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT\\), que représentent \\(a\\) et \\(b\\) ?",
      choices: [
        "\\(a\\) : volume propre des molécules ; \\(b\\) : interactions attractives",
        "\\(a\\) : interactions attractives (pression interne) ; \\(b\\) : covolume (volume propre des molécules)",
        "\\(a\\) et \\(b\\) : deux constantes sans interprétation microscopique",
        "\\(a\\) : masse molaire ; \\(b\\) : température critique"
      ],
      answer: 1,
      explain: "\\(a\\) traduit les attractions intermoléculaires qui diminuent la pression sur les parois (terme de pression interne \\(an^2/V^2\\)) ; \\(b\\) est le covolume, le volume propre soustrait au volume disponible."
    },
    {
      q: "Deux compartiments contiennent des gaz à \\(P_1, T_1\\) et \\(P_2, T_2\\). La pression et la température du système {2 gaz} valent :",
      choices: [
        "\\(P_1 + P_2\\) et \\(T_1 + T_2\\)",
        "\\(P_1 + P_2\\) et \\((T_1+T_2)/2\\)",
        "Rien de simple : \\(P\\) et \\(T\\) sont intensives et locales, elles ne s'additionnent pas et ne sont même pas définies si \\(P_1 \\neq P_2\\) ou \\(T_1 \\neq T_2\\)",
        "\\((P_1+P_2)/2\\) et \\((T_1+T_2)/2\\)"
      ],
      answer: 2,
      explain: "Grandeurs intensives : elles ne s'additionnent pas en réunissant deux systèmes. Grandeurs locales : si les valeurs diffèrent d'un compartiment à l'autre, elles ne sont pas définies pour le système global hors équilibre."
    },
    {
      q: "Que valent \\(T\\) et \\(P\\) dans les CNTP, en unités SI ?",
      choices: [
        "\\(T = 273{,}15\\) K et \\(P = 1{,}013\\times10^5\\) Pa",
        "\\(T = 298\\) K et \\(P = 10^5\\) Pa",
        "\\(T = 273{,}15\\) K et \\(P = 611\\) Pa",
        "\\(T = 373\\) K et \\(P = 1{,}013\\times10^5\\) Pa"
      ],
      answer: 0,
      explain: "CNTP : \\(0\\ ^\\circ\\text{C} = 273{,}15\\) K et 1 atm = 1,013×10⁵ Pa. Une mole de GP y occupe ≈ 22,4 L. (611 Pa = point triple de l'eau, piège classique.)"
    }
  ],
  2: [
    {
      q: "Pour un système fermé macroscopiquement au repos, le premier principe s'écrit :",
      choices: [
        "\\(\\Delta U = W - Q\\)",
        "\\(\\Delta U = W + Q\\), avec \\(W\\) et \\(Q\\) reçus par le système",
        "\\(\\Delta U = Q\\) uniquement",
        "\\(U = W + Q\\)"
      ],
      answer: 1,
      explain: "Conservation de l'énergie : la variation d'énergie interne égale l'énergie totale reçue (travail + transfert thermique), en convention « reçu positif »."
    },
    {
      q: "Pourquoi écrit-on \\(W\\) et \\(Q\\) et non \\(\\Delta W\\) et \\(\\Delta Q\\) ?",
      choices: [
        "Parce que \\(W\\) et \\(Q\\) sont des fonctions d'état",
        "Parce que \\(W\\) et \\(Q\\) sont des grandeurs d'échange qui dépendent du chemin suivi, pas des fonctions d'état",
        "Parce que \\(W\\) et \\(Q\\) sont toujours nulles",
        "Parce que \\(W\\) et \\(Q\\) ne se mesurent pas en joules"
      ],
      answer: 1,
      explain: "Seules les fonctions d'état (\\(U, H, S\\)…) ont des variations \\(\\Delta\\) indépendantes du chemin. \\(W\\) et \\(Q\\) décrivent des transferts pendant la transformation : elles dépendent du chemin, d'où les notations \\(\\delta W\\), \\(\\delta Q\\)."
    },
    {
      q: "L'expression élémentaire du travail des forces de pression reçu par un gaz est :",
      choices: [
        "\\(\\delta W = +P_{ext}\\,dV\\)",
        "\\(\\delta W = -P_{ext}\\,dV\\)",
        "\\(\\delta W = -P\\,dT\\)",
        "\\(\\delta W = P_{ext}\\,dT\\)"
      ],
      answer: 1,
      explain: "Force pressante \\(P_{ext}S\\) sur le piston, déplacement \\(dx\\), \\(dV = -S\\,dx\\) : \\(\\delta W = -P_{ext}\\,dV\\). Compression (\\(dV<0\\)) ⇒ \\(W>0\\) reçu par le gaz. Demo 1 du chapitre 2."
    },
    {
      q: "Pour une transformation monobare avec \\(P_i = P_f = P_{ext}\\), le premier principe devient :",
      choices: [
        "\\(\\Delta U = Q\\)",
        "\\(\\Delta H = Q\\) avec \\(H = U + PV\\)",
        "\\(\\Delta H = W\\)",
        "\\(\\Delta S = Q/T\\)"
      ],
      answer: 1,
      explain: "\\(\\Delta H = \\Delta U + \\Delta(PV) = W + Q + P\\Delta V\\) et \\(W = -P_{ext}\\Delta V = -P\\Delta V\\) : les termes de travail s'annulent, il reste \\(\\Delta H = Q\\). Demo 3 du chapitre 2."
    },
    {
      q: "La relation de Mayer pour un gaz parfait est :",
      choices: [
        "\\(C_P - C_V = nR\\)",
        "\\(C_P + C_V = nR\\)",
        "\\(C_P - C_V = R\\) quelle que soit la quantité",
        "\\(C_P = C_V\\)"
      ],
      answer: 0,
      explain: "\\(H = U + nRT\\) pour un GP, en dérivant : \\(C_P = C_V + nR\\). On en déduit \\(C_V = nR/(\\gamma-1)\\) et \\(C_P = \\gamma nR/(\\gamma-1)\\). Demo 5 du chapitre 2."
    },
    {
      q: "Pour un gaz parfait diatomique (vibration non excitée), \\(C_V\\) et \\(\\gamma\\) valent :",
      choices: [
        "\\(C_V = \\tfrac32 nR\\), \\(\\gamma = 5/3\\)",
        "\\(C_V = \\tfrac52 nR\\), \\(\\gamma = 7/5 = 1{,}4\\)",
        "\\(C_V = \\tfrac72 nR\\), \\(\\gamma = 9/7\\)",
        "\\(C_V = nR\\), \\(\\gamma = 2\\)"
      ],
      answer: 1,
      explain: "5 degrés de liberté (3 translations + 2 rotations) : \\(U = \\tfrac52 nRT\\), \\(C_V = \\tfrac52 nR\\), \\(C_P = \\tfrac72 nR\\), \\(\\gamma = 7/5\\). Monoatomique : 3 degrés de liberté, \\(\\gamma = 5/3\\)."
    },
    {
      q: "Quelles sont les hypothèses de la loi de Laplace \\(PV^\\gamma = \\text{cste}\\) ?",
      choices: [
        "Gaz parfait, transformation isotherme réversible",
        "Gaz parfait, transformation adiabatique et réversible, \\(C_V\\) constant",
        "Tout fluide, transformation adiabatique quelle qu'elle soit",
        "Gaz parfait, transformation monobare irréversible"
      ],
      answer: 1,
      explain: "Il faut \\(Q = 0\\) (adiabatique) ET \\(\\delta W = -P\\,dV\\) avec \\(P\\) du gaz (réversible), plus \\(C_V\\) constant. Une adiabatique irréversible ne vérifie pas Laplace. Demo 6 du chapitre 2."
    },
    {
      q: "Pour une phase condensée idéale (sans changement d'état), le transfert thermique s'écrit :",
      choices: [
        "\\(Q = mc\\,\\Delta T\\) quelle que soit la transformation, car \\(c_P \\approx c_V = c\\)",
        "\\(Q = nC_V\\,\\Delta T\\) uniquement en isochore",
        "\\(Q = 0\\) car le volume est constant",
        "\\(Q = mL\\)"
      ],
      answer: 0,
      explain: "Phase condensée incompressible : \\(V\\) ne varie pas, \\(c_P \\approx c_V = c\\), donc \\(\\delta Q = mc\\,dT\\) sur n'importe quel chemin. \\(c_{eau} = 4180\\) J·K⁻¹·kg⁻¹. Attention : faux pour les gaz et lors d'un changement d'état."
    },
    {
      q: "« Pour augmenter la température d'un corps, il faut lui fournir un transfert thermique. » Cette affirmation est :",
      choices: [
        "Vraie, c'est la définition de la température",
        "Fausse : un travail peut aussi échauffer un corps, ex. compression adiabatique d'un GP : \\(\\Delta U = C_V\\Delta T = W > 0\\)",
        "Vraie uniquement pour les gaz parfaits",
        "Fausse : la température ne peut jamais augmenter"
      ],
      answer: 1,
      explain: "Température et chaleur sont deux notions différentes : le travail des forces de pression (ou de frottement) augmente \\(U\\) donc \\(T\\), sans aucun transfert thermique."
    },
    {
      q: "Un thermostat est un système :",
      choices: [
        "À capacité thermique nulle",
        "Maintenu à température constante, de capacité thermique infinie (\\(C \\to \\infty\\))",
        "Toujours à 0 °C",
        "Qui ne peut que céder de la chaleur"
      ],
      answer: 1,
      explain: "\\(C \\to \\infty\\) implique \\(\\Delta T = Q/C \\to 0\\) : sa température reste fixe quel que soit l'échange. Réalisation : grand bain d'eau thermostaté, air d'une pièce, bain de glace fondante."
    }
  ],
  3: [
    {
      q: "Le deuxième principe pour un système fermé s'écrit :",
      choices: [
        "\\(\\Delta S = S_{éch} + S_{créée}\\) avec \\(S_{créée} \\geq 0\\), nulle si et seulement si réversible",
        "\\(\\Delta S = Q/T\\) toujours",
        "\\(\\Delta S \\leq 0\\) pour tout système isolé",
        "\\(S_{créée} = 0\\) pour toute transformation réelle"
      ],
      answer: 0,
      explain: "L'entropie varie par échange \\(S_{éch}\\) et par création interne due aux irréversibilités, avec \\(S_{créée} \\geq 0\\). L'égalité \\(S_{créée} = 0\\) caractérise la réversibilité."
    },
    {
      q: "L'entropie échangée lors d'un transfert \\(Q\\) reçu d'un thermostat à \\(T_{ext}\\) vaut :",
      choices: [
        "\\(S_{éch} = Q \\times T_{ext}\\)",
        "\\(S_{éch} = Q/T_{ext}\\)",
        "\\(S_{éch} = -Q/T_{ext}\\)",
        "\\(S_{éch} = 0\\) dans tous les cas"
      ],
      answer: 1,
      explain: "\\(S_{éch} = Q/T_{ext}\\) avec \\(Q\\) reçu (algébrique) : si le système cède de la chaleur (\\(Q<0\\)), \\(S_{éch}<0\\). Avec plusieurs sources : \\(S_{éch} = \\sum_i Q_i/T_i\\)."
    },
    {
      q: "L'entropie d'un gaz parfait en fonction de \\(T\\) et \\(V\\) s'écrit (à constante près) :",
      choices: [
        "\\(S = nC_{V,m}\\ln T + nR\\ln V + \\text{cste}\\)",
        "\\(S = nC_{P,m}\\ln T + nR\\ln V + \\text{cste}\\)",
        "\\(S = nC_{V,m} T + nR V + \\text{cste}\\)",
        "\\(S = mc\\ln T + \\text{cste}\\)"
      ],
      answer: 0,
      explain: "De \\(dS = dU/T + (P/T)dV\\) avec \\(dU = nC_{V,m}dT\\) et \\(P/T = nR/V\\), on intègre : \\(S = nC_{V,m}\\ln T + nR\\ln V + S_0\\). Demo 2 du chapitre 3. La dernière proposition est le cas d'une phase condensée."
    },
    {
      q: "Pour une phase condensée de masse \\(m\\) et capacité massique \\(c\\) constante, \\(\\Delta S\\) entre \\(T_i\\) et \\(T_f\\) vaut :",
      choices: [
        "\\(mc\\,(T_f - T_i)\\)",
        "\\(mc\\ln(T_f/T_i)\\)",
        "\\(mc\\ln(T_i/T_f)\\)",
        "\\(nR\\ln(V_f/V_i)\\)"
      ],
      answer: 1,
      explain: "\\(dS = mc\\,dT/T\\) (phase condensée incompressible), donc \\(\\Delta S = mc\\ln(T_f/T_i)\\), avec les températures en kelvins. Demo 3 du chapitre 3."
    },
    {
      q: "Deux corps identiques (\\(m\\), \\(c\\)) à \\(T_1\\) et \\(T_2\\) sont mis en contact dans une enceinte calorifugée. L'entropie créée vaut :",
      choices: [
        "\\(S_{créée} = 0\\) car le système est isolé",
        "\\(S_{créée} = mc\\ln\\!\\left(T_f^2/(T_1T_2)\\right) > 0\\) avec \\(T_f = (T_1+T_2)/2\\)",
        "\\(S_{créée} = mc(T_f - T_1) + mc(T_f - T_2) = 0\\)",
        "\\(S_{créée} = Q/T_{ext}\\)"
      ],
      answer: 1,
      explain: "Système isolé : \\(S_{éch} = 0\\) donc \\(S_{créée} = \\Delta S_1 + \\Delta S_2 = mc\\ln(T_f/T_1) + mc\\ln(T_f/T_2) = mc\\ln(T_f^2/T_1T_2)\\). Moyenne arithmétique > géométrique ⇒ \\(S_{créée} > 0\\) : irréversible. Demo 4 du chapitre 3."
    },
    {
      q: "Lors de la détente de Joule–Gay-Lussac d'un gaz parfait dans le vide (enceinte rigide calorifugée) :",
      choices: [
        "\\(\\Delta U = 0\\), \\(T_f = T_i\\) et \\(\\Delta S = S_{créée} = nR\\ln(V_f/V_i) > 0\\)",
        "\\(\\Delta U = 0\\) et \\(\\Delta S = 0\\) car adiabatique",
        "\\(T_f < T_i\\) car le gaz se détend",
        "\\(\\Delta S = Q/T = 0\\) car \\(Q = 0\\)"
      ],
      answer: 0,
      explain: "\\(W = Q = 0\\) donc \\(\\Delta U = 0\\) et \\(T_f = T_i\\) pour un GP. \\(S\\) fonction d'état : on calcule \\(\\Delta S\\) sur une isotherme réversible imaginaire : \\(nR\\ln(V_f/V_i) > 0\\). Adiabatique ⇒ \\(S_{éch} = 0\\) ⇒ tout est créé. Demo 5 du chapitre 3."
    },
    {
      q: "L'interprétation statistique de l'entropie est :",
      choices: [
        "\\(S = k_B\\ln\\Omega\\), \\(\\Omega\\) = nombre de microétats compatibles avec l'état macroscopique",
        "\\(S = k_B T\\)",
        "\\(S = nRT\\)",
        "\\(S = \\tfrac12 m v^2\\)"
      ],
      answer: 0,
      explain: "Boltzmann : \\(S = k_B\\ln\\Omega\\). Le 2nd principe = évolution vers les macroétats les plus probables (plus grand \\(\\Omega\\)). Application : détente dans le vide, \\(\\Omega_f/\\Omega_i = (V_f/V_i)^N\\) ⇒ \\(\\Delta S = nR\\ln(V_f/V_i)\\)."
    },
    {
      q: "« L'entropie d'un système fermé ne peut que croître. » Cette affirmation est :",
      choices: [
        "Toujours vraie",
        "Fausse en général : vraie seulement pour un système calorifugé (\\(S_{éch}=0\\)) en transformation irréversible ; sinon \\(\\Delta S = S_{éch} + S_{créée}\\) peut être négatif",
        "Toujours fausse",
        "Vraie uniquement pour les gaz parfaits"
      ],
      answer: 1,
      explain: "Contre-exemple : compression isotherme réversible d'un GP, \\(S_{éch} = Q/T_0 < 0\\) et \\(S_{créée} = 0\\), donc \\(\\Delta S < 0\\). La croissance systématique ne vaut que pour le système isolé (ou l'univers)."
    },
    {
      q: "Laquelle de ces situations n'est PAS une cause d'irréversibilité ?",
      choices: [
        "Des frottements",
        "Un transfert thermique à travers une différence de température finie",
        "Une transformation quasistatique sans frottement, en équilibre permanent avec l'extérieur",
        "Une détente brutale dans le vide"
      ],
      answer: 2,
      explain: "C'est justement la définition d'une transformation réversible : \\(S_{créée} = 0\\). Frottements, gradients de température, détentes brutales, mélanges et réactions chimiques créent de l'entropie."
    }
  ],
  4: [
    {
      q: "Sur un cycle décrit par le fluide d'une machine thermique, le premier principe donne :",
      choices: [
        "\\(W_{cycle} + Q_{cycle} = 0\\) car \\(\\Delta U_{cycle} = 0\\)",
        "\\(W_{cycle} = Q_{cycle}\\)",
        "\\(\\Delta U_{cycle} = Q_{cycle}\\)",
        "\\(W_{cycle} = 0\\) toujours"
      ],
      answer: 0,
      explain: "Le fluide revient à son état initial : \\(\\Delta U = 0\\) (fonction d'état), donc \\(W + Q = 0\\). La machine convertit l'énergie, elle n'en crée pas."
    },
    {
      q: "Dans le diagramme de Watt \\((P,V)\\), le cycle d'un moteur ditherme réversible est parcouru :",
      choices: [
        "Dans le sens horaire : détente à haute pression, compression à basse pression, \\(W_{cycle} < 0\\) (travail fourni)",
        "Dans le sens antihoraire",
        "Peu importe le sens, \\(W\\) est toujours nul",
        "Dans le sens horaire avec \\(W_{cycle} > 0\\)"
      ],
      answer: 0,
      explain: "\\(W = -\\oint P\\,dV\\) = moins l'aire du cycle. Sens horaire : l'aire de détente (haut) dépasse celle de compression (bas) ⇒ \\(W < 0\\) en convention reçue : le fluide fournit du travail. Récepteur : sens inverse."
    },
    {
      q: "Les expressions correctes des performances des machines dithermes sont :",
      choices: [
        "Moteur : \\(r = -W/Q_C\\) ; frigo : \\(e_F = Q_F/W\\) ; PAC : \\(e_C = -Q_C/W = 1 + e_F\\)",
        "Moteur : \\(r = Q_C/W\\) ; frigo : \\(e_F = W/Q_F\\) ; PAC : \\(e_C = W/Q_C\\)",
        "Moteur : \\(r = -W/Q_F\\) ; frigo : \\(e_F = Q_C/W\\) ; PAC : \\(e_C = Q_F/W\\)",
        "Les trois ont le même rendement \\(r = W/Q\\)"
      ],
      answer: 0,
      explain: "On met toujours au numérateur ce qui est utile et au dénominateur ce qui coûte : travail fourni pour le moteur (\\(-W\\) sur \\(Q_C\\) reçue), chaleur prélevée à la source froide pour le frigo, chaleur cédée à la source chaude pour la PAC."
    },
    {
      q: "Pourquoi un moteur monotherme (une seule source à \\(T_0\\)) ne peut-il pas exister ?",
      choices: [
        "Parce que \\(Q = -T_0 S_{créée} \\leq 0\\) sur un cycle : le fluide ne peut que céder de la chaleur, donc \\(W = -Q \\geq 0\\) : il ne peut que recevoir du travail",
        "Parce que le 1er principe l'interdit",
        "Parce que \\(T_0\\) serait nulle",
        "Parce que les gaz parfaits n'existent pas"
      ],
      answer: 0,
      explain: "Cycle : \\(\\Delta S = 0 = Q/T_0 + S_{créée}\\) ⇒ \\(Q = -T_0 S_{créée} \\leq 0\\). Avec \\(W = -Q \\geq 0\\), la machine ne peut que consommer du travail. Il faut au moins deux sources pour un moteur. Demo 3 du chapitre 4."
    },
    {
      q: "L'inégalité de Clausius pour un cycle ditherme s'écrit :",
      choices: [
        "\\(Q_C/T_C + Q_F/T_F \\leq 0\\), avec égalité si et seulement si le cycle est réversible",
        "\\(Q_C/T_C + Q_F/T_F \\geq 0\\)",
        "\\(Q_C + Q_F \\leq 0\\)",
        "\\(Q_C/T_F + Q_F/T_C = 0\\) toujours"
      ],
      answer: 0,
      explain: "\\(\\Delta S_{cycle} = 0 = Q_C/T_C + Q_F/T_F + S_{créée}\\) avec \\(S_{créée} \\geq 0\\). L'égalité correspond à \\(S_{créée} = 0\\) : cycle réversible (Carnot). Demo 4 du chapitre 4."
    },
    {
      q: "Le théorème de Carnot pour un moteur ditherme entre \\(T_C\\) et \\(T_F\\) énonce :",
      choices: [
        "\\(r \\leq 1 - T_F/T_C\\), égalité pour la machine de Carnot réversible",
        "\\(r = 1\\) pour toute machine idéale",
        "\\(r \\leq T_F/T_C\\)",
        "\\(r \\geq 1 - T_F/T_C\\)"
      ],
      answer: 0,
      explain: "De Clausius, \\(Q_F \\leq -Q_C T_F/T_C\\), donc \\(r = 1 + Q_F/Q_C \\leq 1 - T_F/T_C\\). Comme \\(T_F > 0\\) K, \\(r < 1\\) toujours : un moteur rejette forcément une partie de la chaleur à la source froide. Demo 5 du chapitre 4."
    },
    {
      q: "L'efficacité maximale d'une pompe à chaleur entre \\(T_C\\) et \\(T_F\\) vaut :",
      choices: [
        "\\(e_C \\leq T_C/(T_C - T_F)\\)",
        "\\(e_C \\leq 1\\)",
        "\\(e_C = T_F/T_C\\)",
        "\\(e_C \\leq (T_C - T_F)/T_C\\)"
      ],
      answer: 0,
      explain: "Demo 6 du chapitre 4 : \\(e_C \\leq T_C/(T_C-T_F)\\) et \\(e_F \\leq T_F/(T_C-T_F)\\). Plus l'écart de température est petit, plus l'efficacité maximale est grande. Et \\(e_C = 1 + e_F > 1\\) toujours."
    },
    {
      q: "Le rendement du cycle de Beau de Rochas (moteur à essence, modèle air standard) de taux de compression \\(\\alpha\\) vaut :",
      choices: [
        "\\(r = 1 - \\alpha^{1-\\gamma}\\)",
        "\\(r = 1 - T_F/T_C\\)",
        "\\(r = \\alpha^{\\gamma-1}\\)",
        "\\(r = 1 - 1/\\alpha\\)"
      ],
      answer: 0,
      explain: "Avec \\(Q_C = C_V(T_3-T_2)\\), \\(Q_F = C_V(T_1-T_4)\\) et les adiabatiques \\(T_2 = T_1\\alpha^{\\gamma-1}\\), \\(T_3 = T_4\\alpha^{\\gamma-1}\\), on obtient \\(r = 1 - \\alpha^{1-\\gamma}\\) : le rendement croît avec le taux de compression. Demo 7 du chapitre 4."
    },
    {
      q: "« La machine de Carnot étant la plus performante, c'est celle qui fournit la plus grande puissance. » Cette affirmation est :",
      choices: [
        "Vraie",
        "Fausse : réversible donc infiniment lente, sa puissance \\(P = W_{cycle}/\\Delta t_{cycle}\\) est nulle ; en pratique il faut un compromis rendement/puissance",
        "Vraie uniquement pour les PAC",
        "Fausse car Carnot n'a pas le meilleur rendement"
      ],
      answer: 1,
      explain: "Carnot maximise le rendement (théorème de Carnot) mais une transformation réversible est infiniment lente : puissance nulle, donc inutilisable en pratique. Les machines réelles, irréversibles, ont un rendement inférieur mais une puissance non nulle."
    },
    {
      q: "Un réfrigérateur et une pompe à chaleur :",
      choices: [
        "Fonctionnent sur des principes opposés",
        "Sont toutes deux des machines dithermes réceptrices (\\(W>0\\), \\(Q_F>0\\), \\(Q_C<0\\)) ; seule l'utilisation diffère (refroidir la source froide ou chauffer la source chaude)",
        "Sont toutes deux des moteurs",
        "Ne comportent pas de fluide caloporteur"
      ],
      answer: 1,
      explain: "Mêmes signes d'échanges : le fluide prélève \\(Q_F > 0\\) à la source froide et cède \\(Q_C < 0\\) à la chaude, avec \\(W > 0\\) fourni. Frigo : on utilise \\(Q_F\\) ; PAC : on utilise \\(-Q_C\\), d'où \\(e_C = 1 + e_F\\)."
    }
  ],
  5: [
    {
      q: "Au point triple de l'eau :",
      choices: [
        "\\(T = 273{,}16\\) K et \\(P = 611\\) Pa ; les trois phases solide, liquide et vapeur coexistent",
        "\\(T = 373\\) K et \\(P = 1\\) bar",
        "\\(T = 647\\) K et \\(P = 221\\) bar",
        "\\(T = 0\\) K et \\(P = 0\\) Pa"
      ],
      answer: 0,
      explain: "Point triple de l'eau : 273,16 K (0,01 °C) et 611 Pa. Les proportions des trois phases ne sont pas fixées (piège du corrigé). Le point critique de l'eau est 647 K / 221 bar."
    },
    {
      q: "La courbe de fusion de l'eau dans le diagramme \\((P,T)\\) a une pente négative parce que :",
      choices: [
        "La glace est moins dense que l'eau liquide (\\(v_{solide} > v_{liquide}\\))",
        "L'eau est très compressible",
        "La chaleur latente de fusion est nulle",
        "Le point triple est à 100 °C"
      ],
      answer: 0,
      explain: "Par Clapeyron, \\(dP/dT = L_f/(T\\Delta v)\\) : si \\(v_{solide} > v_{liquide}\\) (la glace flotte), \\(\\Delta v < 0\\) à la fusion et la pente est négative. Conséquence : comprimer de la glace abaisse sa température de fusion (patinage)."
    },
    {
      q: "Dans le diagramme de Clapeyron \\((P,v)\\), pour \\(T < T_c\\), le palier horizontal des isothermes correspond :",
      choices: [
        "À la zone diphasée liquide–vapeur : liquéfaction à \\(T\\) et \\(P = P_{sat}(T)\\) constantes, \\(v\\) diminue de \\(v_v\\) à \\(v_l\\)",
        "À la compression du liquide",
        "Au domaine supercritique",
        "À la sublimation"
      ],
      answer: 0,
      explain: "Tant que les deux phases coexistent à l'équilibre, \\(P = P_{sat}(T)\\) est imposée : seul le titre \\(x\\) change, donc \\(v\\) varie à \\(P\\) constante (palier). Au-delà du point critique, plus de palier."
    },
    {
      q: "Le théorème des moments pour un mélange diphasé de titre \\(x\\) en vapeur donne, pour le volume massique :",
      choices: [
        "\\(v = (1-x)v_l + x v_v\\)",
        "\\(v = v_l + x v_v\\)",
        "\\(v = x v_l + (1-x) v_v\\)",
        "\\(v = v_l v_v/(v_l + v_v)\\)"
      ],
      answer: 0,
      explain: "\\(v = V/m = (m_l v_l + m_v v_v)/m = (1-x)v_l + x v_v\\) avec \\(x = m_v/m\\). Même forme pour \\(u\\), \\(h\\), \\(s\\) (grandeurs extensives additives). Demo 1 du chapitre 5."
    },
    {
      q: "La relation entre enthalpie et entropie massiques de changement d'état à la température \\(T\\) est :",
      choices: [
        "\\(L(T) = \\Delta h = T\\,\\Delta s\\)",
        "\\(\\Delta h = \\Delta s/T\\)",
        "\\(\\Delta h = T^2 \\Delta s\\)",
        "\\(\\Delta h = 0\\) car \\(T\\) est constante"
      ],
      answer: 0,
      explain: "Vaporisation réversible isotherme isobare : \\(Q = \\Delta H = mL\\) (1er principe avec \\(H\\)) et \\(\\Delta S = Q/T = mL/T\\) (2nd principe) ⇒ \\(L = T\\Delta s\\). Également : égalité des enthalpies libres \\(g = h - Ts\\) des deux phases. Demo 2 du chapitre 5."
    },
    {
      q: "Lors de la vaporisation isotherme de \\(m\\) kg de liquide pur sous \\(P_{sat}(T_0)\\), la variation d'énergie interne vaut :",
      choices: [
        "\\(\\Delta U = mL_{vap} - P_{sat}\\,\\Delta V < mL_{vap}\\)",
        "\\(\\Delta U = mL_{vap}\\) exactement",
        "\\(\\Delta U = 0\\) car \\(T\\) est constante",
        "\\(\\Delta U = P_{sat}\\,\\Delta V\\)"
      ],
      answer: 0,
      explain: "\\(\\Delta H = \\Delta U + P\\Delta V = mL_{vap}\\) donc \\(\\Delta U = mL_{vap} - P_{sat}\\Delta V\\). Une partie de l'énergie reçue sert à repousser l'extérieur (travail), pas à augmenter \\(U\\). Demo 4 du chapitre 5."
    },
    {
      q: "L'ébullition d'un liquide pur se produit lorsque :",
      choices: [
        "\\(P_{sat}(T) = P_{ext}\\) : des bulles de vapeur se forment dans toute la masse ; \\(T_{éb}\\) dépend donc de la pression extérieure",
        "À n'importe quelle température, en surface uniquement",
        "Uniquement à 100 °C quelle que soit la pression",
        "Lorsque \\(P_{ext} = 0\\)"
      ],
      answer: 0,
      explain: "Ébullition = vaporisation dans la masse avec bulles, quand \\(P_{sat}(T_{éb}) = P_{ext}\\). En altitude (\\(P_{ext}\\) plus faible), l'eau bout plus bas (~70 °C à l'Everest) ; en autocuiseur, plus haut. L'évaporation, elle, a lieu en surface à toute température."
    },
    {
      q: "« Un changement d'état a toujours lieu à température et pression constantes. » Cette affirmation est :",
      choices: [
        "Vraie",
        "Fausse : si l'une des deux grandeurs est imposée, l'autre suit (\\(P = P_{sat}(T)\\)), mais rien n'impose d'opérer à \\(T\\) ou \\(P\\) constante — ex. vaporisation dans une enceinte calorifugée vide, qui refroidit le liquide",
        "Vraie uniquement pour l'eau",
        "Fausse : un changement d'état se fait toujours à volume constant"
      ],
      answer: 1,
      explain: "À l'équilibre diphasé, \\(P\\) et \\(T\\) sont liées par \\(P_{sat}(T)\\). Mais une transformation peut se faire sans que ni \\(T\\) ni \\(P\\) ne soient constantes (enceinte calorifugée, détente…) : le corrigé du cours donne l'exemple de l'eau qui se vaporise en refroidissant dans une enceinte vide calorifugée."
    },
    {
      q: "Dans le diagramme des frigoristes \\((\\ln P, h)\\), la détente dans le détendeur d'un réfrigérateur est :",
      choices: [
        "Isenthalpique (\\(h = \\text{cste}\\)) : trait vertical vers le bas",
        "Isotherme",
        "Isobare",
        "Adiabatique réversible (\\(s = \\text{cste}\\))"
      ],
      answer: 0,
      explain: "Le détendeur est un organe sans travail ni transfert thermique utile : \\(h\\) se conserve (détente de Joule–Gay-Lussac généralisée / détente de Joule–Thomson). Dans le diagramme \\((\\ln P, h)\\), c'est une verticale vers les basses pressions."
    }
  ]
};
