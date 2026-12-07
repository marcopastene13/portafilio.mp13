ad# Portafolio de Marco Pastene

Vite + React + CSS. Sin backend: el formulario abre WhatsApp con el mensaje escrito.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # queda en dist/

**Publicar en Vercel:** framework Vite, comando `npm run build`, carpeta `dist`.

**Dominio:** cuando lo tengas, agrega en Vercel la variable `VITE_SITE_URL` (ej. `https://tudominio.cl`) y vuelve a publicar. Con eso se generan la URL canónica, la imagen al compartir con URL completa y `sitemap.xml`. Sin ella el sitio funciona igual. Hay un ejemplo en `.env.example`.

| Qué cambiar | Dónde |
| --- | --- |
| Contacto, pasos y tecnologías | `src/data/site.js` |
| Proyectos, textos, colores y capturas | `src/data/projects.js` |
| Capturas (.webp) y foto | `public/img/` |
| Título y descripción para Google | `seo` en `src/data/site.js` |
| Paleta general (verde, rojo, neutros) | inicio de `src/styles/global.css` |
| Imagen al compartir el enlace | `public/og-image.jpg` (1200×630) |
