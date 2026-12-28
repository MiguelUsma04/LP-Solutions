# Learn With Prompts

Sitio estático en Next.js, TypeScript, Tailwind CSS y Motion.

## Uso

- `npm install`: instala las librerías.
- `npm run dev`: abre el sitio en http://localhost:3000.
- `npm run build`: genera la versión final en `out/`.

## Antes de publicar

Completa en `src/config/site.ts` WhatsApp (indispensable para el formulario), correo, agenda, dominio e Instagram. Revisa también el texto de `src/app/privacidad/page.tsx`: es un borrador pendiente de revisión legal.

## Cloudflare Workers

- Comando de compilación: `npm run build`
- Comando de publicación: `npx wrangler deploy`
- `wrangler.jsonc` indica que el sitio está en `out/`.
