# Premier message à envoyer à Claude Code

Lance Claude Code dans ce dossier, puis colle :

---

Lis `CLAUDE.md`, puis les deux maquettes dans `design/`. Initialise un projet Vite + React + Sass dans ce dossier, sans écraser `design/`, `public/images/` ni `src/data/calendar.json`. Ensuite, commence par l'étape 1 (utilitaires de dates et `getYoutubeId`), puis l'étape 2 (composant `Gift` avec une page de test des 5 variantes). Arrête-toi après l'étape 2 pour que je valide le rendu.

---

## Ajouter une vidéo plus tard
1. Ouvre `src/data/calendar.json`.
2. Pour le bon jour, colle le lien YouTube dans `"video"`. Le titre et la durée sont optionnels.
   ```json
   { "day": 3, "title": "Réveil en douceur", "duration": "15 min", "video": "https://youtu.be/XXXXXXXXXXX" }
   ```
3. `npm run check-videos` pour vérifier.
4. Commit + push : Vercel met le site à jour tout seul.
