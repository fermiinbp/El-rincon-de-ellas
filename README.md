# El Rincón de Ellas · boceto web

Abacería en Bellavista (Sevilla). React 18 + Vite + Tailwind + Framer Motion, 100 % estática, lista para GitHub Pages.

## Arrancar

```bash
npm install
npm run dev
```

## Qué cambiar cuando lleguen los datos reales

Todo está en `src/data/`, no hay que tocar componentes:

| Dato | Archivo | Qué tocar |
|---|---|---|
| Teléfono y WhatsApp | `src/data/negocio.js` | `telefono`, `whatsapp` (sin + ni espacios) |
| Horario | `src/data/negocio.js` | `HORARIO` (días 0 = domingo … 6 = sábado; `tramos: []` = cerrado) |
| Texto "Sobre nosotras" | `src/data/negocio.js` | `SOBRE_NOSOTRAS` (cada string es un párrafo) |
| Carta | `src/data/carta.js` | `CARTA` (precio único con `precio`, varios con `precios`, `casa: true` para destacar) |
| Cinta "Boceto" | `src/data/negocio.js` | `MODO_MUESTRA = false` |
| URL pública (SEO) | `src/data/negocio.js` | `url` (con `/` final) |
| Titular y email legal | `src/pages/Legal.jsx` | `TITULAR`, `EMAIL` |

El JSON-LD, las metas y el indicador "Abierto ahora" se generan solos desde esos datos.

## Publicar en GitHub Pages

1. Sube el repo a GitHub (rama `main`).
2. Settings → Pages → Source: **GitHub Actions**.
3. Cada push a `main` publica solo (`.github/workflows/deploy.yml`).

Las rutas usan hash (`/#/carta`), así que la carta tiene URL propia para el QR de las mesas:
`https://TU-USUARIO.github.io/NOMBRE-REPO/#/carta`

## Notas

- Fuentes autoalojadas (Fraunces, Karla, Caveat) con `@fontsource`: no se llama a Google Fonts.
- El mapa de Google solo se carga si se aceptan cookies o si se pulsa "Cargar mapa".
- Sin panel de admin ni backend (es una muestra).
