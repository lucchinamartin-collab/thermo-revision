const MECA_QUIZ = {
  cm1: [
    {
      q: String.raw`Pour un système de particules, quelle relation relie les forces extérieures à la quantité de mouvement totale ?`,
      choices: [
        String.raw`\(\sum\vec F_{int}=M\vec a_G\)`,
        String.raw`\(\sum\vec F_{ext}=\dfrac{d\vec P_{sys}}{dt}=M\vec a_G\)`,
        String.raw`\(\dfrac{d\vec P_{sys}}{dt}=0\) dans tous les cas`,
        String.raw`\(\vec P_{sys}=M\vec v_G\) uniquement si le système est isolé`
      ],
      answer: 1,
      explain: String.raw`Les forces internes se compensent deux à deux dans la somme des deuxièmes lois de Newton. Il reste la résultante extérieure, et \(\vec P_{sys}=M\vec v_G\). <a href="mecanique.html#demo-d1">Revoir D1</a>.`
    },
    {
      q: String.raw`Que représente physiquement le centre de masse \(G\) ?`,
      choices: [
        String.raw`Le point où se trouve nécessairement une particule du système`,
        String.raw`Le point où la résultante des forces internes est maximale`,
        String.raw`La moyenne des positions pondérée par les masses : \(\vec r_G=\frac1M\sum_i m_i\vec r_i\)`,
        String.raw`Le centre géométrique, indépendamment des masses`
      ],
      answer: 2,
      explain: String.raw`\(G\) est une moyenne pondérée par les masses, pas nécessairement le centre géométrique. Il reflète les symétries et peut être très proche d'une masse dominante, comme le Soleil. <a href="mecanique.html#demo-d1">Revoir D1</a>.`
    },
    {
      q: String.raw`Quelle relation permet de passer de la quantité de mouvement totale à la vitesse du centre de masse ?`,
      choices: [
        String.raw`\(\vec P_{sys}=M\vec v_G\)`,
        String.raw`\(\vec P_{sys}=\frac12M v_G^2\)`,
        String.raw`\(\vec P_{sys}=I_\Delta\vec\Omega\)`,
        String.raw`\(\vec P_{sys}=\sum_i\vec F_{int,i}\)`
      ],
      answer: 0,
      explain: String.raw`En dérivant \(\vec r_G\) à masses constantes, \(M\vec v_G=\sum_i m_i\vec v_i=\vec P_{sys}\). C'est le pont entre le mouvement microscopique des particules et le mouvement de \(G\). <a href="mecanique.html#demo-d1">Revoir D1</a>.`
    },
    {
      q: String.raw`Sous quelle condition les moments des forces internes se compensent-ils dans le théorème du moment cinétique ?`,
      choices: [
        String.raw`Uniquement si le système est au repos`,
        String.raw`Uniquement si toutes les masses sont égales`,
        String.raw`Toujours, sans aucune hypothèse sur les interactions`,
        String.raw`Si les forces internes sont opposées et dirigées suivant la droite joignant les deux particules (interactions centrales)`
      ],
      answer: 3,
      explain: String.raw`L'opposition des forces ne suffit pas toujours : il faut aussi que leur moment interne soit nul, ce qui est assuré pour des interactions centrales. C'est l'hypothèse à écrire dans une démonstration. <a href="mecanique.html#demo-d2">Revoir D2</a>.`
    },
    {
      q: String.raw`Que signifie géométriquement la condition de rigidité \((\vec v_B-\vec v_A)\cdot\vec{AB}=0\) ?`,
      choices: [
        String.raw`Les deux points ont forcément la même vitesse`,
        String.raw`La vitesse relative est perpendiculaire à la droite \(AB\)`,
        String.raw`La distance \(AB\) varie linéairement avec le temps`,
        String.raw`Les vitesses sont toujours parallèles à \(AB\)`
      ],
      answer: 1,
      explain: String.raw`Le produit scalaire nul impose la perpendicularité de la vitesse relative et de \(\vec{AB}\). C'est exactement ce qui conserve la distance entre deux points du corps rigide. <a href="mecanique.html#demo-d3">Revoir D3</a>.`
    },
    {
      q: String.raw`Une force interne au système peut-elle modifier la quantité de mouvement totale \(\vec P_{sys}\) ?`,
      choices: [
        String.raw`Oui, toujours`,
        String.raw`Oui, mais seulement pour un corps rigide`,
        String.raw`Non : les forces internes se compensent dans la somme ; seule la résultante extérieure fait varier \(\vec P_{sys}\)`,
        String.raw`Non, car les forces internes sont toujours nulles`
      ],
      answer: 2,
      explain: String.raw`Les forces internes ne sont pas nulles individuellement, mais leurs contributions s'annulent dans le bilan de quantité de mouvement. Elles peuvent en revanche intervenir dans des bilans internes ou, si elles ne sont pas centrales, dans des moments. <a href="mecanique.html#demo-d1">Revoir D1</a>.`
    }
  ],
  cm2: [
    {
      q: String.raw`Que devient le moment d'une force si on la déplace le long de sa droite d'action ?`,
      choices: [
        String.raw`Il est inchangé, car le déplacement est parallèle à la force`,
        String.raw`Il double`,
        String.raw`Il devient toujours nul`,
        String.raw`Il change de signe systématiquement`
      ],
      answer: 0,
      explain: String.raw`\(\vec{OP'}=\vec{OP}+\vec{PP'}\) et \(\vec{PP'}\wedge\vec F=0\) si \(P'\) reste sur la droite d'action. La résultante et le moment sont donc conservés. <a href="mecanique.html#demo-d4">Revoir D4</a>.`
    },
    {
      q: String.raw`Quelle propriété caractérise le moment d'un couple de forces ?`,
      choices: [
        String.raw`Il dépend linéairement du point de référence`,
        String.raw`Il est nul si les forces sont opposées`,
        String.raw`Il est indépendant du point de référence`,
        String.raw`Il est toujours perpendiculaire aux forces, mais dépend de \(O\)`
      ],
      answer: 2,
      explain: String.raw`Pour \(\vec F\) en \(P\) et \(-\vec F\) en \(Q\), \(\vec C^O=\vec{QP}\wedge\vec F\) : \(O\) disparaît du calcul. Le moment d'un couple est un vecteur libre. <a href="mecanique.html#demo-d4">Revoir D4</a>.`
    },
    {
      q: String.raw`Si on déplace une force sur une droite parallèle à sa droite d'action initiale, que faut-il ajouter pour conserver l'équivalence ?`,
      choices: [
        String.raw`Une seconde force de même direction, sans couple`,
        String.raw`Un couple qui compense la variation de moment`,
        String.raw`Rien : le moment ne change jamais`,
        String.raw`Une modification de la masse du solide`
      ],
      answer: 1,
      explain: String.raw`Contrairement au glissement sur la même droite, un déplacement parallèle change généralement \(\vec{OP}\wedge\vec F\). Il faut associer un couple égal à la variation de moment pour conserver les équations dynamiques. <a href="mecanique.html#demo-d4">Revoir D4</a>.`
    },
    {
      q: String.raw`Pour deux forces parallèles appliquées en \(P_1\) et \(P_2\), quelle relation fixe le point \(O\) d'application de leur résultante ?`,
      choices: [
        String.raw`\(OP_1=OP_2\) dans tous les cas`,
        String.raw`\(F_1=F_2\)`,
        String.raw`\(OP_1F_2=OP_2F_1\)`,
        String.raw`\(OP_1\,\|\vec F_1\|=OP_2\,\|\vec F_2\|\)`
      ],
      answer: 3,
      explain: String.raw`L'annulation du moment par rapport à \(O\), puis \(\sin\alpha=\sin\beta\), donne \(OP_1F_1=OP_2F_2\). Le point est donc plus proche de la force la plus grande. <a href="mecanique.html#demo-d5">Revoir D5</a>.`
    },
    {
      q: String.raw`Pourquoi peut-on représenter le poids d'un corps continu par une force unique appliquée en \(G\) ?`,
      choices: [
        String.raw`Parce que \(\int_V\vec r\,'\,dm=0\) par rapport à \(G\), donc le moment du poids en \(G\) est nul`,
        String.raw`Parce que le poids est toujours uniformément réparti`,
        String.raw`Parce que la masse volumique est constante`,
        String.raw`Parce que le centre de masse est toujours au centre géométrique`
      ],
      answer: 0,
      explain: String.raw`La résultante vaut \(M\vec g\), et son moment en \(G\) est proportionnel à \(\int_V\vec r\,'\,dm\), nul par définition du centre de masse. L'uniformité de la masse volumique n'est pas nécessaire. <a href="mecanique.html#demo-d5">Revoir D5</a>.`
    },
    {
      q: String.raw`Quelle est la différence entre un appui ponctuel sans frottement et un appui avec frottement ?`,
      choices: [
        String.raw`Sans frottement, la réaction est tangentielle ; avec frottement, elle est nulle`,
        String.raw`Les deux réactions sont toujours normales`,
        String.raw`Sans frottement, \(\vec R=\vec N\) normale au support ; avec frottement, \(\vec R=\vec N+\vec f\) avec une composante tangentielle`,
        String.raw`Avec frottement, la réaction ne dépend plus du point de contact`
      ],
      answer: 2,
      explain: String.raw`Le frottement ajoute une composante tangentielle \(\vec f\), dont le sens dépend de la tendance au mouvement. Sans frottement, seule la normale \(\vec N\) subsiste. <a href="mecanique.html#cm2">Revoir les liaisons du CM2</a>.`
    }
  ],
  cm3: [
    {
      q: String.raw`Quelle affirmation décrit une translation pure d'un corps rigide ?`,
      choices: [
        String.raw`Tous les points ont une vitesse nulle`,
        String.raw`Tous les points ont la même vitesse \(\vec v_i=\vec v\)`,
        String.raw`Tous les points tournent autour du centre de masse`,
        String.raw`Les vitesses sont proportionnelles à la distance à l'axe`
      ],
      answer: 1,
      explain: String.raw`En translation pure, il n'y a pas de rotation relative : le champ de vitesses est uniforme. La rotation pure, au contraire, utilise \(\vec v=\vec\Omega\wedge\vec r\). <a href="mecanique.html#cm3">Revoir le CM3</a>.`
    },
    {
      q: String.raw`Pour un point à distance \(r\) d'un axe de rotation fixe, quelle est la relation entre vitesse et vecteur rotation ?`,
      choices: [
        String.raw`\(\vec v=\vec r\wedge\vec\Omega\)`,
        String.raw`\(\vec v=\vec\Omega\cdot\vec r\)`,
        String.raw`\(\vec v=\omega r\vec u_r\)`,
        String.raw`\(\vec v=\vec\Omega\wedge\vec r=\omega r\vec u_\theta\)`
      ],
      answer: 3,
      explain: String.raw`Le produit vectoriel donne une vitesse tangentielle, de norme \(\omega r\), et non radiale. Les points de l'axe ont \(r=0\), donc une vitesse nulle. <a href="mecanique.html#demo-d6">Revoir D6</a>.`
    },
    {
      q: String.raw`Quelle est l'expression générale du champ de vitesses d'un corps rigide ?`,
      choices: [
        String.raw`\(\vec v_P=\vec v_O+\vec\Omega\wedge\vec{OP}\)`,
        String.raw`\(\vec v_P=\vec v_O+\vec\Omega\cdot\vec{OP}\)`,
        String.raw`\(\vec v_P=\vec\Omega\wedge\vec{OP}\) uniquement`,
        String.raw`\(\vec v_P=\vec v_O\) pour tout mouvement`
      ],
      answer: 0,
      explain: String.raw`Le premier terme est la translation du point de référence, le second la rotation autour de lui. Cette forme respecte la condition de rigidité D3. <a href="mecanique.html#demo-d6">Revoir D6</a>.`
    },
    {
      q: String.raw`Quelle est la formule de Varignon entre deux points \(P\) et \(Q\) d'un même corps rigide ?`,
      choices: [
        String.raw`\(\vec v_P=\vec v_Q+\vec{QP}\wedge\vec\Omega\)`,
        String.raw`\(\vec v_P=\vec v_Q-\vec\Omega\wedge\vec{QP}\)`,
        String.raw`\(\vec v_P=\vec v_Q+\vec\Omega\wedge\vec{QP}\)`,
        String.raw`\(\vec v_P=\vec v_Q+\vec\Omega\cdot\vec{QP}\)`
      ],
      answer: 2,
      explain: String.raw`On soustrait les champs de vitesses en \(P\) et \(Q\). L'ordre du produit vectoriel est important : \(\vec\Omega\wedge\vec{QP}\), pas \(\vec{QP}\wedge\vec\Omega\). <a href="mecanique.html#demo-d6">Revoir D6</a>.`
    },
    {
      q: String.raw`Pourquoi deux points situés sur une droite parallèle à l'axe de rotation ont-ils la même vitesse ?`,
      choices: [
        String.raw`Parce que leur distance à l'axe est nulle`,
        String.raw`Parce que \(\vec{PP'}\) est parallèle à \(\vec\Omega\), donc \(\vec\Omega\wedge\vec{PP'}=0\)`,
        String.raw`Parce que le corps est nécessairement en translation`,
        String.raw`Parce que leurs masses sont égales`
      ],
      answer: 1,
      explain: String.raw`La formule de Varignon donne \(\vec v_{P'}=\vec v_P+\vec\Omega\wedge\vec{PP'}\). Le produit vectoriel s'annule lorsque les deux vecteurs sont parallèles. <a href="mecanique.html#demo-d6">Revoir D6</a>.`
    },
    {
      q: String.raw`Que signifie le fait que le couple \((\vec v_O,\vec\Omega)\) n'est pas unique pour décrire un mouvement de corps rigide ?`,
      choices: [
        String.raw`Le mouvement est indéterminé`,
        String.raw`Il faut toujours choisir le centre de masse`,
        String.raw`On peut changer de point de référence grâce à Varignon, notamment choisir \(G\), sans changer le mouvement`,
        String.raw`Le vecteur \(\vec\Omega\) change à chaque point du solide`
      ],
      answer: 2,
      explain: String.raw`Varignon permet de transporter le point de référence : le mouvement physique reste le même, seule sa représentation change. Choisir \(G\) est souvent pratique pour séparer translation et rotation. <a href="mecanique.html#demo-d6">Revoir D6</a>.`
    }
  ],
  cm4: [
    {
      q: String.raw`Quelle condition traduit l'absence de glissement au contact entre une roue et un support ?`,
      choices: [
        String.raw`\(\vec v_{I/R}\neq\vec v_{I_s/S}\)`,
        String.raw`La vitesse du centre est nulle`,
        String.raw`\(\vec v_{I/R}=\vec v_{I_s/S}\) ; pour un support fixe, \(\vec v_{I/R}=0\)`,
        String.raw`La vitesse angulaire est nécessairement nulle`
      ],
      answer: 2,
      explain: String.raw`L'absence de glissement impose l'égalité des vitesses des points matériellement en contact. Sur un support fixe, le point de contact de la roue a donc une vitesse instantanée nulle. <a href="mecanique.html#cm4">Revoir le CM4</a>.`
    },
    {
      q: String.raw`Pour une roue de rayon \(R\) qui roule sans glisser sur un support fixe, quelle relation lie \(v_C\) et \(\omega\) ?`,
      choices: [
        String.raw`\(v_C=\omega R\)`,
        String.raw`\(v_C=\omega/R\)`,
        String.raw`\(v_C=\omega R^2\)`,
        String.raw`\(v_C=0\) dans tous les cas`
      ],
      answer: 0,
      explain: String.raw`La condition \(\vec v_C+\vec\Omega\wedge\vec{CI}=0\) donne, en norme et avec les directions appropriées, \(v_C=\omega R\). En dérivant, \(a_C=R\dot\omega\). <a href="mecanique.html#cm4">Revoir le CM4</a>.`
    },
    {
      q: String.raw`Quand le référentiel barycentrique \(R^*\), d'origine \(G\) et d'axes fixes par rapport au sol, est-il inertiel ?`,
      choices: [
        String.raw`Toujours, dès que le référentiel du sol est inertiel`,
        String.raw`Seulement si \(G\) est en mouvement rectiligne uniforme ; sinon \(R^*\) est en translation accélérée`,
        String.raw`Uniquement pour un corps rigide en rotation`,
        String.raw`Jamais, même si \(G\) est immobile`
      ],
      answer: 1,
      explain: String.raw`Les axes fixes ne suffisent pas : l'origine \(G\) peut accélérer. \(R^*\) est en translation par rapport au sol et n'est inertiel que si cette translation est uniforme. <a href="mecanique.html#cm4">Revoir la précision du CM4</a>.`
    },
    {
      q: String.raw`Quelle est la forme du théorème de Koenig I pour le moment cinétique ?`,
      choices: [
        String.raw`\(\vec L^O=\vec L_G^*\) uniquement`,
        String.raw`\(\vec L^O=I_\Delta\vec\Omega\) pour tout axe`,
        String.raw`\(\vec L^O=\vec r_G\wedge\vec P_G-\vec L_G^*\)`,
        String.raw`\(\vec L^O=\vec r_G\wedge\vec P_G+\vec L_G^*\)`
      ],
      answer: 3,
      explain: String.raw`Le terme croisé disparaît car \(\sum_i m_i\vec r_i\,'=0\) dans le référentiel centré en \(G\). On sépare ainsi le mouvement de \(G\) et le mouvement autour de \(G\). <a href="mecanique.html#demo-d7">Revoir D7</a>.`
    },
    {
      q: String.raw`Pourquoi le terme croisé disparaît-il dans le théorème de Koenig II pour l'énergie cinétique ?`,
      choices: [
        String.raw`Parce que \(\vec v_G=0\) dans tous les référentiels`,
        String.raw`Parce que \(\sum_i m_i\vec v_i\,'=0\), obtenu en dérivant \(\sum_i m_i\vec r_i\,'=0\)`,
        String.raw`Parce que les vitesses relatives sont toujours nulles`,
        String.raw`Parce que l'énergie cinétique est une grandeur vectorielle`
      ],
      answer: 1,
      explain: String.raw`Le terme croisé est \(\vec v_G\cdot\sum_i m_i\vec v_i\,'\). La définition de \(G\) impose \(\sum_i m_i\vec r_i\,'=0\), donc sa dérivée impose aussi \(\sum_i m_i\vec v_i\,'=0\) à masses constantes. <a href="mecanique.html#demo-d8">Revoir D8</a>.`
    },
    {
      q: String.raw`Que signifie exactement \(L_\Delta=I_\Delta\omega\) ?`,
      choices: [
        String.raw`\(\vec L^O\) est toujours parallèle à \(\Delta\)`,
        String.raw`Le moment d'inertie est une grandeur vectorielle`,
        String.raw`C'est la projection scalaire du moment cinétique sur \(\Delta\) ; en général \(\vec L^O\neq I_\Delta\vec\Omega\)`,
        String.raw`C'est une relation valable uniquement pour une translation`
      ],
      answer: 2,
      explain: String.raw`Pour une rotation autour de \(\Delta\), les composantes perpendiculaires peuvent exister. Seule la projection \(L_\Delta=\sum_i m_i\rho_i^2\omega\) est simplement proportionnelle à \(\omega\). <a href="mecanique.html#demo-d9">Revoir D9</a>.`
    }
  ],
  cm5: [
    {
      q: String.raw`Que caractérise un axe principal d'inertie ?`,
      choices: [
        String.raw`Un axe pour lequel \(\vec L^O=I_\Delta\vec\Omega\)`,
        String.raw`Un axe nécessairement confondu avec la trajectoire de \(G\)`,
        String.raw`Un axe pour lequel le moment d'inertie est nul`,
        String.raw`Un axe qui supprime toute rotation`
      ],
      answer: 0,
      explain: String.raw`Sur un axe principal, le moment cinétique et le vecteur rotation sont colinéaires. Sur un axe quelconque, seule la projection \(L_\Delta=I_\Delta\omega\) est garantie. <a href="mecanique.html#cm5">Revoir le CM5</a>.`
    },
    {
      q: String.raw`Quelle propriété permet souvent de repérer un axe principal sans calcul ?`,
      choices: [
        String.raw`L'axe passe toujours par le point de contact`,
        String.raw`L'axe est toujours horizontal`,
        String.raw`Tout axe de symétrie du corps est un axe principal d'inertie`,
        String.raw`Tout axe perpendiculaire au poids est principal`
      ],
      answer: 2,
      explain: String.raw`La symétrie impose des directions principales. Une sphère peut même posséder une infinité d'axes principaux. <a href="mecanique.html#cm5">Revoir le CM5</a>.`
    },
    {
      q: String.raw`Quelle expression et quelle unité conviennent au moment d'inertie par rapport à un axe ?`,
      choices: [
        String.raw`\(I_\Delta=\sum_i m_i\rho_i\), en kg·m`,
        String.raw`\(I_\Delta=\sum_i m_i\rho_i^2=\int\rho^2\,dm\), en kg·m²`,
        String.raw`\(I_\Delta=\sum_i m_i\vec v_i\), en kg·m/s`,
        String.raw`\(I_\Delta=\frac12Mv^2\), en joules`
      ],
      answer: 1,
      explain: String.raw`\(\rho_i\) est la distance de la masse \(m_i\) à l'axe. Le carré de cette distance explique l'unité \(ML^2\), soit kg·m². <a href="mecanique.html#cm5">Revoir le CM5</a>.`
    },
    {
      q: String.raw`Quel est le moment d'inertie d'un cylindre plein homogène de masse \(M\) et de rayon \(R\) autour de son axe de symétrie ?`,
      choices: [
        String.raw`\(I_\Delta=MR^2\)`,
        String.raw`\(I_\Delta=\frac12MR\)`,
        String.raw`\(I_\Delta=2MR^2\)`,
        String.raw`\(I_\Delta=\frac12MR^2\)`,
      ],
      answer: 3,
      explain: String.raw`L'intégrale cylindrique donne \(I_\Delta=2\pi H\mu\int_0^R\rho^3d\rho=\pi H\mu R^4/2\), puis \(\mu=M/(\pi R^2H)\) donne \(MR^2/2\). Le résultat ne dépend pas de \(H\). <a href="mecanique.html#demo-d10">Revoir D10</a>.`
    },
    {
      q: String.raw`Quelle équation gouverne la rotation d'un corps rigide autour d'un axe principal fixe ?`,
      choices: [
        String.raw`\(\sum M_\Delta=I_\Delta\dot\omega\)`,
        String.raw`\(\sum F_\Delta=I_\Delta\omega\)`,
        String.raw`\(\sum M_\Delta=\frac12I_\Delta\omega^2\)`,
        String.raw`\(\sum M_\Delta=M a_G\)`
      ],
      answer: 0,
      explain: String.raw`Sur un axe principal, \(\vec L=I_\Delta\vec\Omega\). En dérivant avec \(I_\Delta\) constant et en projetant, on obtient \(\sum M_\Delta=I_\Delta\dot\omega\). <a href="mecanique.html#demo-d11">Revoir D11</a>.`
    },
    {
      q: String.raw`Que représente le rayon de giration \(K\) défini par \(I_\Delta=MK^2\) ?`,
      choices: [
        String.raw`Le rayon physique maximal du solide`,
        String.raw`La distance entre deux axes parallèles`,
        String.raw`La distance à l'axe à laquelle il faudrait concentrer toute la masse pour obtenir le même \(I_\Delta\)`,
        String.raw`La vitesse angulaire divisée par la masse`
      ],
      answer: 2,
      explain: String.raw`\(K=\sqrt{I_\Delta/M}\) est une distance équivalente de répartition de la masse, pas nécessairement une dimension géométrique du solide. <a href="mecanique.html#cm5">Revoir le CM5</a>.`
    }
  ],
  cm6: [
    {
      q: String.raw`Quelle est l'énergie cinétique d'un solide en rotation autour d'un axe principal ?`,
      choices: [
        String.raw`\(E_c^*=I_\Delta\omega\)`,
        String.raw`\(E_c^*=\frac12I_\Delta\omega^2\)`,
        String.raw`\(E_c^*=\frac12M v_G^2\) uniquement`,
        String.raw`\(E_c^*=\frac12I_\Delta^2\omega\)`
      ],
      answer: 1,
      explain: String.raw`Avec \(v_P=\rho(P)\omega\), \(E_c^*=\frac12\int v^2dm=\frac12\omega^2\int\rho^2dm\), ce qui fait apparaître \(I_\Delta\). <a href="mecanique.html#demo-d12">Revoir D12</a>.`
    },
    {
      q: String.raw`Quelle relation est le théorème de Steiner entre deux axes parallèles distants de \(a\), l'un passant par \(G\) ?`,
      choices: [
        String.raw`\(I_z=I_{z_G}-Ma^2\)`,
        String.raw`\(I_z=I_{z_G}+2Ma^2\)`,
        String.raw`\(I_z=I_{z_G}\) pour tout corps`,
        String.raw`\(I_z=I_{z_G}+Ma^2\)`
      ],
      answer: 3,
      explain: String.raw`En développant les coordonnées, le terme croisé \(2a\int y'\,dm\) est nul parce que l'axe de référence passe par \(G\). Il reste \(I_{z_G}+Ma^2\). <a href="mecanique.html#demo-d13">Revoir D13</a>.`
    },
    {
      q: String.raw`Quelle forme prend le théorème du moment cinétique lorsqu'on calcule les moments par rapport à \(G\) dans \(R^*\) ?`,
      choices: [
        String.raw`\(\sum\vec M_{ext}^{G,*}=\dfrac{d\vec L_G^*}{dt}\)`,
        String.raw`\(\sum\vec M_{ext}^{G,*}=0\) dans tous les cas`,
        String.raw`\(\sum\vec M_{ext}^{G,*}=M\vec a_G\)`,
        String.raw`\(\sum\vec M_{ext}^{G,*}=I_\Delta\omega\)`
      ],
      answer: 0,
      explain: String.raw`Les termes contenant \(\vec r_G\) se compensent grâce à Koenig I et à \(\sum\vec F_{ext}=M\vec a_G\). La forme du théorème est donc conservée par rapport au centre de masse. <a href="mecanique.html#demo-d14">Revoir D14</a>.`
    },
    {
      q: String.raw`Pour la roue motorisée sans glissement, quelle est la forme générale de \(\dot\omega\) ?`,
      choices: [
        String.raw`\(\dot\omega=\dfrac{\Gamma}{MR^2}\) pour tout solide`,
        String.raw`\(\dot\omega=\dfrac{\Gamma}{I_\Delta}\) pour tout solide`,
        String.raw`\(\dot\omega=\dfrac{\Gamma}{I_\Delta+MR^2}\)`,
        String.raw`\(\dot\omega=\dfrac{\Gamma R}{I_\Delta+MR^2}\)`
      ],
      answer: 2,
      explain: String.raw`On combine \(f_s=Ma_C\), \(a_C=R\dot\omega\) et \(Rf_s-\Gamma=-I_\Delta\dot\omega\). Le dénominateur \(I_\Delta+MR^2\) est essentiel. <a href="mecanique.html#demo-d15">Revoir D15</a>.`
    },
    {
      q: String.raw`Les formules du scan \(f_s=\Gamma/(2R)\), \(\dot\omega=\Gamma/(2MR^2)\) et \(a_C=\Gamma/(2MR)\) sont valables :`,
      choices: [
        String.raw`Pour tout corps rigide`,
        String.raw`Dans le cas particulier \(I_\Delta=MR^2\), par exemple une roue assimilée à un cerceau`,
        String.raw`Uniquement pour un cylindre plein`,
        String.raw`Uniquement lorsque \(\Gamma=0\)`
      ],
      answer: 1,
      explain: String.raw`En posant \(I_\Delta=MR^2\) dans la forme générale, on retrouve \(I_\Delta+MR^2=2MR^2\). Pour un cylindre plein, \(I_\Delta=MR^2/2\), les formules changent. <a href="mecanique.html#demo-d15">Revoir D15</a>.`
    },
    {
      q: String.raw`À quelle condition la roue motorisée peut-elle conserver le roulement sans glissement ?`,
      choices: [
        String.raw`Il faut \(f_s>\mu N\)`,
        String.raw`Il faut que le couple moteur soit toujours nul`,
        String.raw`Il faut que la vitesse angulaire soit nulle`,
        String.raw`Il faut que le frottement statique requis vérifie \(f_s\leq f_s^{max}=\mu N\) ; sinon la roue glisse`
      ],
      answer: 3,
      explain: String.raw`Le roulement sans glissement est une contrainte qui nécessite un frottement statique suffisant. Si le \(f_s\) calculé dépasse \(\mu N\), le contact glisse et les équations de roulement ne s'appliquent plus. <a href="mecanique.html#demo-d15">Revoir D15</a>.`
    }
  ]
};
