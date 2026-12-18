# CEBÁ — Sitio web

Sitio de **CEBÁ** (desarrollo de software y optimización de procesos · Buenos Aires).
Stack: React 18 · TypeScript · Vite · Tailwind CSS · Motion · Lucide · fuentes Inter Tight + Inter autoalojadas.

## Ejecutar
```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # producción en /dist (Vercel / Netlify)
npm run build:preview  # un solo index.html autocontenido en /dist-preview
```

## Publicar
- **Vercel:** importar el repo → detecta Vite (build `npm run build`, salida `dist`) → conectar el dominio en Settings → Domains.
- **Netlify:** build `npm run build`, publish `dist`.

## Dónde se edita
| Qué | Archivo |
|---|---|
| Datos, redes, email, WhatsApp, integraciones | `src/config/site.ts` |
| Colores | `src/styles/theme.css` |
| Textos | `src/content/copy.ts` |
| Logo / isotipo | `src/components/ui/Logo.tsx` y `public/favicon.svg` |
| SEO / Open Graph | `index.html` |

## Formulario
En `src/config/site.ts`:
- `integrations.formEndpoint` → URL de Formspree u otro servicio (POST JSON): envío real con confirmación.
- Sin endpoint: abre WhatsApp (`contact.whatsapp`) o el correo (`contact.email`).
- Sin ninguno: avisa que el envío no está habilitado y ofrece **Copiar consulta**.

## Pendientes
- [ ] Dominio y URL definitiva (`site.url`, `index.html`).
- [ ] Email, WhatsApp, Instagram y LinkedIn de CEBÁ.
- [ ] Endpoint del formulario (Formspree) y, si se quiere, Google Analytics.
- [x] Logo oficial incorporado (`src/assets/logo-ceba.png` y versión clara). Ideal: conseguir el SVG original.
- [ ] Sumar casos reales (por ejemplo, la web de ABC Consultores si el cliente autoriza mostrarla).
