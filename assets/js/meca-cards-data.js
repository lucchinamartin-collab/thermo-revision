const MECA_FLASHCARDS = {
  cm1: [
    {
      r: String.raw`Pourquoi les forces internes disparaissent-elles du bilan de quantité de mouvement ?`,
      v: String.raw`Elles ne sont pas nulles individuellement, mais elles se compensent deux à deux par la troisième loi de Newton. Il reste \(\sum\vec F_{ext}=d\vec P_{sys}/dt\). → D1`
    },
    {
      r: String.raw`Comment définir \(G\) sans réciter seulement la formule ?`,
      v: String.raw`\(G\) est le point dont la position est la moyenne des positions pondérée par les masses : \(\vec r_G=\frac1M\sum_i m_i\vec r_i\). Il reflète les symétries et la répartition de masse. → D1`
    },
    {
      r: String.raw`Pourquoi écrit-on \(\vec P_{sys}=M\vec v_G\) ?`,
      v: String.raw`En dérivant \(\vec r_G\) à masses constantes : \(M\vec v_G=\sum_i m_i\vec v_i=\vec P_{sys}\). Le centre de masse porte donc toute la quantité de mouvement. → D1`
    },
    {
      r: String.raw`Quelle hypothèse faut-il pour annuler les moments des forces internes ?`,
      v: String.raw`Les interactions doivent être opposées **et centrales** : dirigées suivant la droite joignant les deux particules. Sinon, leur moment interne peut ne pas s'annuler. → D2`
    },
    {
      r: String.raw`Que dit la condition \((\vec v_B-\vec v_A)\cdot\vec{AB}=0\) en une phrase ?`,
      v: String.raw`La vitesse relative de deux points d'un corps rigide est perpendiculaire à la droite qui les joint : leur distance ne varie pas. → D3`
    },
    {
      r: String.raw`Pourquoi le centre de masse du système Soleil–planète est-il presque dans le Soleil ?`,
      v: String.raw`Parce que la masse du Soleil est très grande devant celle de la planète : dans la moyenne pondérée \(\vec r_G\), sa position domine. → D1`
    }
  ],
  cm2: [
    {
      r: String.raw`Quand deux systèmes de forces sont-ils équivalents pour un solide ?`,
      v: String.raw`Lorsqu'ils ont la même résultante **et** le même moment total : ils produisent alors les mêmes équations dynamiques. → D4`
    },
    {
      r: String.raw`Pourquoi peut-on glisser une force le long de sa droite d'action ?`,
      v: String.raw`Le déplacement \(\vec{PP'}\) est parallèle à \(\vec F\), donc \(\vec{PP'}\wedge\vec F=0\) : ni la résultante ni le moment ne changent. → D4`
    },
    {
      r: String.raw`Quelle est la particularité du moment d'un couple ?`,
      v: String.raw`Il est indépendant du point de référence : pour \(\vec F\) en \(P\) et \(-\vec F\) en \(Q\), \(\vec C=\vec{QP}\wedge\vec F\), sans \(O\). → D4`
    },
    {
      r: String.raw`Que faut-il faire si on déplace une force sur une droite parallèle à sa droite d'action ?`,
      v: String.raw`Ajouter un couple compensant la variation de moment. Un simple déplacement parallèle ne conserve pas généralement l'équivalence. → D4`
    },
    {
      r: String.raw`Comment trouver le point d'application de la résultante de deux forces parallèles ?`,
      v: String.raw`Conserver le moment : \(OP_1\|\vec F_1\|=OP_2\|\vec F_2\|\). Le point est plus proche de la force la plus intense. → D5`
    },
    {
      r: String.raw`Pourquoi le poids est-il appliqué en \(G\), et quelle réaction donne un appui sans frottement ?`,
      v: String.raw`Le moment du poids en \(G\) est nul car \(\int\vec r\,'dm=0\). Un appui sans frottement donne une réaction normale \(\vec N\) ; avec frottement, on ajoute \(\vec f\) tangentielle. → D5 et CM2`
    }
  ],
  cm3: [
    {
      r: String.raw`Translation pure ou rotation pure : quelle différence dans le champ de vitesses ?`,
      v: String.raw`Translation : tous les points ont la même \(\vec v\). Rotation : \(\vec v=\vec\Omega\wedge\vec r\), donc la vitesse dépend de la distance à l'axe. → CM3`
    },
    {
      r: String.raw`Que représente \(\vec\Omega\) et pourquoi \(\vec v=\vec\Omega\wedge\vec r\) est-il tangentiel ?`,
      v: String.raw`\(\vec\Omega\) est le vecteur rotation instantané. Le produit vectoriel est perpendiculaire à \(\vec r\), donc la vitesse est tangentielle, de norme \(\omega r\). → D6`
    },
    {
      r: String.raw`Quelle est la forme générale du champ de vitesses d'un CR ?`,
      v: String.raw`\(\vec v_P=\vec v_O+\vec\Omega\wedge\vec{OP}\) : translation du point de référence + rotation autour de ce point. → D6`
    },
    {
      r: String.raw`Comment retrouver la rigidité à partir du champ de vitesses ?`,
      v: String.raw`En soustrayant deux champs, \(\vec v_B-\vec v_A=\vec\Omega\wedge\vec{AB}\), puis en faisant le produit scalaire par \(\vec{AB}\), qui est nul. → D3 et D6`
    },
    {
      r: String.raw`Quelle est la formule de Varignon et à quoi sert-elle ?`,
      v: String.raw`\(\vec v_P=\vec v_Q+\vec\Omega\wedge\vec{QP}\). Elle permet de changer de point de référence, notamment pour choisir \(G\). → D6`
    },
    {
      r: String.raw`Pourquoi les points d'une droite parallèle à l'axe ont-ils la même vitesse ?`,
      v: String.raw`Leur vecteur relatif \(\vec{PP'}\) est parallèle à \(\vec\Omega\), donc \(\vec\Omega\wedge\vec{PP'}=0\) dans Varignon. → D6`
    }
  ],
  cm4: [
    {
      r: String.raw`Quelle condition existe au contact en l'absence de glissement ?`,
      v: String.raw`Les vitesses des points en contact sont égales : \(\vec v_{I/R}=\vec v_{I_s/S}\). Sur un support fixe, \(\vec v_{I/R}=0\). → CM4`
    },
    {
      r: String.raw`D'où vient \(v_C=\omega R\) pour une roue qui roule sans glisser ?`,
      v: String.raw`De \(\vec v_I=\vec v_C+\vec\Omega\wedge\vec{CI}=0\). En norme, la vitesse du centre compense exactement la vitesse tangentielle du point de contact. → CM4`
    },
    {
      r: String.raw`Le référentiel barycentrique \(R^*\) est-il toujours inertiel ?`,
      v: String.raw`Non. Son origine \(G\) peut accélérer. Il est inertiel seulement si \(G\) est en mouvement rectiligne uniforme ; sinon il est en translation accélérée. → CM4`
    },
    {
      r: String.raw`Quelle est l'idée physique de Koenig I ?`,
      v: String.raw`Séparer le moment cinétique du mouvement de \(G\), \(\vec r_G\wedge\vec P_G\), et celui du mouvement autour de \(G\), \(\vec L_G^*\). → D7`
    },
    {
      r: String.raw`Pourquoi le terme croisé disparaît-il dans Koenig II ?`,
      v: String.raw`Il contient \(\sum_i m_i\vec v_i\,'\), nul car \(\sum_i m_i\vec r_i\,'=0\) par définition de \(G\). Il reste \(E_c=\frac12Mv_G^2+E_c^*\). → D8`
    },
    {
      r: String.raw`Pourquoi \(L_\Delta=I_\Delta\omega\) ne signifie-t-il pas toujours \(\vec L=I_\Delta\vec\Omega\) ?`,
      v: String.raw`La première relation est une projection scalaire sur l'axe. Le vecteur \(\vec L\) peut avoir des composantes perpendiculaires à \(\Delta\). → D9`
    }
  ],
  cm5: [
    {
      r: String.raw`Que signifie « axe principal d'inertie » ?`,
      v: String.raw`Un axe pour lequel \(\vec L\) et \(\vec\Omega\) sont colinéaires : \(\vec L=I_\Delta\vec\Omega\). → CM5`
    },
    {
      r: String.raw`Quel indice géométrique permet souvent de trouver un axe principal ?`,
      v: String.raw`Une symétrie du corps : tout axe de symétrie est un axe principal. Une sphère peut en posséder une infinité. → CM5`
    },
    {
      r: String.raw`Que mesure physiquement \(I_\Delta=\sum_i m_i\rho_i^2\) ?`,
      v: String.raw`La résistance du corps à voir sa rotation modifiée, avec un poids renforcé pour les masses éloignées de l'axe. Son unité est kg·m². → CM5`
    },
    {
      r: String.raw`Comment obtient-on \(I_\Delta=MR^2/2\) pour un cylindre plein ?`,
      v: String.raw`En intégrant \(\rho^2dm\) en coordonnées cylindriques : \(2\pi H\mu\int_0^R\rho^3d\rho\), puis en utilisant \(\mu=M/(\pi R^2H)\). → D10`
    },
    {
      r: String.raw`Pourquoi \(I_\Delta\) joue-t-il le rôle de la masse en rotation ?`,
      v: String.raw`La translation suit \(\sum F=Ma_G\), tandis que la rotation autour d'un axe principal suit \(\sum M_\Delta=I_\Delta\dot\omega\). → D11`
    },
    {
      r: String.raw`Que représente le rayon de giration \(K=\sqrt{I_\Delta/M}\) ?`,
      v: String.raw`La distance à l'axe à laquelle il faudrait concentrer toute la masse pour obtenir le même moment d'inertie. → CM5`
    }
  ],
  cm6: [
    {
      r: String.raw`D'où vient \(E_c^*=\frac12I_\Delta\omega^2\) ?`,
      v: String.raw`De \(v_P=\rho(P)\omega\) : \(E_c^*=\frac12\int v^2dm=\frac12\omega^2\int\rho^2dm\), et l'intégrale est \(I_\Delta\). → D12`
    },
    {
      r: String.raw`Quelle est l'idée du théorème de Steiner ?`,
      v: String.raw`Éloigner l'axe de \(G\) de \(a\) ajoute \(Ma^2\) au moment d'inertie : \(I_z=I_{z_G}+Ma^2\). Le terme croisé est nul grâce à la définition de \(G\). → D13`
    },
    {
      r: String.raw`Pourquoi le théorème du moment cinétique garde-t-il la même forme dans \(R^*\) ?`,
      v: String.raw`Les termes en \(\vec r_G\) se compensent grâce à Koenig I et à \(\sum\vec F_{ext}=M\vec a_G\). Il reste \(\sum\vec M^{G,*}=d\vec L_G^*/dt\). → D14`
    },
    {
      r: String.raw`Quelles sont les trois ingrédients de la démonstration de la roue motorisée ?`,
      v: String.raw`Roulement : \(a_C=R\dot\omega\) ; translation : \(f_s=Ma_C\) ; rotation : \(Rf_s-\Gamma=-I_\Delta\dot\omega\). → D15`
    },
    {
      r: String.raw`Pourquoi les formules \(f_s=\Gamma/(2R)\) et \(\dot\omega=\Gamma/(2MR^2)\) ne sont-elles pas universelles ?`,
      v: String.raw`Elles supposent \(I_\Delta=MR^2\) (cerceau). La forme générale utilise \(I_\Delta+MR^2\) au dénominateur ; un cylindre plein a \(I_\Delta=MR^2/2\). → D15`
    },
    {
      r: String.raw`Que se passe-t-il si le frottement requis dépasse \(\mu N\), ou si \(\Gamma=0\) dans le modèle idéal ?`,
      v: String.raw`Si \(f_s>\mu N\), la roue glisse et la contrainte de roulement tombe. Si \(\Gamma=0\), le modèle idéal donne \(f_s=0\) et \(a_C=0\) : vitesse constante. → D15`
    }
  ]
};
