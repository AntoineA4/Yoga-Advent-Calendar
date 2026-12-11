# Calendrier de l'Avent yoga — Marine

Site vitrine d'une seule page : un calendrier de l'Avent de 24 cases (1er → 24 décembre). Chaque jour, une case se débloque et donne accès à une vidéo de yoga de Marine. En bas de page, un court texte renvoie vers ses réseaux sociaux.

## Stack et hébergement
- **Vite + React** (JavaScript, pas de TypeScript sauf demande contraire) + **Sass** (un fichier `.scss` par composant, nommage BEM).
- Aucune librairie d'animation : uniquement des keyframes et transitions CSS.
- Pas de backend, pas de base de données. Tout le contenu vient de `src/data/calendar.json`.
- **Hébergement : Vercel.** Le projet est relié à un dépôt GitHub. Chaque push sur `main` redéploie automatiquement.
  - Preset Vercel : Vite. Build : `npm run build`. Dossier de sortie : `dist`.
  - Pas de `vercel.json` nécessaire (une seule page, pas de routes).
  - Le site doit tourner sans variable d'environnement.

## Contenu ajouté au fur et à mesure
Les vidéos sont ajoutées petit à petit dans `src/data/calendar.json`, puis commit + push → Vercel redéploie.

- Le champ `video` accepte **une URL YouTube complète** (`https://www.youtube.com/watch?v=…`, `https://youtu.be/…`, `https://www.youtube.com/shorts/…`) **ou un ID seul**. Une fonction `getYoutubeId()` extrait l'ID.
- `title` et `duration` (ex. `"15 min"`) sont optionnels.
- **Une case peut être débloquée alors que sa vidéo n'est pas encore renseignée.** Le site ne doit jamais casser :
  - case du jour sans vidéo : le cadeau s'ouvre normalement (animation complète), et la fenêtre affiche à la place du lecteur un encart « La vidéo arrive très vite » ;
  - case passée sans vidéo : à la place de la miniature, l'illustration de posture sur fond sauge/sable (voir maquette) ;
  - titre vide : afficher « Séance du jour X » ; durée vide : ne pas afficher la durée.
- Les liens réseaux vides (`url: ""`) ne sont pas affichés.
- Ajouter un petit script `npm run check-videos` qui liste dans le terminal les jours sans vidéo et les URL invalides.
- Les IDs YouTube sont visibles dans le code envoyé au navigateur. C'est acceptable si les vidéos sont en **« non répertoriée »** sur YouTube. Le noter dans le README.

## Logique des dates
- « Aujourd'hui » est calculé dans le fuseau **Europe/Paris** (`Intl.DateTimeFormat`), pas avec l'heure locale du visiteur.
- Avant le 1er décembre : aucune case ouverte. Après le 24 : toutes « à revoir ».
- Les cases ouvertes par le visiteur sont mémorisées dans `localStorage` (`useOpenedDays`), sans quoi on ne saurait pas ce qu'il a manqué.
- 4 états de case :
  - **vue** (passée ou du jour, déjà ouverte) : miniature de la vidéo, ouvre directement la vidéo ;
  - **à rattraper** (passée, jamais ouverte) : présenté exactement comme le cadeau du jour (rebond, halo, « Ouvrir ! »), s'ouvre avec l'animation ;
  - **du jour** : cadeau animé, lance l'animation d'ouverture puis la vidéo ;
  - **à venir** : cadeau fermé. Au clic, il tremble 0,5 s (refus) et ne s'ouvre pas.
- Mode test : `?jour=8` force le jour courant, **uniquement en développement** (`import.meta.env.DEV`).

## Maquette de référence
`design/Main.dc.html` (ordinateur, avec l'animation d'ouverture) et `design/Mobile.dc.html` (mobile) sont la maquette validée. Ce sont des fichiers d'un outil de design : ils ne s'ouvrent pas tels quels dans un navigateur, et leur code ne doit pas être réutilisé directement. **Lis-les pour reprendre les valeurs exactes** (couleurs, ombres, positions des éléments du cadeau, keyframes, tailles), puis réécris tout proprement en composants React.

Photo du bandeau : `public/images/marine.jpg` (original). Génère une version optimisée (WebP + JPG, ~1600 px de large) au build ou une fois pour toutes.

## Design system
- Polices Google Fonts : **Bricolage Grotesque** (titres, 500/700) et **Figtree** (texte, 400/500/600).
- Couleurs :
  - crème `#F5EFE3` (fond) ;
  - texte `#22281A`, texte secondaire `#3F3D2C` ;
  - **vert bandeau `#3E442A`** (header et section réseaux) ;
  - olive `#5F6B33`, olive foncé `#3B4426`, sauge `#C2CBA6`, sable `#E3D3B3` ;
  - rouge Noël `#A8322D` (hover `#7E2420`), rouge clair `#C9493F` ;
  - rose `#EBA99C` (« moi c'est Marine. »), crème ruban `#E9DDBF`.
- Contraste du texte d'au moins 4.5:1.

## Structure de la page
1. **Header / bandeau**
   - Pleine largeur, collé en haut, sans marge et sans coins arrondis. Fond `#3E442A`, hauteur min. 520 px sur ordinateur.
   - Photo de Marine à droite (~64 % de la largeur, `object-fit: cover`), qui se fond dans le vert vers la gauche (dégradé linéaire vert → transparent).
   - Texte aligné sur le conteneur de 1200 px :
     - « Bonjour, » (crème) et « moi c'est Marine. » (rose) en gros, sur 2 lignes **alignées à gauche sur ordinateur** ;
     - sur mobile, la 2e ligne est décalée vers la droite ;
     - puis le paragraphe « Jusqu'à Noël, je vous propose une séance de 10 à 35 min à réaliser chaque jour, pour prendre un moment pour vous. »
   - Mobile : le texte au-dessus, la photo en dessous (environ 240 px de haut), qui se fond vers le haut.
2. **Titre H1** entre le bandeau et la grille, en gros :
   - « Calendrier de l'Avent » (vert foncé) puis « yoga » en rouge avec une ombre sable décalée (`0.06em 0.06em 0 #E3D3B3`) ;
   - une pastille verte inclinée « 1 → 24 déc. » ;
   - en dessous : « X cases ouvertes sur 24 » + légende (Aujourd'hui / À revoir / Bientôt).
   - Mobile : 3 lignes « Calendrier / de l'Avent / yoga », alignées à gauche.
3. **Grille** : 6 colonnes sur ordinateur, 4 sous 900 px, 3 sous 560 px (4 sur la maquette mobile 390 px). Cases carrées. Conteneur de 1200 px max.
4. **Réseaux** : section `#3E442A`, texte crème centré.
   - Titre « On continue ensemble après décembre ? » + une phrase.
   - Pilules crème (icône SVG trait + nom) pour **Instagram, YouTube, Facebook** uniquement.
   - Pas de logos officiels.
5. **Footer** : « © {année} Marine Yoga », Mentions légales, Contact.

## Les cases
- **Cadeau** (à venir + jour courant), vu de face, avec du relief. Construit en CSS dans un composant `Gift`, positions en %. Il comprend :
  - une ombre au sol ;
  - le corps (ombres internes) ;
  - un couvercle plus large avec reflet ;
  - le ruban vertical ;
  - un nœud en SVG ;
  - une étiquette ronde crème avec le numéro.
  - Couvercle + nœud sont groupés pour l'animation.
  - 5 variantes de couleurs (`day % 5`), voir la maquette.
- **Animations dans la grille** :
  - cadeaux à venir : léger balancement toutes les ~6 s, décalé par case ; au survol, ils montent un peu ;
  - cadeau du jour (rouge/crème) : rebond continu, halo rouge pulsé, pastille « Ouvrir ! » au-dessus.
- **Case passée** :
  - miniature `https://img.youtube.com/vi/{id}/hqdefault.jpg` ;
  - numéro en pastille foncée en haut à gauche ;
  - barre du bas avec la durée et un bouton lecture rouge ;
  - au survol : montée + ombre.

## Ouverture de la case du jour
Overlay `position: fixed`, fond `rgba(0,0,0,.7)`, 3 phases (`grow` → `burst` → `video`) avec des timers nettoyés.
1. **grow** (~1,6 s) : le cadeau grandit au centre (`min(60vmin, 440px)`) avec un dépassement, puis tremble 2 fois.
2. **burst** (~0,45 s) :
   - le couvercle et le nœud s'envolent ;
   - le corps fait un squash puis disparaît ;
   - ~70 confettis (couleurs du site + doré `#E2B858`) partent du centre dans des directions aléatoires.
3. **video** : la fenêtre apparaît avec un scale-in.

Case passée : la vidéo s'ouvre directement, sans animation.

**Fenêtre vidéo** :
- carte crème, `max-width: 720px`, padding 24 px ;
- en haut : « JOUR X · DÉCEMBRE », le titre et un bouton fermer rond (44 px) ;
- l'iframe `youtube-nocookie.com/embed/{id}` en 16:9, chargée seulement à l'ouverture ;
- **rien sous la vidéo**.
- Se ferme avec Échap, au clic sur le fond et avec le bouton. Le focus est piégé dans la fenêtre puis rendu à la case.

## Accessibilité et finitions
- De vrais `<button>`. Les cases à venir ont `aria-disabled="true"` et un label explicite.
- Focus visible.
- `prefers-reduced-motion` : animations coupées, la vidéo s'ouvre directement.
- `<html lang="fr">`, title, meta description, Open Graph (image : la photo du bandeau), favicon.
- Lighthouse : viser 90+ en performance et en accessibilité.

## Façon de travailler
- Avancer étape par étape et montrer le rendu (`npm run dev`) à chaque étape :
  1. le JSON et les utilitaires (dates, `getYoutubeId`) ;
  2. le composant `Gift` avec une page de test des 5 variantes ;
  3. le header + le H1 ;
  4. la grille + les états ;
  5. la modale et les 3 phases ;
  6. les réseaux + le footer ;
  7. le README de déploiement Vercel.
- Ne pas ajouter de dépendances sans raison. Code et commentaires en français.
