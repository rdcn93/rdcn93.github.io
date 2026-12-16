# rdcn93.github.io

Portfolio personal — Raul Castañeda, Senior Software Engineer. Construido con [Astro](https://astro.build).

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4400
npm run build    # genera dist/
```

## Editar contenido

Todo el contenido vive en `src/data/`, no en los componentes:

- `profile.ts` — nombre, rol, resumen, enlaces, navegación, botón de CV (`cvUrl`)
- `experience.ts` — timeline de experiencia, educación e idiomas
- `skills.ts` — habilidades agrupadas (`core` se resalta en amarillo)

## Secciones

En `src/config/sections.ts` se controla qué secciones se ven, en qué orden y cuáles van en el menú.
Cambia `visible: true` / `false` para mostrar u ocultar una sección; los números ("02 · experiencia")
y el menú se ajustan solos.

## CV

El PDF está en `public/Raul_Castaneda_CV.pdf`. La web muestra una vista previa con imágenes de cada página;
si reemplazas el PDF, regenera las imágenes con:

```sh
python scripts/cv-preview.py   # requiere: pip install pypdfium2 pillow
```

## Tema

El sitio tiene modo oscuro (predeterminado) y modo claro, con un botón en el menú. Los colores de cada tema
están en las variables de `src/styles/global.css` (`:root` y `:root[data-theme='light']`).

## Idiomas

El sitio está en inglés (`/`), español (`/es/`) y portugués (`/pt/`).

- Textos de la interfaz (menú, títulos, botones): `src/i18n/ui.ts`
- Textos del contenido: los campos `{ en, es, pt }` dentro de `src/data/`
- Idiomas disponibles: `src/i18n/config.ts` y `astro.config.mjs`

## Diseño

`design/paletas.html` es una página independiente (no se publica) con propuestas de paletas de color.
Ábrela directamente en el navegador; cada opción indica su contraste y tiene un botón para copiar sus variables CSS.

## Despliegue

`.github/workflows/deploy.yml` construye y publica en GitHub Pages al hacer push a `master`.
En el repo: **Settings → Pages → Source: GitHub Actions**.
