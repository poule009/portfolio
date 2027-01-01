// Tous les textes et projets du site sont ici.
// Pour ajouter un projet : copier un bloc dans `projets`, changer les textes.
// Les images se déposent dans le dossier public/images.

export const projets = [
  {
    id: 'jang-ia',
    famille: 'ux', // filtre de la page Projets : 'ux' ou 'identite'
    categorie: 'Étude de cas UX/UI',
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
    famille: 'ux', // filtre de la page Projets : 'ux' ou 'identite'
    categorie: 'Concept UI, application mobile',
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
    famille: 'identite', // filtre de la page Projets : 'ux' ou 'identite'
    type: 'identite',
    categorie: 'Identité visuelle, logo et charte',
    annee: '2026',
    titre: 'AIRA Design',
    description:
      'AIRA est une signature de designer. Son symbole part d’un caractère d’inspiration calligraphique, au centre duquel s’ouvre un œil : celui qui observe avant de créer.',
    client: 'Préincubation Simplon',
    site: 'https://poule009.github.io/site-AIRA/',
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
        { nom: 'Poppins', role: 'Tous les textes', graisses: 'Regular 400, Medium 500', famille: 'Poppins, sans-serif', echantillon: 'Créer avec attention', note: 'Une linéale géométrique dont les formes rondes répondent au cercle de l’œil.' },
        { nom: 'Chakra Petch', role: 'Réservée au logo', graisses: 'SemiBold 600, Medium 500', famille: '"Chakra Petch", sans-serif', echantillon: 'AIRA DESIGN', note: 'Ses coupes à 45° et son épaisseur régulière reprennent les règles du symbole.' },
      ] },
      { titre: 'Le logo en situation',
        planches: [{ src: 'images/aira/mockup-carte.webp', alt: 'Carte de visite' }, { src: 'images/aira/mockup-macbook.webp', alt: 'Écran d’ordinateur' }, { src: 'images/aira/mockup-telephone.webp', alt: 'Écran de téléphone' }, { src: 'images/aira/mockup-tablette.webp', alt: 'Écran de tablette' }] },
      { titre: 'Le logo animé', video: { src: 'images/aira/logo-anime.mp4', affiche: 'images/aira/logo-anime.webp', alt: 'Animation du logo AIRA' } },
      { titre: 'Sur les supports',
        planches: [{ src: 'images/aira/elements.webp', alt: 'Éléments graphiques tirés du symbole' }, { src: 'images/aira/banniere-claire.webp', alt: 'Bannière LinkedIn claire' }, { src: 'images/aira/banniere-sombre.webp', alt: 'Bannière LinkedIn sombre' }],
        interdits: ['Déformer ou étirer', 'Pivoter', 'Changer les couleurs', 'Ajouter ombres ou effets', 'Placer sur un fond sans contraste', 'Réorganiser les éléments'] },
    ],
  },
  {
    id: 'aira-site',
    famille: 'ux', // filtre de la page Projets : 'ux' ou 'identite'
    type: 'identite',
    categorie: 'Site web, wireframes et maquettes',
    annee: '2026',
    titre: 'AIRA, le site',
    description:
      'Le site d’une agence de design UI/UX à la demande, pensé pour qu’une agence tech comprenne vite ce qu’elle achète, à quel prix et en combien de temps.',
    client: 'Préincubation Simplon',
    couleur: '#fbf3ef',
    image: 'images/aira-site.webp',
    fiche: { role: 'Wireframes, maquettes, parcours client, intégration', outils: 'Figma, intégration avec l’IA (Claude)', livrables: 'Site, devis en ligne, audit UX express, espace client, administration' },
    site: 'https://poule009.github.io/site-AIRA/',
    hero: { plein: true, src: 'images/aira-site/hero.webp', alt: 'Le site AIRA sur un téléphone', fond: '#1c1c1c' },
    blocs: [
      { titre: 'Le point de départ', concept: [
        { titre: 'Le constat', texte: 'Beaucoup d’agences tech sénégalaises ont des écrans qui bloquent leurs utilisateurs, et peu de temps ou de designers pour les corriger.' },
        { titre: 'La promesse', texte: '« Trouver ce qui bloque, dessiner ce qui coule. » Concevoir, tester, corriger.' },
        { titre: 'L’enquête', texte: 'Un questionnaire auprès de 8 structures, du 28 octobre au 5 novembre 2026, a guidé les offres et les mots du site.' },
      ] },
      { titre: 'Sur le téléphone', legende: 'Écran', ratio: '390 / 844', ecrans: ['images/aira-site/tel-accueil.webp', 'images/aira-site/tel-offres.webp', 'images/aira-site/tel-devis.webp', 'images/aira-site/tel-audit.webp', 'images/aira-site/tel-travaux.webp'] },
      { titre: 'Sur l’ordinateur', planches: [{ src: 'images/aira-site/mockup-macbook.webp', alt: 'L’accueil sur un ordinateur' }, { src: 'images/aira-site/bureau-offres.webp', alt: 'Les offres' }, { src: 'images/aira-site/bureau-devis.webp', alt: 'Le devis' }, { src: 'images/aira-site/bureau-travaux.webp', alt: 'Les travaux' }] },
      { titre: 'Des prix annoncés', regles: ['Quatre offres, avec un prix de départ visible avant de laisser ses coordonnées.', 'Le devis se construit étape par étape et la fourchette se précise à chaque réponse.', 'L’audit UX express coûte 200 000 FCFA.'] },
      { titre: 'Derrière le site', concept: [
        { titre: 'L’espace client', texte: 'Le client suit son dossier, du devis au paiement. Le paiement fonctionne en mode test.' },
        { titre: 'L’administration', texte: 'Chaque demande arrive au même endroit, pour répondre et suivre chaque étape.' },
        { titre: 'L’assistante', texte: 'Aira répond aux visiteurs sur les pages du site.' },
      ] },
    ],
  },
  {
    id: 'jang-identite',
    famille: 'identite', // filtre de la page Projets : 'ux' ou 'identite'
    type: 'identite',
    categorie: 'Identité visuelle, logo et charte',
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
        { nom: 'Indigo', role: 'La voix, 30 %', hex: '#1F2B6C', clair: false },
        { nom: 'Crème', role: 'Le fond, 60 %', hex: '#FFF6E8', clair: true },
        { nom: 'Mangue', role: 'L’action, 10 %', hex: '#FFB627', clair: true },
        { nom: 'Piment', role: 'Alerte arnaque', hex: '#D9481F', clair: false },
        { nom: 'Feuille', role: 'Réussite', hex: '#1E8A5E', clair: false },
        { nom: 'Gris ardoise', role: 'Texte secondaire', hex: '#4A5872', clair: false },
      ] },
      { titre: 'La typographie',
        typo: [
          { nom: 'Poppins', role: 'Une seule famille', graisses: 'Bold, Medium, Regular', famille: 'Poppins, sans-serif', echantillon: 'Apprendre l’IA pas à pas', note: 'Ronde et géométrique comme Jang, avec des minuscules hautes, lisibles même petites. L’échelle des tailles se multiplie par 1,39, un rapport tiré du logo.' },
        ],
        planches: [{ src: 'images/jang-id/echelle.webp', alt: 'L’échelle typographique' }, { src: 'images/jang-id/typo-regles.webp', alt: 'Règles et interdits de la typographie' }] },
      { titre: 'Jang et l’app',
        planches: [{ src: 'images/jang-id/compagnon.webp', alt: 'Construction de Jang' }, { src: 'images/jang-id/expressions.webp', alt: 'Les neuf expressions de Jang' }, { src: 'images/jang-id/formes.webp', alt: 'Formes, bulles et boutons' }, { src: 'images/jang-id/accessibilite.webp', alt: 'Les six règles d’accessibilité' }] },
      { titre: 'Sur les supports',
        planches: [{ src: 'images/jang-id/mockup-telephone.webp', alt: 'Écran de démarrage sur un téléphone' }, { src: 'images/jang-id/mockup-affiche.webp', alt: 'Affiche Jàng IA' }, { src: 'images/jang-id/mockup-tshirt.webp', alt: 'T-shirt' }, { src: 'images/jang-id/mockup-carte.webp', alt: 'Cartes' }, { src: 'images/jang-id/mockup-macbook.webp', alt: 'Écran d’ordinateur' }],
        interdits: ['Déformer ou étirer', 'Faire pivoter', 'Changer les couleurs', 'Manquer de contraste', 'Ajouter un effet', 'Recomposer le logo', 'Changer la police'] },
    ],
  },
  {
    id: 'kittoum',
    famille: 'identite',
    type: 'identite',
    categorie: 'Identité visuelle, logo et charte',
    annee: '2026',
    titre: 'KitTOUM',
    description:
      'KitTOUM est une agence de gestion locative à Dakar. Son logo s’inspire du toit des cases de Casamance. Ses couleurs sont le bleu et le sable.',
    client: 'Agence de gestion locative, Dakar',
    site: 'https://poule009.github.io/Site-Kittoum/',
    couleur: '#163a8c',
    image: 'images/kittoum.webp',
    fiche: { role: 'Identité visuelle, logo, charte graphique et supports', outils: 'Illustrator, Photoshop, Google Fonts, Pinterest', livrables: 'Logo, charte de 18 pages, supports imprimés et digitaux' },
    hero: { src: 'images/kittoum/nom-seul.webp', alt: 'Logo KitTOUM', fond: '#f5f5f7' },
    blocs: [
      { titre: 'L’idée',
        planches: [{ src: 'images/kittoum/histoire.webp', mobile: 'images/kittoum/histoire-tel.webp', alt: 'Les deux T inspirés de la case à impluvium de Casamance' }, { src: 'images/kittoum/construction.webp', mobile: 'images/kittoum/construction-tel.webp', alt: 'Construction de l’icône' }] },
      { titre: 'Le logo',
        planches: [{ src: 'images/kittoum/logo.webp', mobile: 'images/kittoum/logo-tel.webp', alt: 'Les versions du logo' }, { src: 'images/kittoum/interdits.webp', mobile: 'images/kittoum/interdits-tel.webp', alt: 'Les usages à éviter' }],
        regles: ['Le nom seul est le logo principal.', 'L’icône sert aux petits formats, comme une photo de profil, un onglet ou un tampon.'] },
      { titre: 'Le style', palette: [
        { nom: 'Bleu', role: 'La marque', hex: '#163A8C', clair: false },
        { nom: 'Blanc', role: 'Le fond', hex: '#FFFFFF', clair: true },
        { nom: 'Gris', role: 'Les blocs', hex: '#F5F5F7', clair: true },
        { nom: 'Sable', role: 'Les détails', hex: '#EBD6AC', clair: true },
      ],
        typo: [
          { nom: 'Outfit', role: '', graisses: 'SemiBold, Regular', famille: 'Outfit, sans-serif', echantillon: 'Votre bien, bien géré', note: 'Gratuite sur Google Fonts.' },
        ],
        planches: [{ src: 'images/kittoum/signes.webp', mobile: 'images/kittoum/signes-tel.webp', alt: 'Les trois signes de la marque, le toit, l’angle et le point' }] },
      { titre: 'Les supports',
        planches: [{ src: 'images/kittoum/carte.webp', alt: 'Cartes de visite' }, { src: 'images/kittoum/quittances.webp', alt: 'Carnet de quittances de loyer' }, { src: 'images/kittoum/panneau.webp', alt: 'Panneau À louer' }, { src: 'images/kittoum/tshirts.webp', alt: 'T-shirts de l’équipe' }, { src: 'images/kittoum/entete.webp', alt: 'Papier à en-tête' }, { src: 'images/kittoum/whatsapp.webp', alt: 'Profil WhatsApp' }] },
    ],
  },
  {
    id: 'kittoum-affiches',
    famille: 'print',
    type: 'identite',
    categorie: 'Affiches et print',
    annee: '2026',
    titre: 'Affiches KitTOUM',
    description: 'Deux affiches pour une agence de gestion locative à Dakar, l’une pour les propriétaires qui vivent loin, l’autre sur le suivi du bien.',
    client: 'Agence de gestion locative, Dakar',
    couleur: '#ebd6ac',
    image: 'images/kittoum-affiches.webp',
    fiche: { role: 'Conception et réalisation', outils: 'Photoshop, Pinterest', livrables: 'Deux affiches en calques modifiables, prêtes à imprimer en A3' },
    hero: { src: 'images/kittoum/affiches-hero.webp', alt: 'Les deux affiches KitTOUM', fond: '#ebd6ac' },
    affiches: [
      { src: 'images/kittoum/affiche-lunettes.webp', titre: 'Vous à Paris, l’œil sur Dakar', ratio: '1600 / 2263' },
      { src: 'images/kittoum/affiche-rideau.webp', titre: 'Loué, encaissé, suivi', ratio: '1600 / 2263' },
    ],
    blocs: [],
  },
  {
    id: 'kittoum-site',
    famille: 'ux',
    type: 'identite',
    categorie: 'Site web',
    annee: '2026',
    titre: 'KitTOUM, le site',
    description: 'Le site d’une agence de gestion locative à Dakar, pour louer ou acheter avec le prix affiché.',
    client: 'Agence de gestion locative, Dakar',
    couleur: '#163a8c',
    image: 'images/kittoum-site.webp',
    fiche: { role: 'Conception et intégration', outils: 'Intégration avec l’IA (Claude)', livrables: 'Site en ligne, version téléphone et ordinateur' },
    site: 'https://poule009.github.io/Site-Kittoum/',
    hero: { plein: true, src: 'images/kittoum-site/hero.webp', alt: 'Le site KitTOUM sur un téléphone', fond: '#1c1c1c' },
    blocs: [
      { titre: 'Sur le téléphone', legende: 'Écran', ratio: '390 / 844', ecrans: ['images/kittoum-site/tel-accueil.webp', 'images/kittoum-site/tel-louer.webp', 'images/kittoum-site/tel-acheter.webp', 'images/kittoum-site/tel-bien.webp'] },
      { titre: 'Sur l’ordinateur', planches: [{ src: 'images/kittoum-site/mockup-macbook.webp', alt: 'L’accueil sur un ordinateur' }, { src: 'images/kittoum-site/bureau-biens.webp', alt: 'Les biens du moment' }] },
      { titre: 'Les choix', regles: ['On loue pour quelques jours, quelques mois ou un an et plus.', 'On achète une maison ou un terrain.', 'Des icônes accompagnent les mots pour être compris sans tout lire.', 'Sept personnes ont testé le site.'] },
    ],
  },
  {
    id: 'aira-affiches',
    famille: 'print',
    type: 'identite',
    categorie: 'Affiches et print',
    annee: '2026',
    titre: 'Affiche AIRA',
    description: 'Une affiche pour faire connaître AIRA aux agences tech.',
    client: 'AIRA Design, Dakar',
    couleur: '#1c1220',
    image: 'images/aira-affiches.webp',
    fiche: { role: 'Conception de l’affiche', livrables: 'Une affiche' },
    hero: { plein: true, src: 'images/aira-affiches/hero.webp', alt: 'Affiche AIRA, Ne soyez pas juste présents', fond: '#1c1220' },
    affiches: [{ src: 'images/aira-affiches/affiche.webp', titre: 'Ne soyez pas juste présents', ratio: '1280 / 1600' }],
    blocs: [],
  },
  {
    id: 'foret-des-lueurs',
    famille: 'print',
    type: 'identite',
    categorie: 'Couverture de livre',
    titre: 'La Forêt des lueurs',
    description: 'Une couverture de livre et sa mise en situation.',
    couleur: '#1d2d44',
    image: 'images/print/livre-carre.webp',
    fiche: {},
    affiches: [
      { src: 'images/print/couverture.webp', titre: 'La couverture', ratio: '1131 / 1600' },
      { src: 'images/print/livre.webp', titre: 'Le livre', ratio: '1600 / 1067' },
    ],
    blocs: [],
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
  { titre: 'Concevoir', icone: 'frame', texte: 'Des maquettes aux prototypes cliquables, avec des composants que l’équipe peut construire.', liste: [{ nom: 'Figma', logo: 'figma' }] },
  { titre: 'Identité et visuels', icone: 'palette', texte: 'Logos et chartes graphiques sur Illustrator, visuels et retouches sur Photoshop.', liste: [{ nom: 'Illustrator', logo: 'illustrator' }, { nom: 'Photoshop', logo: 'photoshop' }] },
  { titre: 'Organiser et collaborer', icone: 'workflow', texte: 'Ateliers, tâches et documents partagés pour avancer à plusieurs sans se perdre.', liste: [{ nom: 'Miro', logo: 'miro' }, { nom: 'Trello', logo: 'trello' }, { nom: 'Google Workspace', logo: 'google-workspace' }] },
  { titre: 'Aller plus vite', icone: 'sparkles', texte: 'Les outils d’intelligence artificielle pour explorer, rédiger et construire, avec un regard de designer sur le résultat.', liste: [{ nom: 'Outils d’IA', icone: 'sparkles' }] },
  { titre: 'Et le code', icone: 'code-xml', texte: 'Je sais intégrer mes maquettes moi-même.', liste: [{ nom: 'HTML', logo: 'html' }, { nom: 'CSS', logo: 'css' }, { nom: 'JavaScript', logo: 'javascript' }, { nom: 'PHP', logo: 'php' }, { nom: 'Laravel', logo: 'laravel' }] },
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
  liens: [{ nom: 'LinkedIn', url: 'https://www.linkedin.com/in/el-hadji-malick-aidara' }, { nom: 'TikTok', url: 'https://www.tiktok.com/@aira.design.sn' }],
}

// Page À propos : l'histoire en chapitres (à la première personne, sans tirets)
export const histoireMalick = [
  {
    titre: 'Le code',
    texte: [
      'J’ai commencé par le code, avec une formation de six mois en développement web. J’ai ensuite construit Bimmo, un logiciel pour les agences immobilières, presque seul.',
    ],
  },
  {
    titre: 'Le blocage',
    texte: [
      'Une cliente m’a dit que l’application était exactement ce qu’il lui fallait. Pourtant, devant l’écran, elle était perdue. Toutes les fonctionnalités étaient là : le problème, c’était l’interface.',
    ],
  },
  {
    titre: 'Le déclic',
    texte: [
      'Je voulais comprendre ce que vivent les gens devant un produit. Je suis donc entré chez Simplon Sénégal pour apprendre le design.',
    ],
  },
  {
    titre: 'Le design',
    texte: [
      'J’y ai appris à regarder où les gens bloquent avant de dessiner. Mes projets sont nés de là : une application pour apprendre l’IA en wolof et en français, un concept de boutique de meubles et mon identité visuelle.',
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
      'Je suis designer UI/UX. Mon passé de développeur m’aide à livrer des maquettes que l’équipe peut vraiment construire. Je cherche un poste en entreprise ou des missions en freelance.',
    ],
  },
]

// Certifications montrées sur la page À propos. Pour afficher le certificat Simplon,
// déposer l'image dans public/images et renseigner `image` ci-dessous.
export const certifs = [
  {
    titre: 'Google UX Design',
    meta: 'Certificat professionnel Coursera, 15 novembre 2026',
    image: 'images/certificat-google-ux.webp',
    lien: 'https://coursera.org/verify/professional-cert/217X0I9F3QHJ',
  },
  {
    titre: 'Simplon Sénégal, UX/UI Design',
    meta: 'Certification, janvier 2027',
    image: '',
    lien: '',
  },
]

// Page Contact : deux touches, rien à écrire. Le message part déjà rédigé
// dans WhatsApp ou le mail, qui donnent d'eux-mêmes le numéro ou l'adresse.
export const demande = {
  besoins: [
    { id: 'site', titre: 'Un site ou une application', message: 'Bonjour Malick, j’ai besoin d’un site ou d’une application.' },
    { id: 'ameliorer', titre: 'Améliorer un produit existant', message: 'Bonjour Malick, je voudrais améliorer un produit existant.' },
    { id: 'identite', titre: 'Un logo ou une identité visuelle', message: 'Bonjour Malick, j’ai besoin d’un logo ou d’une identité visuelle.' },
    { id: 'recruter', titre: 'Recruter Malick (poste, stage, mission)', message: 'Bonjour Malick, je voudrais vous parler d’un poste, d’un stage ou d’une mission.' },
    { id: 'autre', titre: 'Autre chose', message: 'Bonjour Malick, j’ai un projet à vous présenter.' },
  ],
}

// Assistant Aira : réponses écrites à la main, et une IA pour les questions libres
// quand l'adresse du relais (relais/worker.js) est renseignée. Sinon, ou en cas de panne,
// Aira lit la question, repère les mots clés (`mots`) et donne la réponse qui correspond le mieux.
// Pour ajouter un sujet : copier un bloc et changer q (bouton), mots, r (réponse), lien.
export const aira = {
  relais: 'https://aira.elhadjimalickaidara69.workers.dev', // adresse du relais Cloudflare, ex. https://aira.xxx.workers.dev
  accueil: 'Bonjour, je suis Aira. Une question sur Malick ?',
  inconnu: 'Je n’ai pas la réponse à celle-là. Je peux vous parler de ses projets, de sa disponibilité ou des bases du design. Pour tout le reste, le mieux est de lui écrire.',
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
    { q: 'Est-il disponible ?', mots: ['disponible', 'disponibilite', 'recrute', 'recrutement', 'embauche', 'poste', 'emploi', 'mission', 'freelance', 'stage', 'travailler', 'collaborer', 'collaboration', 'cdi'], r: 'Oui, à partir du 1er janvier 2027. Malick cherche un CDI ou un CDD de designer UI/UX ou graphique, de préférence à distance.', lien: { texte: 'Lui écrire', href: '#/contact' } },
    { q: 'Comment le contacter ?', mots: ['contact', 'contacter', 'joindre', 'ecrire', 'whatsapp', 'mail', 'email', 'telephone', 'numero', 'appeler', 'linkedin', 'message'], r: 'Le plus rapide est WhatsApp. La page Contact prépare le message pour vous : il reste à appuyer sur envoyer.', lien: { texte: 'Aller à la page Contact', href: '#/contact' } },
    { q: 'Où est-il basé ?', mots: ['ou', 'dakar', 'senegal', 'ville', 'habite', 'base', 'pays', 'localisation', 'distance', 'remote', 'distance'], r: 'À Dakar, au Sénégal. Il peut travailler avec des équipes d’ici ou à distance.' },
    { q: 'Quelles langues parle-t-il ?', mots: ['langue', 'langues', 'wolof', 'francais', 'anglais', 'parle'], r: 'Le français, couramment, et le wolof, sa langue maternelle.' },
    { q: 'Combien ça coûte ?', mots: ['prix', 'tarif', 'tarifs', 'cout', 'combien', 'devis', 'budget', 'payer', 'facture'], r: 'Le prix dépend du projet. Le plus simple est de décrire votre besoin à Malick : il vous répond avec une proposition.', lien: { texte: 'Décrire mon besoin', href: '#/contact' } },
    { q: 'Où trouver son CV ?', mots: ['cv', 'curriculum', 'telecharger', 'pdf'], r: 'Son CV se télécharge avec le bouton « Télécharger mon CV », en haut de la page d’accueil.', lien: { texte: 'Aller à l’accueil', href: '#accueil' } },
    // Conseils design : répondent quand l’IA est absente ou a atteint sa limite
    { masque: true, mots: ['contraste', 'lisible', 'lisibilite', 'wcag'], r: 'Contraste (WCAG 2.2, niveau AA) : au moins 4,5:1 pour le texte normal, 3:1 pour le grand texte et les éléments d’interface.' },
    { masque: true, mots: ['taille','bouton','boutons','taille bouton', 'taille des boutons', 'taille d un bouton', 'cible', 'tactile', 'toucher'], r: 'Boutons : 24 px au minimum (WCAG), visez 44 pt sur iPhone et 48 dp sur Android, avec de l’espace entre eux.' },
    { masque: true, mots: ['police', 'typo', 'typographie', 'taille du texte', 'interligne'], r: 'Texte courant autour de 16 à 17, interligne de 1,4 à 1,6, lignes de 45 à 75 caractères, et deux polices au maximum.' },
    { masque: true, mots: ['couleur', 'couleurs', 'palette'], r: 'Une couleur dominante, une secondaire et une couleur d’accent utilisée peu. Vérifiez le contraste, et ne dites jamais une information par la couleur seule.' },
    { masque: true, mots: ['espacement', 'espace entre', 'marge', 'grille', 'alignement'], r: 'Utilisez une échelle régulière (multiples de 4 ou 8). Rapprochez ce qui va ensemble, alignez, et laissez respirer.' },
    { masque: true, mots: ['formulaire', 'champ', 'champs'], r: 'Formulaire : une colonne, un libellé toujours visible, et l’erreur à côté du champ avec la solution.' },
    { masque: true, mots: ['navigation', 'menu mobile', 'barre du bas', 'mobile first', 'ecran mobile'], r: 'Sur mobile : les actions importantes à portée du pouce, et une navigation en bas avec 3 à 5 entrées.' },
    { masque: true, mots: ['rendre','mon site','accessibilite', 'accessible', 'daltonien', 'clavier'], r: 'Accessibilité : texte bien contrasté, grandes cibles, focus visible au clavier, pas d’information par la couleur seule, et possibilité de réduire les animations.' },
    { masque: true, mots: ['etat vide', 'chargement', 'message d erreur', 'etats d un ecran'], r: 'Pour chaque écran, prévoyez quatre états : vide, chargement, erreur et succès.' },
    { masque: true, mots: ['entretien', 'interview', 'questions utilisateur'], r: 'Entretien utilisateur : des questions ouvertes sur du vécu (« racontez la dernière fois que… »), sans proposer la réponse.' },
    { masque: true, mots: ['test utilisateur', 'test d utilisabilite', 'tester', 'testeurs', 'combien de personnes'], r: 'Test d’utilisabilité : 5 personnes par public repèrent la plupart des gros problèmes. Donnez une tâche, observez, n’aidez pas.' },
    { masque: true, mots: ['ux', 'experience utilisateur', 'recherche utilisateur', 'wireframe', 'etapes ux', 'commencer une application', 'concevoir'], r: 'En UX : comprendre, définir le problème, explorer des idées, puis tester et livrer. Les wireframes d’abord, les couleurs ensuite.' },
    { masque: true, mots: ['heuristique', 'heuristiques', 'nielsen', 'ergonomie'], r: 'Les repères de Nielsen : montrer l’état du système, parler comme l’utilisateur, permettre d’annuler, rester cohérent, prévenir les erreurs et garder un design sobre.' },
    { masque: true, mots: ['logo','un logo', 'bon logo', 'creer un logo', 'faire un logo'], r: 'Un bon logo est simple, reconnaissable en petit, lisible en une seule couleur et dessiné en vectoriel.' },
    { masque: true, mots: ['charte graphique', 'une charte'], r: 'Une charte réunit le logo, les couleurs avec leurs codes, les polices, les règles d’usage et des exemples.' },
    { masque: true, mots: ['impression', 'imprimer', 'imprimeur', 'dpi', 'cmjn', 'fond perdu'], r: 'Impression : 300 dpi, mode CMJN, environ 3 mm de fond perdu, texte loin des bords. Confirmez avec votre imprimeur.' },
    { masque: true, mots: ['svg', 'png', 'webp', 'format d image', 'exporter'], r: 'Pour l’écran, travaillez en RVB : SVG pour les formes et les logos, PNG ou WebP pour les images.' },
    { masque: true, mots: ['une affiche', 'flyer', 'faire une affiche', 'hierarchie', 'composition'], r: 'Affiche : un seul message principal, lisible en 3 secondes, puis les détails. Pour la créer simplement, Canva convient bien.' },
    { masque: true, mots: ['outil maquette', 'maquetter', 'outil pour les maquettes', 'parlant', 'en parlant', 'stitch', 'wireframer'], r: 'Pour maquetter : Google Stitch crée des écrans à partir d’un texte ou de la voix, à reprendre dans Figma. Offre relevée en décembre 2026, à vérifier.' },
    { masque: true, mots: ['gratuit','pour une affiche','generer une image', 'generer des images', 'outil affiche', 'outil gratuit', 'outil ia', 'firefly', 'recraft', 'ideogram', 'canva'], r: 'Canva pour les affiches, Ideogram pour du texte dans une image, Recraft pour le vectoriel. Les offres gratuites sont limitées : vérifiez les droits d’usage.' },
    { masque: true, mots: ['bonjour', 'salut', 'hello', 'bonsoir', 'coucou', 'salam'], r: 'Bonjour ! Que voulez-vous savoir sur Malick ?' },
    { masque: true, mots: ['merci', 'super', 'parfait', 'top'], r: 'Avec plaisir. Si vous voulez lui parler directement, la page Contact est là.', lien: { texte: 'Page Contact', href: '#/contact' } },
  ],
}
