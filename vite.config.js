import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Open Graph exige une URL absolue. Vercel fournit le domaine tout seul au build ;
// ailleurs, l'URL reste relative et le site fonctionne sans variable d'environnement.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = domain ? `https://${domain}` : '';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'url-du-site',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
});
