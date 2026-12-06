# Portfolio de Malick Badiane

Portfolio de designer UI/UX (Dakar). Répondre à Malick toujours en français, avec des mots simples : il n'est pas développeur au quotidien et veut que Claude s'occupe de la technique.

## Comment lancer le site
- Première fois : `npm install`
- Voir le site en direct : `npm run dev` (puis ouvrir l'adresse affichée, souvent http://localhost:5173)
- Vérifier qu'il se construit sans erreur : `npm run build`

## Stack et décisions
- React + Vite, sans autre bibliothèque pour l'instant. Déploiement gratuit sur GitHub Pages (`base: './'` déjà réglé).
- Textes et projets rangés dans `src/data/content.js` : ajouter une étude de cas = ajouter un bloc dans ce fichier. Cela permettra de brancher un back-office plus tard sans refaire le site.
- Mode clair et mode sombre : couleurs dans `src/styles.css` (variables en haut du fichier), bouton dans l'en-tête.
- Desktop d'abord (1440 px). Version mobile à finir après.
- Images à déposer dans `public/images/` : `malick.jpg` (portrait), puis les visuels de chaque projet (puis renseigner `image` dans `content.js`). CV dans `public/cv.pdf`.

## Design
- Source : fichier Figma « Portfolio AIRA » (page Desktop 1440). Écrans : Accueil, Projets, À propos, Contact, études de cas Jàng IA, Kër, identités visuelles Sunu Café, AIRA Design, Jàng IA.
- Déjà codé : page d'accueil (en-tête, hero, projets, méthode, parcours, pied de page).
- Reste à coder : les autres écrans.
- Couleurs : blanc et gris très clair, façon Google (variables en haut de `src/styles.css`). Le rose est réservé au bouton d'action principal et au logo. L'eau (vagues, bulle de la souris, ondes) est en gris-noir translucide via `--eau-rgb`. Garder cette sobriété : ne pas remettre de rose partout.
- En-tête « aquatique » : verre dépoli, fine ligne d'eau qui bouge, petite vague sous le lien de la section affichée.
- Style voulu : léger, simple, fluide comme de l'eau qui coule. Surtout pas d'aspect générique « fait par une IA ». Le visuel doit marquer autant que la réflexion.
- Hero : la phrase raconte la méthode. « Trouver ce qui bloque. » apparaît puis tremble (bloqué) avant de se débloquer, « Dessiner ce qui coule. » arrive comme une vague puis ondule. Un ruban d'eau en canvas (`HeroWater.jsx`) est attiré par la souris et descend au scroll.

## Motion design
- Bibliothèques : GSAP (+ ScrollTrigger) et Lenis, déjà installées.
- Déjà en place : scroll fluide (`SmoothScroll.jsx`), titres qui apparaissent mot par mot (`SplitTitle.jsx`), apparition au scroll (`Reveal.jsx`), vagues animées, souris en eau avec ondes (`WaterCursor.jsx`). Tout s'arrête si la personne a demandé de réduire les animations.
- Références d'inspiration (Awwwards) : portfolio de Beau Kelsey (React + GSAP, typographie expressive) et Olya Black Studio (minimal, discret). Éviter la 3D lourde (WebGL) : le site doit rester léger.
- Section Projets (faite) : grandes lignes, un aperçu fixe à droite de la ligne survolée et une vague qui révèle l'écran « après » sur l'écran « avant » grisé. Pour mettre de vraies images : dans `src/data/content.js`, renseigner `image` (écran après) et `imageAvant` (écran avant, optionnel : sans lui, l'image est grisée automatiquement). Sur téléphone, l'aperçu s'affiche sous chaque ligne.

## Conseils de travail
- Avant d'ajouter une page ou une animation, regarder la maquette Figma correspondante (outil Figma MCP) plutôt que d'inventer.
- Garder les textes de la maquette. Si un texte manque, proposer une version réaliste et le signaler.

## Règles de mouvement (budget d'animation)
- Trois niveaux : Signature (2 moments max : intro du titre, carte projet), Fonctionnel (apparitions 16 px, survols, 150 à 300 ms), Ambiance (vagues du hero, très discret).
- Durées et courbe uniques : variables CSS `--t-rapide` 150 ms, `--t-normal` 300 ms, `--t-lent` 500 ms, `--courbe`.
- On anime seulement `transform` et `opacity`. Jamais de mouvement continu et permanent sur le texte.
- Mode calme : `src/motion.js` (`useCalme`, `lireCalme`). Il suit le réglage du système et le bouton de l'en-tête. Tout nouvel effet doit s'éteindre en mode calme (CSS : `html[data-calme="true"]`).
- Objectifs mesurés avec Lighthouse : performance 99, accessibilité 100, LCP 1,4 s, CLS 0.

## Page Projets (mur d'exposition) et routes
- `src/router.js` : routeur simple par hash (`#/projets`, `#/projets/<id>`). Les ancres `#projets` restent celles de l'accueil.
- `src/components/Galerie.jsx` : un mur de galerie vu de face, un cadre par projet avec son cartel. Survol : le cadre est éclairé, les autres s'assombrissent. Clic : le cadre s'agrandit jusqu'à remplir l'écran puis ouvre la page du projet. Pas de 3D. En mode calme, lien direct sans effet.
- `src/components/Salle.jsx` : page projet provisoire (les vraies études de cas viendront ensuite).
- Images des cadres : `public/images/*.png`, champ `image` dans `src/data/content.js` (actuellement des aperçus provisoires).
