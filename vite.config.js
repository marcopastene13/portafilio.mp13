import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { seo, persona } from './src/data/site.js';

// SEO del sitio. El dominio final va en la variable VITE_SITE_URL (ej. https://tudominio.cl).
// Con ella se agregan la URL canónica, og:url, og:image absoluta, sitemap.xml y la línea Sitemap en robots.txt.
function seoPlugin(siteUrl) {
  const base = (siteUrl || '').replace(/\/$/, '');
  const escapar = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    name: 'seo-portafolio',
    transformIndexHtml(html) {
      const urls = base
        ? [
            `<link rel="canonical" href="${base}/" />`,
            `<meta property="og:url" content="${base}/" />`,
            `<meta property="og:image" content="${base}/og-image.png" />`,
            `<meta name="twitter:image" content="${base}/og-image.png" />`,
            `<script type="application/ld+json">${JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: persona.nombre,
              jobTitle: persona.rol,
              url: `${base}/`,
              image: `${base}/mifoto.webp`,
              address: { '@type': 'PostalAddress', addressLocality: 'Santiago', addressCountry: 'CL' },
              sameAs: ['https://www.linkedin.com/in/marcopastene', 'https://github.com/marcopastene13'],
            })}</script>`,
          ].join('\n    ')
        : '<meta property="og:image" content="/og-image.png" />';
      return html
        .replaceAll('%SEO_TITULO%', escapar(seo.titulo))
        .replaceAll('%SEO_DESCRIPCION%', escapar(seo.descripcion))
        .replace('<!--SEO_URLS-->', urls);
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', base ? `Sitemap: ${base}/sitemap.xml` : null].filter(Boolean).join('\n') + '\n';
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (base) {
        const hoy = new Date().toISOString().slice(0, 10);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}/</loc><lastmod>${hoy}</lastmod></url>\n</urlset>\n`,
        });
      } else {
        this.warn('VITE_SITE_URL no está definida: se omiten canonical, og:url y sitemap.xml. Defínela con el dominio final.');
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return { plugins: [react(), seoPlugin(env.VITE_SITE_URL)] };
});
