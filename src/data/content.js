// Tous les textes et projets du site sont ici.
// Pour ajouter un projet : copier un bloc dans `projets`, changer les textes.
// Les images se déposent dans le dossier public/images.

export const projets = [
  {
    id: 'jang-ia',
    categorie: 'Étude de cas · UX/UI',
    annee: '2026',
    titre: 'Jàng IA',
    bloquait: 'Une IA qui fait peur et des cours à lire',
    coule: 'Jàng qui parle, en wolof ou en français',
    client: 'Projet fil rouge Simplon',
    couleur: '#1f2b6c',
    image: 'images/jang-ia.webp',
    // Fiche et histoire affichées sur la page du projet (textes à relire et à compléter)
    fiche: {
      role: 'Identité visuelle, UI kit, wireframes, maquettes, back-office',
      outils: 'Figma',
      livrables: 'Maquettes V1 à V3, UI kit, back-office (2 versions)',
      equipe: 'Équipe de 4 personnes',
    },
    histoire: {
      probleme: 'Beaucoup d’adultes au Sénégal (commerçants, couturiers…) lisent peu et se méfient de l’IA. Ils parlent wolof ou français, et les cours en texte long ne leur parlent pas. Résultat : arnaques en ligne et occasions manquées.',
      demarche: 'Entretiens avec des personnes du public visé, puis cahier des charges, user flow et wireframes. Trois versions de maquettes ensuite, relues à chaque étape par le coach et le formateur. Le parcours a été simplifié après leurs retours.',
      solution: 'Jàng, une mascotte qui lit le cours à voix haute, en wolof ou en français. L’audio passe avant le texte. Trois mondes (Découvrir l’IA, Me protéger, Créer avec Jàng), des étoiles à gagner, et un back-office pour que les formateurs gèrent les contenus.',
      formateurs: 'Une application ne suffit pas : il faut aussi que les formateurs puissent créer et corriger les cours sans développeur. J’ai conçu un back-office pour créer une leçon (avec un brouillon proposé par Jàng), la traduire en wolof, la faire relire, puis suivre ce que les apprenants en font.',
      resultat: 'Présenté le 13 novembre 2026 dans le projet fil rouge « IA pour tous », avec une démo cliquable du prototype Figma. Plus de 100 écrans conçus, de l’application aux outils des formateurs.',
    },
    prototype: '', // lien du prototype Figma de l'application (laisser vide tant qu'il n'est pas prêt)
    prototypeFormateurs: '', // lien du prototype Figma du back-office
    ecransFormateurs: ['images/jang-bo-1.webp','images/jang-bo-2.webp','images/jang-bo-3.webp','images/jang-bo-4.webp'],
    ecrans: ['images/jang-ecran-1.webp', 'images/jang-ecran-2.webp', 'images/jang-ecran-3.webp'], // écrans de l'étape « Ce qui coule »
  },
  {
    id: 'ker',
    categorie: 'Concept UI · App mobile',
    annee: '2026',
    titre: 'Kër',
    description:
      'Concept UI d’une boutique de meubles à Dakar : 6 écrans, design system et prototype.',
    client: 'Concept personnel',
    couleur: '#f3e3c6',
    image: 'images/ker.webp',
    type: 'ui',
    fiche: { role: 'Conception UI, design system, prototype', outils: 'Figma', livrables: '6 écrans, design system, prototype' },
    intention:
      'Un exercice de UI : donner à une boutique de meubles de Dakar une interface chaleureuse, claire et rassurante, de l’accueil jusqu’à l’ajout au panier.',
    palette: [
      { nom: 'Terracotta', hex: '#B4562F' },
      { nom: 'Crème', hex: '#F7F2E8' },
      { nom: 'Sable', hex: '#DBC6AD' },
      { nom: 'Brun', hex: '#19130C' },
    ],
    details: [
      { titre: 'Un accueil qui donne envie', texte: 'Une grande photo, une promesse courte et un seul bouton d’action.' },
      { titre: 'Une fiche produit lisible', texte: 'Prix en terracotta, note des clients, tissus choisis avec des pastilles de couleur.' },
      { titre: 'La livraison annoncée tout de suite', texte: 'Un bandeau annonce le délai et le prix de livraison à Dakar avant l’achat.' },
      { titre: 'Une navigation simple', texte: 'Une barre d’onglets (Accueil, Catalogue, Favoris, Profil) avec l’onglet actif mis en avant en terracotta clair.' },
      { titre: 'Des moyens de paiement d’ici', texte: 'Wave, Orange Money ou paiement à la livraison, avec le total et la livraison détaillés avant de commander.' },
      { titre: 'Un achat à portée de pouce', texte: 'Une barre fixe en bas garde la quantité et « Ajouter au panier » toujours visibles.' },
    ],
    ecrans: ['images/ker-ecran-1.webp','images/ker-ecran-2.webp','images/ker-ecran-3.webp','images/ker-ecran-4.webp','images/ker-ecran-5.webp'],
  },
  {
    id: 'aira-design',
    type: 'identite',
    categorie: 'Identité visuelle · Logo et charte',
    annee: '2026',
    titre: 'AIRA Design',
    description:
      'AIRA est une signature de designer. Son symbole part d’un caractère d’inspiration calligraphique, au centre duquel s’ouvre un œil : celui qui observe avant de créer.',
    client: 'Préincubation Simplon',
    couleur: '#fbf3ef',
    image: 'images/aira-design.webp',
    fiche: { role: 'Identité visuelle, logo, charte graphique', outils: 'Illustrator, Figma', livrables: 'Logo en 4 versions, charte graphique de 11 pages' },
    hero: { src: 'images/aira/horizontal-couleur.webp', alt: 'Logo AIRA Design', fond: '#fbf3ef' },
    blocs: [
      { titre: 'Le regard', concept: [
        { titre: 'L’œil', texte: 'L’attention portée au détail. Le cercle est le centre de toute la construction.' },
        { titre: 'Le trait', texte: 'Le geste du pinceau, rendu par des coupes à 45°, toutes parallèles.' },
        { titre: 'Le sceau', texte: 'Une signature qui authentifie chaque travail, inspirée des hanko japonais.' },
      ] },
      { titre: 'Six formes, un regard',
        planches: [{ src: 'images/aira/six-formes.webp', alt: 'Les six formes du symbole' }],
        regles: ['Un seul centre : l’œil et le bras courbe partagent le même centre.', 'Une seule épaisseur : tous les traits mesurent 10 unités.', 'Un seul angle : les quatre coupes sont à 45° et parallèles.'] },
      { titre: 'Quatre formats',
        versions: [
          { nom: 'Horizontal', note: 'Principal', usage: 'En-têtes, site, signature de mail, CV, bannières.', image: 'images/aira/horizontal-couleur.webp', fond: '#fbf3ef' },
          { nom: 'Vertical', note: '', usage: 'Couvertures, affiches, slides de titre.', image: 'images/aira/vertical.webp', fond: '#fbf3ef' },
          { nom: 'Sceau', note: '', usage: 'Signature en bas des documents et des travaux rendus.', image: 'images/aira/sceau.webp', fond: '#fbf3ef' },
          { nom: 'Icône', note: '', usage: 'Photo de profil, favicon, petits formats.', image: 'images/aira/icone.webp', fond: '#fbf3ef' },
        ],
        planches: [{ src: 'images/aira/construction.webp', alt: 'Construction du logo' }] },
      { titre: 'Le logo sur chaque fond', planches: [{ src: 'images/aira/bons-accords.webp', alt: 'Six combinaisons logo et fond' }] },
      { titre: 'La palette', palette: [
        { nom: 'Framboise', role: 'Signature', hex: '#D81E5B', clair: false },
        { nom: 'Aubergine', role: 'Signature', hex: '#1C1220', clair: false },
        { nom: 'Bordeaux', role: 'Fond', hex: '#5A1028', clair: false },
        { nom: 'Rose poudré', role: 'Fond', hex: '#F4CAD5', clair: true },
        { nom: 'Papier rosé', role: 'Base', hex: '#FBF3EF', clair: true },
      ] },
      { titre: 'La typographie', typo: [
        { nom: 'Poppins', role: 'Tous les textes', graisses: 'Regular 400 · Medium 500', famille: 'Poppins, sans-serif', echantillon: 'Créer avec attention', note: 'Une linéale géométrique dont les formes rondes répondent au cercle de l’œil.' },
        { nom: 'Chakra Petch', role: 'Réservée au logo', graisses: 'SemiBold 600 · Medium 500', famille: '"Chakra Petch", sans-serif', echantillon: 'AIRA DESIGN', note: 'Ses coupes à 45° et son épaisseur régulière reprennent les règles du symbole.' },
      ] },
      { titre: 'Sur les supports',
        planches: [{ src: 'images/aira/elements.webp', alt: 'Éléments graphiques tirés du symbole' }, { src: 'images/aira/banniere-claire.webp', alt: 'Bannière LinkedIn claire' }, { src: 'images/aira/banniere-sombre.webp', alt: 'Bannière LinkedIn sombre' }],
        interdits: ['Déformer ou étirer', 'Pivoter', 'Changer les couleurs', 'Ajouter ombres ou effets', 'Placer sur un fond sans contraste', 'Réorganiser les éléments'] },
    ],
  },
  {
    id: 'aira-site',
    type: 'identite',
    categorie: 'Site web · Wireframes et maquettes',
    annee: '2026',
    titre: 'AIRA, le site',
    description:
      'Le site d’une agence de design UI/UX à la demande, pensé pour qu’une agence tech comprenne vite ce qu’elle achète, à quel prix et en combien de temps.',
    client: 'Préincubation Simplon',
    couleur: '#fbf3ef',
    image: 'images/aira-site.webp',
    fiche: { role: 'Wireframes, maquettes desktop et mobile, parcours client', outils: 'Figma', livrables: 'Site, espace client, devis en ligne, audit UX express' },
    hero: { src: 'images/aira-site/accueil.webp', alt: 'Page d’accueil du site AIRA', fond: '#ffffff' },
    blocs: [
      { titre: 'Le point de départ', concept: [
        { titre: 'Le constat', texte: 'Beaucoup d’agences tech sénégalaises ont des écrans qui bloquent leurs utilisateurs, et peu de temps ou de designers pour les corriger.' },
        { titre: 'La promesse', texte: '« Trouver ce qui bloque, dessiner ce qui coule. » Concevoir, tester, corriger, pour un prix fixe annoncé dès le départ.' },
        { titre: 'L’enquête', texte: 'Un questionnaire auprès de 8 structures, du 28 octobre au 5 novembre 2026, a guidé les offres et les mots du site.' },
      ] },
      { titre: 'Un accueil qui fait la preuve',
        planches: [{ src: 'images/aira-site/avant-apres.webp', alt: 'Comparaison avant et après sur un écran de choix de créneau' }],
        regles: ['Montrer plutôt qu’expliquer : un écran avant et après, côte à côte.', 'Un détail minuscule, un bouton peu visible, suffit à bloquer un utilisateur.', 'Une seule action principale par écran : « Démarrer mon projet ».'] },
      { titre: 'Des écrans à juger sur pièces',
        planches: [{ src: 'images/aira-site/ecrans.webp', alt: 'Trois projets présentés : Jàng IA, Kër et Wér' }],
        regles: ['Les projets sont montrés avec leur contexte, pas seulement une image.', 'Chaque carte dit le type de projet, l’année et mène à l’étude de cas.'] },
      { titre: 'Trois offres, des prix clairs',
        planches: [{ src: 'images/aira-site/offres.webp', alt: 'Les trois offres : maquettes de site, maquettes d’application, audit UX express' }],
        regles: ['Le prix est visible avant de laisser ses coordonnées.', 'Chaque offre dit ce qui est livré et le délai, sans jargon.', 'Un devis se calcule en moins de 3 minutes, sans appel obligatoire.'] },
      { titre: 'De l’idée à la décision',
        planches: [{ src: 'images/aira-site/mobile-accueil.webp', alt: 'Accueil du site AIRA sur mobile' }],
        regles: ['Quatre étapes lisibles : vous expliquez, vous recevez un devis, des utilisateurs testent, vous décidez.', 'Le site est conçu pour l’ordinateur et pour le mobile, où se fait l’essentiel des visites.'] },
    ],
  },
  {
    id: 'jang-identite',
    type: 'identite',
    categorie: 'Identité visuelle · Logo et charte',
    annee: '2026',
    titre: 'Jàng IA, l’identité',
    description:
      'Jàng IA aide les adultes de 35 ans et plus, au Sénégal, à comprendre l’intelligence artificielle sans crainte, en français et en wolof. Son identité est calme et claire : un compagnon rond, de l’indigo, un peu de mangue.',
    client: 'Projet fil rouge Simplon',
    couleur: '#fff6e8',
    image: 'images/jang-identite.webp',
    fiche: { role: 'Identité visuelle, logo, mascotte, charte graphique', outils: 'Illustrator, Figma', livrables: 'Logo en 5 déclinaisons, icônes d’app, mascotte en 9 expressions, charte de 24 pages' },
    hero: { src: 'images/jang-id/horizontal.webp', alt: 'Logo Jàng IA', fond: '#fff6e8' },
    blocs: [
      { titre: 'Le regard', concept: [
        { titre: 'Un mot wolof', texte: 'Jàng veut dire apprendre, étudier, lire. Le nom s’écrit Jàng ia, avec la capitale et l’accent grave, comme en wolof.' },
        { titre: 'Un « a »', texte: 'Un cercle et une queue : Jang, le compagnon de l’app, est un « a ». Rien de pointu, tout est arrondi.' },
        { titre: 'Un ton calme', texte: 'Patiente, rassurante, claire, chaleureuse. On parle comme un proche, avec des mots simples.' },
      ] },
      { titre: 'Le logo',
        versions: [
          { nom: 'Horizontal', note: 'Principal', usage: 'En-têtes, site, documents, présentations.', image: 'images/jang-id/horizontal.webp', fond: '#fff6e8' },
          { nom: 'Vertical', note: '', usage: 'Réseaux sociaux, affiches, écran de démarrage.', image: 'images/jang-id/vertical.webp', fond: '#fff6e8' },
          { nom: 'Négative', note: '', usage: 'Sur indigo ou fond sombre.', image: 'images/jang-id/negatif.webp', fond: '#1f2b6c' },
          { nom: 'Vitaminée', note: '', usage: 'Affiches et temps forts.', image: 'images/jang-id/vitaminee.webp', fond: '#ffb627' },
        ],
        planches: [{ src: 'images/jang-id/construction.webp', alt: 'Construction du logo' }, { src: 'images/jang-id/declinaisons.webp', alt: 'Les cinq déclinaisons du logo' }, { src: 'images/jang-id/icone-app.webp', alt: 'Icônes d’application et favicon' }],
        regles: ['Rien n’est placé à l’œil : chaque mesure vient de la police.', 'L’icône va du point du i au jambage du g.', 'L’espace entre l’icône et le nom vaut une demi-hauteur de minuscule.'] },
      { titre: 'Les couleurs', palette: [
        { nom: 'Indigo', role: 'La voix · 30 %', hex: '#1F2B6C', clair: false },
        { nom: 'Crème', role: 'Le fond · 60 %', hex: '#FFF6E8', clair: true },
        { nom: 'Mangue', role: 'L’action · 10 %', hex: '#FFB627', clair: true },
        { nom: 'Piment', role: 'Alerte arnaque', hex: '#D9481F', clair: false },
        { nom: 'Feuille', role: 'Réussite', hex: '#1E8A5E', clair: false },
        { nom: 'Gris ardoise', role: 'Texte secondaire', hex: '#4A5872', clair: false },
      ] },
      { titre: 'La typographie',
        typo: [
          { nom: 'Poppins', role: 'Une seule famille', graisses: 'Bold · Medium · Regular', famille: 'Poppins, sans-serif', echantillon: 'Apprendre l’IA pas à pas', note: 'Ronde et géométrique comme Jang, avec des minuscules hautes, lisibles même petites. L’échelle des tailles se multiplie par 1,39, un rapport tiré du logo.' },
        ],
        planches: [{ src: 'images/jang-id/echelle.webp', alt: 'L’échelle typographique' }, { src: 'images/jang-id/typo-regles.webp', alt: 'Règles et interdits de la typographie' }] },
      { titre: 'Jang et l’app',
        planches: [{ src: 'images/jang-id/compagnon.webp', alt: 'Construction de Jang' }, { src: 'images/jang-id/expressions.webp', alt: 'Les neuf expressions de Jang' }, { src: 'images/jang-id/formes.webp', alt: 'Formes, bulles et boutons' }, { src: 'images/jang-id/accessibilite.webp', alt: 'Les six règles d’accessibilité' }] },
      { titre: 'Sur les supports',
        planches: [{ src: 'images/jang-id/mockup-telephone.webp', alt: 'Écran de démarrage sur un téléphone' }, { src: 'images/jang-id/mockup-affiche.webp', alt: 'Affiche Jàng IA' }],
        interdits: ['Déformer ou étirer', 'Faire pivoter', 'Changer les couleurs', 'Manquer de contraste', 'Ajouter un effet', 'Recomposer le logo', 'Changer la police'] },
    ],
  },
  {
    id: 'vagues-logo',
    type: 'identite',
    categorie: 'Identité visuelle · Logo et charte',
    annee: '2026',
    titre: 'Mon logo, une vague',
    description:
      'Mon portfolio parle d’eau et de mouvement, il me fallait un symbole à son image. Le mien est fait de deux vagues parallèles, avec un petit crochet à la fin, comme un trait de pinceau qui retombe.',
    client: 'Projet personnel',
    couleur: '#e6f0f4',
    image: 'images/vagues-logo.webp',
    fiche: { role: 'Direction artistique, identité visuelle, logo, charte graphique', outils: 'Direction artistique, construit avec l’IA (Claude)', livrables: 'Logo en 3 dispositions, 8 déclinaisons de couleurs, charte graphique, fichiers SVG, PNG et PDF' },
    hero: { src: 'images/vagues/horizontal.webp', alt: 'Logo de Malick Badiane, deux vagues parallèles', fond: '#e6f0f4' },
    blocs: [
      { titre: 'Le regard', concept: [
        { titre: 'Une idée simple', texte: 'Je voulais un logo simple, mais qu’on reconnaît tout de suite. Pas une lettre : seulement une vague, comme celle du hero de mon site.' },
        { titre: 'Deux vagues', texte: 'Une vague principale qui monte, redescend et monte encore. Une seconde, plus claire, qui la suit sans jamais la toucher.' },
        { titre: 'Un petit crochet', texte: 'La fin de la vague retombe un peu, comme un trait de pinceau. C’est le détail que je tenais à garder.' },
      ] },
      { titre: 'La méthode',
        regles: ['Je fixe l’idée, je juge chaque proposition et je corrige ce qui ne me plaît pas.', 'Le logo a été construit avec Claude : l’IA dessine, c’est moi qui choisis.', 'Rien n’est appliqué sur mon site sans que je l’aie validé.'] },
      { titre: 'Quatre pistes',
        planches: [{ src: 'images/vagues/pistes.webp', alt: 'Quatre pistes de logo : vague montante, trait de pinceau, deux vagues, onde calme' }],
        regles: ['J’ai comparé une vague seule, un trait de pinceau, deux vagues et une onde calme.', 'J’ai gardé les deux vagues : la seconde donne l’idée de l’eau qui coule.', 'Toutes les pistes sont des vagues, sans aucune lettre.'] },
      { titre: 'Le crochet',
        planches: [{ src: 'images/vagues/crochet.webp', alt: 'Trois longueurs de crochet comparées à la version sans crochet' }],
        regles: ['Je voulais que la vague du haut redescende à la fin, comme dans ma première version.', 'J’ai comparé trois longueurs de crochet et gardé la moyenne.', 'L’écart entre les deux vagues reste le même partout, et le trait est arrondi.'] },
      { titre: 'Trois dispositions',
        versions: [
          { nom: 'Horizontal', note: 'Principal', usage: 'En-tête du site, documents, signature de mail.', image: 'images/vagues/v-horizontal.webp', fond: '#e6f0f4' },
          { nom: 'Vertical', note: '', usage: 'Photo de profil, carte de visite, pied de page.', image: 'images/vagues/v-vertical.webp', fond: '#e6f0f4' },
          { nom: 'Négative', note: '', usage: 'Sur océan ou sur un fond sombre.', image: 'images/vagues/v-negatif.webp', fond: '#0b3c5d' },
          { nom: 'Icône', note: '', usage: 'Onglet du navigateur, réseaux sociaux, petits formats.', image: 'images/vagues/v-icone.webp', fond: '#e6f0f4' },
        ],
        planches: [{ src: 'images/vagues/protection.webp', alt: 'Zone de protection et tailles minimales du logo' }],
        regles: ['Le nom s’écrit toujours en entier, sur deux lignes : El Hadji Malick, puis Aidara Badiane.', 'Autour du logo, un espace libre égal à la hauteur d’une majuscule du nom.', 'Jamais sous 16 px pour le symbole, ni sous 160 px de large pour le logo horizontal.'] },
      { titre: 'Huit déclinaisons de couleurs',
        planches: [{ src: 'images/vagues/declinaisons.webp', alt: 'Les huit déclinaisons de couleurs du logo' }] },
      { titre: 'La palette', palette: [
        { nom: 'Encre', role: 'Symbole et textes', hex: '#202124', clair: false },
        { nom: 'Blanc', role: 'Fond principal', hex: '#FFFFFF', clair: true },
        { nom: 'Gris clair', role: 'Fonds secondaires', hex: '#F1F3F4', clair: true },
        { nom: 'Rose', role: 'Accent rare', hex: '#D81E5B', clair: false },
        { nom: 'Océan', role: 'Secondaire', hex: '#0B3C5D', clair: false },
        { nom: 'Écume', role: 'Fond clair', hex: '#E6F0F4', clair: true },
        { nom: 'Sable', role: 'Fond chaud', hex: '#F3EADB', clair: true },
      ] },
      { titre: 'La typographie',
        typo: [
          { nom: 'Nunito', role: 'Le nom et les titres', graisses: 'Bold 700 · ExtraBold 800 · Regular 400', famille: 'Nunito, sans-serif', echantillon: 'El Hadji Malick Aidara Badiane', note: 'Ses bouts arrondis reprennent ceux des vagues, avec un trait de même épaisseur partout. J’ai comparé quatre polices avant de la choisir.' },
        ],
        planches: [{ src: 'images/vagues/polices.webp', alt: 'Quatre polices essayées à côté du logo' }] },
      { titre: 'Sur les supports',
        planches: [{ src: 'images/vagues/supports.webp', alt: 'Le logo en photo de profil, onglet, carte de visite et bannière' }],
        interdits: ['Étirer ou écraser', 'Incliner', 'Ajouter une ombre', 'Changer les couleurs', 'Placer sur un fond chargé', 'Changer la police du nom'] },
    ],
  },
]

export const etapes = [
  {
    titre: 'Le terrain d’abord',
    texte:
      'Avant de dessiner, je parle aux personnes qui vont utiliser le produit et je regarde où elles bloquent.',
  },
  {
    titre: 'Moins, mais mieux',
    texte:
      'Chaque élément doit mériter sa place. Si on peut l’enlever sans rien perdre, je l’enlève.',
  },
  {
    titre: 'Pensé pour être codé',
    texte:
      'Mon passé de développeur m’aide à livrer des maquettes claires, avec des composants que l’équipe peut vraiment construire.',
  },
  {
    titre: 'Accessible à tous',
    texte:
      'Des contrastes lisibles, des boutons faciles à toucher et des textes simples, même sur un petit téléphone.',
  },
]

// Section Outils de l'accueil : regroupés par usage
export const outils = [
  { titre: 'Concevoir', icone: 'frame', texte: 'Des maquettes aux prototypes cliquables, avec des composants que l’équipe peut construire.', liste: [{ nom: 'Figma', icone: 'frame' }] },
  { titre: 'Identité et visuels', icone: 'palette', texte: 'Logos et chartes graphiques sur Illustrator, visuels et retouches sur Photoshop.', liste: [{ nom: 'Illustrator', icone: 'pen-tool' }, { nom: 'Photoshop', icone: 'image' }] },
  { titre: 'Organiser et collaborer', icone: 'workflow', texte: 'Ateliers, tâches et documents partagés pour avancer à plusieurs sans se perdre.', liste: [{ nom: 'Miro', icone: 'sticky-note' }, { nom: 'Trello', icone: 'kanban' }, { nom: 'Google Workspace', icone: 'files' }] },
  { titre: 'Aller plus vite', icone: 'sparkles', texte: 'Les outils d’intelligence artificielle pour explorer, rédiger et construire, avec un regard de designer sur le résultat.', liste: [{ nom: 'Outils d’IA', icone: 'sparkles' }] },
  { titre: 'Et le code', icone: 'code-xml', texte: 'Je sais intégrer mes maquettes moi-même.', liste: [{ nom: 'HTML', icone: 'code-xml' }, { nom: 'CSS', icone: 'layout-template' }, { nom: 'JavaScript', icone: 'braces' }, { nom: 'PHP', icone: 'server' }, { nom: 'Laravel', icone: 'layers' }] },
]

export const jalons = [
  {
    titre: 'Développeur web',
    texte:
      'Après une formation accélérée en développement web, je construisais des applications pour des entreprises à Dakar.',
  },
  {
    titre: 'Le déclic',
    texte:
      'Sur le terrain, les utilisateurs bloquaient. Le problème n’était pas les fonctionnalités, c’était l’interface.',
  },
  {
    titre: 'Formation UI/UX',
    texte:
      'Je me suis formé au design chez Simplon Sénégal, sur des projets réels suivis par un formateur.',
  },
  {
    titre: 'Certifié Google UX',
    texte:
      'En 2026, j’obtiens le certificat Google UX Design. Aujourd’hui, je conçois des produits simples à utiliser.',
  },
]

export const contact = {
  telephone: '+221 78 131 81 76',
  whatsapp: 'https://wa.me/221781318176',
  email: 'elhadjimalickaidara69@gmail.com',
  // Seul LinkedIn est renseigné pour l'instant. Ajouter ici Behance, GitHub, etc. quand les liens existent.
  liens: [{ nom: 'LinkedIn', url: 'https://www.linkedin.com/in/el-hadji-malick-aidara' }],
}

// Page À propos : l'histoire en chapitres (à la première personne, sans tirets)
export const histoireMalick = [
  {
    titre: 'Le code',
    texte: [
      'J’ai commencé par le code. Après une formation accélérée de six mois en développement web, j’ai travaillé chez BIMO-tech, à Dakar, et j’ai construit des applications pour des entreprises.',
      'Bimmo, un logiciel pour les agences immobilières, est celle qui m’a le plus pris. Environ seize mois, presque seul, en partant de presque rien.',
    ],
  },
  {
    titre: 'Le blocage',
    texte: [
      'Un jour, une cliente m’a dit que l’application était exactement ce qu’il lui fallait. Mais elle avait beaucoup de mal à s’en servir. Devant l’écran, elle ne savait pas où aller ni quoi faire en premier. Elle était perdue.',
      'Sur le moment, je n’ai pas compris. Toutes les fonctionnalités étaient là. Aujourd’hui je vois très bien : le problème, c’était l’interface.',
    ],
  },
  {
    titre: 'Le déclic',
    texte: [
      'J’ai voulu devenir plus complet, pas seulement un développeur qui livre du code, mais quelqu’un qui comprend ce que vivent les gens devant son produit.',
      'Je suis donc entré chez Simplon Sénégal, pour apprendre le design.',
    ],
  },
  {
    titre: 'Le design',
    texte: [
      'J’y ai appris l’empathie, les méthodes agiles, et surtout à regarder d’abord où les gens bloquent avant de dessiner quoi que ce soit.',
      'Mes projets sont nés de là : une app pour apprendre l’IA en wolof et en français, un concept de boutique de meubles, et mon identité visuelle.',
    ],
    liens: [
      { texte: 'Jàng IA', href: '#/projets/jang-ia' },
      { texte: 'Kër', href: '#/projets/ker' },
      { texte: 'AIRA Design', href: '#/projets/aira-design' },
    ],
  },
  {
    titre: 'Aujourd’hui',
    texte: [
      'Je me considère maintenant plus comme un designer que comme un développeur. Mon passé de développeur m’aide : je livre des maquettes claires, que l’équipe peut vraiment construire.',
      'J’ai le certificat Google UX Design depuis novembre 2026, et ma certification Simplon arrive en janvier 2027. Je suis polyvalent, et je cherche un poste en entreprise ou des missions en freelance.',
    ],
  },
]

// Certifications montrées sur la page À propos. Pour afficher le certificat Simplon,
// déposer l'image dans public/images et renseigner `image` ci-dessous.
export const certifs = [
  {
    titre: 'Google UX Design',
    meta: 'Certificat professionnel · Coursera · 15 novembre 2026',
    image: 'images/certificat-google-ux.webp',
    lien: 'https://coursera.org/verify/professional-cert/217X0I9F3QHJ',
  },
  {
    titre: 'Simplon Sénégal, UX/UI Design',
    meta: 'Certification · janvier 2027',
    image: '',
    lien: '',
  },
]

// Page Contact : demande guidée en 5 étapes. Rien n'est envoyé en cachette :
// à la fin, WhatsApp ou le mail s'ouvre avec le message déjà écrit.
export const demande = {
  besoins: [
    { id: 'interface', titre: 'Concevoir une application ou un site', detail: 'Recherche, maquettes, prototype', suite: 'projet' },
    { id: 'ameliorer', titre: 'Améliorer un produit existant', detail: 'Audit UX, refonte d’écrans', suite: 'projet' },
    { id: 'identite', titre: 'Créer une identité visuelle', detail: 'Logo, charte graphique, supports', suite: 'projet' },
    { id: 'poste', titre: 'Me proposer un poste ou une collaboration', detail: 'Entreprise, stage, mission', suite: 'poste' },
    { id: 'autre', titre: 'Autre chose', detail: 'Dites-m’en plus à l’étape suivante', suite: 'projet' },
  ],
  etat: {
    projet: {
      question: 'Où en est votre projet ?',
      choix: ['C’est encore une idée', 'J’ai déjà un cahier des charges', 'Le produit existe, il faut l’améliorer', 'Je ne sais pas encore'],
    },
    poste: {
      question: 'Quel type de collaboration ?',
      choix: ['Un poste en entreprise', 'Un stage', 'Une mission freelance', 'On en parle ensemble'],
    },
  },
}

// Assistant Aira : une base de réponses écrites à la main (aucune IA, aucun serveur).
// Aira lit la question, repère les mots clés (`mots`) et donne la réponse qui correspond le mieux.
// Pour ajouter un sujet : copier un bloc et changer q (bouton), mots, r (réponse), lien.
export const aira = {
  accueil: 'Bonjour, je suis Aira. Posez-moi une question sur Malick, ou choisissez un sujet ci-dessous.',
  inconnu: 'Je n’ai pas la réponse à celle-là. Je peux vous parler de ses projets, de ses compétences, de sa formation ou de sa disponibilité. Pour tout le reste, le mieux est de lui écrire.',
  savoir: [
    { q: 'Qui est Malick ?', mots: ['qui', 'malick', 'presente', 'presentation', 'designer', 'badiane'], r: 'Malick est designer UI/UX à Dakar. Il vient du développement web, s’est formé au design chez Simplon Sénégal et a obtenu le certificat Google UX Design.', lien: { texte: 'Lire son histoire', href: '#/a-propos' } },
    { q: 'Que sait-il faire ?', mots: ['faire', 'competence', 'sait', 'service', 'propose', 'expertise', 'metier', 'specialite'], r: 'Comprendre les utilisateurs sur le terrain, dessiner des maquettes et des prototypes sur Figma, créer une identité visuelle, et intégrer en HTML, CSS et JavaScript.', lien: { texte: 'Voir les projets', href: '#/projets' } },
    { q: 'Quels outils utilise-t-il ?', mots: ['outil', 'figma', 'illustrator', 'photoshop', 'miro', 'trello', 'workspace', 'drive', 'intelligence', 'logiciel', 'html', 'css', 'javascript', 'laravel', 'php', 'integration', 'integrer', 'code', 'coder', 'developpeur'], r: 'Figma pour les maquettes et les prototypes, Illustrator pour les logos et les identités visuelles, Photoshop pour les visuels, Miro, Trello et Google Workspace pour s’organiser, et les outils d’intelligence artificielle pour aller plus vite. Côté code : HTML, CSS, JavaScript, PHP et Laravel.' },
    { q: 'Montrez-moi un projet', mots: ['projet', 'travaux', 'portfolio', 'realisation', 'montre', 'montrer', 'exemple', 'meilleur', 'voir'], r: 'Commencez par Jàng IA : une application qui apprend l’IA aux adultes, en wolof ou en français. C’est son projet le plus complet. Il y en a quatre autres dans la galerie.', lien: { texte: 'Ouvrir Jàng IA', href: '#/projets/jang-ia' } },
    { q: 'C’est quoi Jàng IA ?', mots: ['jang', 'ia', 'apprendre', 'adultes', 'wolof', 'application', 'app'], r: 'Une application mobile qui apprend l’IA aux adultes : commerçants, couturières, personnes qui se méfient des écrans. Le compagnon Jàng parle wolof ou français, et les cours sont des petits jeux.', lien: { texte: 'Voir l’étude de cas', href: '#/projets/jang-ia' } },
    { q: 'C’est quoi Kër ?', mots: ['ker', 'boutique', 'catalogue', 'panier', 'ecommerce', 'achat', 'commande', 'meuble', 'maison'], r: 'Un concept d’application mobile : un catalogue pour la maison, avec la livraison annoncée dès le début et des moyens de paiement d’ici, comme Wave et Orange Money.', lien: { texte: 'Voir Kër', href: '#/projets/ker' } },
    { q: 'Qu’est-ce qu’AIRA ?', mots: ['aira', 'identite', 'logo', 'charte', 'marque', 'symbole', 'oeil'], r: 'AIRA est la signature de designer de Malick. Son symbole est un caractère inspiré de la calligraphie, avec un œil au centre : celui qui observe avant de créer. C’est aussi le nom de son projet d’agence de design, encore en préparation.', lien: { texte: 'Voir l’identité AIRA', href: '#/projets/aira-design' } },
    { q: 'Quelle est sa méthode ?', mots: ['methode', 'demarche', 'processus', 'travaille', 'facon', 'terrain', 'accessible', 'accessibilite', 'philosophie'], r: 'Quatre idées : le terrain d’abord, moins mais mieux, des maquettes pensées pour être codées, et une accessibilité pour tous (contrastes lisibles, gros boutons, textes simples).', lien: { texte: 'Voir sa méthode', href: '#methode' } },
    { q: 'Où s’est-il formé ?', mots: ['formation', 'simplon', 'ecole', 'etude', 'etudes', 'diplome', 'forme', 'appris', 'apprentissage', 'universite'], r: 'Chez Simplon Sénégal, en formation UI/UX, sur des projets réels suivis par un formateur. Avant cela, une formation accélérée de six mois en développement web.', lien: { texte: 'Lire son parcours', href: '#/a-propos' } },
    { q: 'Quelles certifications a-t-il ?', mots: ['certificat', 'certification', 'certifie', 'google', 'coursera', 'ux design'], r: 'Il a le certificat Google UX Design, obtenu en novembre 2026. La certification Simplon UX/UI est attendue en janvier 2027.', lien: { texte: 'Voir les certifications', href: '#/a-propos' } },
    { q: 'Quel est son parcours ?', mots: ['parcours', 'histoire', 'declic', 'avant', 'bimmo', 'bimo', 'bimotech', 'passe', 'debut', 'commence'], r: 'Il a commencé par le code et construit Bimmo, un logiciel pour agences immobilières. Une cliente ne savait pas où cliquer : le problème était l’interface, pas les fonctions. C’est ce qui l’a conduit vers le design.', lien: { texte: 'Lire l’histoire complète', href: '#/a-propos' } },
    { q: 'Est-il disponible ?', mots: ['disponible', 'disponibilite', 'recrute', 'recrutement', 'embauche', 'poste', 'emploi', 'mission', 'freelance', 'stage', 'travailler', 'collaborer', 'collaboration', 'cdi'], r: 'Oui. Malick cherche un poste en entreprise ou des missions en freelance, depuis Dakar.', lien: { texte: 'Lui écrire', href: '#/contact' } },
    { q: 'Comment le contacter ?', mots: ['contact', 'contacter', 'joindre', 'ecrire', 'whatsapp', 'mail', 'email', 'telephone', 'numero', 'appeler', 'linkedin', 'message'], r: 'Le plus rapide est WhatsApp. La page Contact prépare le message pour vous en quelques questions : il reste à appuyer sur envoyer.', lien: { texte: 'Aller à la page Contact', href: '#/contact' } },
    { q: 'Où est-il basé ?', mots: ['ou', 'dakar', 'senegal', 'ville', 'habite', 'base', 'pays', 'localisation', 'distance', 'remote', 'distance'], r: 'À Dakar, au Sénégal. Il peut travailler avec des équipes d’ici ou à distance.' },
    { q: 'Quelles langues parle-t-il ?', mots: ['langue', 'langues', 'wolof', 'francais', 'anglais', 'parle'], r: 'Le français, couramment, et le wolof, sa langue maternelle.' },
    { q: 'Combien ça coûte ?', mots: ['prix', 'tarif', 'tarifs', 'cout', 'combien', 'devis', 'budget', 'payer', 'facture'], r: 'Le prix dépend du projet. Le plus simple est de décrire votre besoin à Malick : il vous répond avec une proposition.', lien: { texte: 'Décrire mon besoin', href: '#/contact' } },
    { q: 'Où trouver son CV ?', mots: ['cv', 'curriculum', 'telecharger', 'pdf'], r: 'Son CV se télécharge avec le bouton « Télécharger mon CV », en haut de la page d’accueil.', lien: { texte: 'Aller à l’accueil', href: '#accueil' } },
    { masque: true, mots: ['bonjour', 'salut', 'hello', 'bonsoir', 'coucou', 'salam'], r: 'Bonjour ! Que voulez-vous savoir sur Malick ?' },
    { masque: true, mots: ['merci', 'super', 'parfait', 'top'], r: 'Avec plaisir. Si vous voulez lui parler directement, la page Contact est là.', lien: { texte: 'Page Contact', href: '#/contact' } },
  ],
}
