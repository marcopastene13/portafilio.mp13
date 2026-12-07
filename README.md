# Portafolio · Marco Pastene

Sitio de una página con Vite + React + CSS propio. No tiene backend.

## Correr en local

```bash
npm install
npm run dev
```

## Dónde se edita cada cosa

| Qué | Dónde |
| --- | --- |
| Textos generales, contacto, SEO (título y descripción) | `src/data/site.js` |
| Proyectos, funciones, tecnologías y pantallas | `src/data/projects.js` |
| Capturas (WebP, escritorio 1280×800 y celular 390×800) | `public/capturas/<proyecto>/` |
| Colores, tipografía y diseño | `src/styles.css` |
| Imagen para compartir en redes | `public/og-image.png` (1200×630) |

## Dominio (pendiente)

Define `VITE_SITE_URL` con el dominio final, con `https://` y sin barra al final, por ejemplo `https://tudominio.cl`.
Con esa variable el build agrega la URL canónica, `og:url`, `og:image` absoluta, datos estructurados,
`sitemap.xml` y la línea `Sitemap:` en `robots.txt`. Sin ella el sitio funciona igual y el build muestra un aviso.

## Publicar en Vercel

1. Sube la carpeta a un repositorio de GitHub e impórtalo en Vercel.
2. Framework: **Vite** (lo detecta solo). Build: `npm run build`. Salida: `dist`.
3. En *Settings → Environment Variables* agrega `VITE_SITE_URL` con tu dominio (Production).
4. En *Settings → Domains* conecta el dominio. Vuelve a desplegar para que el sitemap tome la variable.
