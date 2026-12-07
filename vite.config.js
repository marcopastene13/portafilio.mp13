import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { seo, site } from './src/data/site.js'

// SEO. El dominio va en la variable VITE_SITE_URL (ej. https://tudominio.cl), en Vercel o en un .env.
// Con ella se agregan la URL canónica, og:url, la imagen para compartir con URL absoluta y sitemap.xml.
function seoPlugin(siteUrl) {
  const base = (siteUrl || '').replace(/\/$/, '')
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

  return {
    name: 'seo',
    transformIndexHtml(html) {
      const tags = base
        ? [
            `<link rel="canonical" href="${base}/" />`,
            `<meta property="og:url" content="${base}/" />`,
            `<meta property="og:image" content="${base}/og-image.jpg" />`,
            `<script type="application/ld+json">${JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Marco Pastene Santander',
              jobTitle: 'Desarrollador full stack',
              url: `${base}/`,
              image: `${base}/img/marco.jpg`,
              address: { '@type': 'PostalAddress', addressCountry: 'CL' },
              sameAs: [site.linkedin, site.github],
            })}</script>`,
          ]
        : ['<meta property="og:image" content="/og-image.jpg" />']
      return html
        .replaceAll('%SEO_TITLE%', esc(seo.title))
        .replaceAll('%SEO_DESCRIPTION%', esc(seo.description))
        .replaceAll('%SEO_SHARE%', esc(seo.share))
        .replace('<!--SEO_URLS-->', tags.join('\n    '))
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', base && `Sitemap: ${base}/sitemap.xml`].filter(Boolean).join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!base) {
        this.warn('Falta VITE_SITE_URL: se omiten canonical, og:url y sitemap.xml.')
        return
      }
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return { base: './', plugins: [react(), seoPlugin(env.VITE_SITE_URL)] }
})
