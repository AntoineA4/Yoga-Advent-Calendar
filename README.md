# Calendrier de l'Avent yoga — Marine

Site d'une page : 24 cases, une séance de yoga en vidéo par jour du 1er au 24 décembre.
Vite, React et Sass, sans backend.

## Lancer le projet

Prérequis : Node.js 22.12 ou plus récent.

```bash
npm install
npm run dev
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production dans `dist` |
| `npm run preview` | Aperçu du build |
| `npm test` | Tests des dates et des liens YouTube |
| `npm run check-videos` | Jours sans vidéo et URL invalides |

En développement uniquement :

- `/?jour=8` force le jour courant (`0` : avant le 1er, `25` : après le 24) ;
- `/?test=cadeaux` affiche les 5 variantes de cadeaux.

## Ajouter une vidéo

1. Sur YouTube, mettre la vidéo en **« Non répertoriée »** et laisser l'**intégration autorisée**.
2. Dans `src/data/calendar.json`, remplir le bon jour :
   ```json
   { "day": 3, "title": "Réveil en douceur", "duration": "15 min", "video": "https://youtu.be/XXXXXXXXXXX" }
   ```
   `title` et `duration` sont optionnels. `video` accepte une URL YouTube ou un ID seul.
3. Lancer `npm run check-videos`.
4. Commit et push sur `main` : Vercel met le site à jour.

Si une vidéo manque, le site affiche « La vidéo arrive très vite ».

> **Confidentialité.** Les IDs YouTube sont visibles dans le code envoyé au navigateur, y compris
> ceux des jours à venir. Le blocage des cases est visuel. Pour qu'une vidéo reste secrète, ne
> l'ajouter que le jour venu. « Non répertoriée » évite qu'elle apparaisse dans la recherche YouTube,
> mais toute personne qui a le lien peut la voir.

## Autres réglages de `calendar.json`

- `year` : année du calendrier.
- `socials` : liens Instagram, YouTube et Facebook. Sans `url`, la pilule s'affiche mais n'est
  pas cliquable.
- `legalUrl` et `contactUrl` : liens du pied de page, masqués s'ils sont vides. Pour un e-mail :
  `"contactUrl": "mailto:adresse@exemple.fr"`.

## Déployer sur Vercel

1. Pousser le projet sur un dépôt GitHub.
2. Sur Vercel : **Add New → Project**, puis importer le dépôt.
3. Vérifier le preset **Vite**, le build `npm run build` et le dossier de sortie `dist`.
4. Cliquer sur **Deploy**. Aucune variable d'environnement n'est à ajouter.

Chaque push sur `main` redéploie ensuite le site.

L'image de partage (Open Graph) a besoin d'une URL absolue. Vercel fournit son domaine
automatiquement pendant le build. Si l'image n'apparaît pas au partage d'un lien, vérifier que
l'option « Automatically expose System Environment Variables » est active dans le projet.
