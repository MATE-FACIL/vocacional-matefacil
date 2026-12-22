# Orientación Vocacional · vocacional.matefacilacademy.org

Next.js 16 (exportación estática), Tailwind CSS 4 y pnpm. Usa los colores y tipografías de `matefacil-astro-b`.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build    # genera out/
```

## Qué editar

Precios, sesiones, planes, preguntas y número de WhatsApp están en `src/data/sitio.ts`.

Para campañas dirigidas a jóvenes se enlaza a `/?para=jovenes`: la página abre con su mensaje.

El formulario valida los datos y abre WhatsApp con el mensaje escrito. No guarda nada en un servidor.

## Imágenes Open Graph

Si cambias un título, un dibujo o agregas una guía, regenera `public/og/` antes de publicar (necesita Google Chrome):

```bash
pnpm build && pnpm og && pnpm build
```

## Publicar (Cloudflare)

Worker `vocacional-mf` en la cuenta de Mate Fácil, con el dominio `vocacional.matefacilacademy.org` (ver `wrangler.jsonc`).

```bash
pnpm build
pnpm dlx wrangler@4 deploy
```

Para volver a la versión anterior: `pnpm dlx wrangler@4 rollback`.

Si algún día pasa a cPanel, se sube el contenido de `out/`; `.htaccess` ya va incluido.
