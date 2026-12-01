import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Open Graph, la balise canonical et le sitemap exigent une URL absolue. Vercel fournit le
// domaine tout seul au build ; ailleurs, le site fonctionne sans variable d'environnement.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = domain ? `https://${domain}` : '';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'url-du-site',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
      // Fichiers pour les moteurs de recherche, générés seulement si le domaine est connu.
      generateBundle() {
        if (!siteUrl) return;
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
        });
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            `  <url><loc>${siteUrl}/</loc></url>\n` +
            '</urlset>\n',
        });
      },
    },
  ],
});
