# Luisa Arroyo — Portafolio

Sitio de portafolio de **Luisa María Arroyo Arrieta**: producción audiovisual, fotografía, diseño gráfico y comunicación digital en Barranquilla, Colombia. Es una aplicación estática de una sola página, sin backend: todo el contenido vive en el repositorio y se compila a HTML, CSS y JavaScript.

El sitio combina una dirección editorial de papel cálido y tinta con piezas interactivas: un hero tipográfico, un archivo fotográfico con galería morfológica, tarjetas de capacidades con inclinación 3D y una hoja de vida imprimible.

## Secciones

| Sección | Ancla | Qué contiene |
| --- | --- | --- |
| Hero | `#top` | Nombre monumental, retrato, carta de autora, teaser del documental y enlaces sociales |
| Reconocimiento | `#reconocimiento` | Festivideo EDA y el documental *Nacidos para resistir* |
| Videoteca | `#videoteca` | Ocho videos en arco con reproductor bajo demanda |
| Detrás de la imagen | `#proceso` | Proceso de trabajo en imágenes |
| Archivo fotográfico | `#portafolio` | Retícula editorial por series, con visor ampliado |
| Capacidades | `#capacidades` | Cuatro disciplinas en tarjetas 3D y mesa de método y herramientas |
| Trayectoria | `#trayectoria` | Hitos, formación y experiencia; botón de impresión de hoja de vida |
| Contacto | `#contacto` | Correo, ubicación, redes y formulario de mensaje |

## Stack

- **React 19** + **TypeScript 5.8**
- **Vite 6** como bundler y servidor de desarrollo
- **Tailwind CSS 4** (plugin de Vite, sin archivo de configuración)
- **Motion 12** (`motion/react`) para animaciones y scroll
- **Lucide React** para iconografía
- **shadcn/ui** como convención de componentes (`components.json`)

Sin dependencias de runtime externas más allá de las fuentes de Google Fonts (`Inter`, `Figtree`, `IBM Plex Mono`).

## Requisitos

- Node.js 20 o superior (probado con Node 24)
- npm 10 o superior

## Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Verifica tipos (`tsc -b`) y compila a `dist/` |
| `npm run preview` | Sirve el build de producción localmente |

## Estructura

```text
.
├── index.html                 Documento base, metadatos, favicon y fuentes
├── src/
│   ├── App.tsx                Composición y orden de las secciones
│   ├── main.tsx               Arranque de React
│   ├── index.css              Tokens, base, scrollbar e impresión
│   ├── data/portfolio.ts      Todo el contenido editable del sitio
│   ├── components/            Secciones de la página
│   │   └── ui/                Hero, tarjetas, galería, mesa de método
│   └── lib/utils.ts           Utilidad `cn` (clsx + tailwind-merge)
├── public/
│   ├── favicon.svg
│   └── images/                Imágenes optimizadas en WebP/PNG
├── DESIGN.md                  Sistema de diseño y reglas de la interfaz
├── Hoja_de_vida_Luisa_Maria_Arroyo_2026.md
└── Portafolio_Luisa_Arroyo_Contenido_Web.md
```

## Editar el contenido

Casi todo el texto, las fotos, los videos y los enlaces están en **`src/data/portfolio.ts`**. No hace falta tocar componentes para cambiar contenido.

| Export | Uso |
| --- | --- |
| `HERO_NAV_LINKS`, `HERO_SOCIAL_LINKS`, `HERO_LETTER` | Navegación, redes y carta del hero |
| `VIDEOTECA_ITEMS` | Videos de YouTube (id, título, año, descripción) |
| `PHOTOS` | Archivo fotográfico: series, títulos, dimensiones y notas |
| `WORK_PHOTOS` | Fotos de la sección «Detrás de la imagen» |
| `AUDIOVISUAL_PROJECTS` | Proyectos de la videoteca y reconocimiento |
| `DISCIPLINES` | Capacidades: título, subtítulo, descripción y lista de destrezas |
| `WORKFLOW_STEPS` | Los cinco pasos del método de trabajo |
| `TOOLS_GROUPS` | Herramientas y software agrupados por frente |
| `TIMELINE_MILESTONES`, `EXPERIENCE_ITEMS` | Formación y experiencia de la hoja de vida |
| `CONTACT_INFO` | Correo, teléfono, ubicación y espacios en línea |

Las fechas de la trayectoria se escriben como texto (`'2026'`), y las fotografías declaran `width`/`height` para reservar espacio y evitar saltos de layout.

### Añadir una fotografía

1. Exporta la imagen a **WebP** (calidad ~80) con un ancho máximo de 1600 px.
2. Guárdala en `public/images/portafolio/<serie>/`.
3. Añade una entrada a `PHOTOS` con `src`, `alt` descriptivo, `title`, `series`, `seriesLabel`, `width` y `height`.

Los originales de alta resolución no se versionan; solo se publica la versión optimizada.

## Diseño

La referencia completa está en [`DESIGN.md`](./DESIGN.md). En resumen:

- **Paleta:** papel `#f6f4f0`, superficie `#fbf9f5`, tinta `#171412`, rosa `#a34c66`, rosa claro `#d98da1`.
- **Tipografía:** Inter 900 para titulares, Figtree para texto, IBM Plex Mono para metadatos.
- **Radios:** 12 px en medios, 16 px en paneles, píldora en controles.
- **Retícula:** contenedor máximo de 1440 px; márgenes de 16/24/40 px según el ancho.
- **Tono:** prueba de imprenta y archivo cinematográfico; la obra manda sobre la explicación.

Los tokens viven en `src/index.css` (`--ea-*`, `--font-*`). Evita colores y tamaños fuera de ese sistema.

## Accesibilidad y movimiento

- Enlace «Saltar al contenido principal» y navegación por teclado en todos los controles.
- Las tarjetas de capacidades abren su reverso con botón en táctil y con foco en teclado.
- `prefers-reduced-motion` desactiva inclinaciones, elevaciones y entradas animadas.
- Las imágenes decorativas van con `aria-hidden`; las informativas tienen `alt`.
- El contraste y los estados de foco se ajustaron sobre papel claro y sobre la mesa oscura.

## Impresión de la hoja de vida

El botón **«Imprimir hoja de vida»** de la sección Trayectoria llama a `window.print()`. La regla `@media print` de `src/index.css` aísla `#trayectoria`, oculta el resto del sitio y genera una hoja de vida en blanco con su propio encabezado (nombre, disciplinas, ubicación, teléfono, correo y enlaces). Sale en **dos páginas A4** y evita cortar hitos, cargos o estudios.

El archivo `Hoja_de_vida_Luisa_Maria_Arroyo_2026.md` es la versión markdown independiente; no está enlazado desde el sitio.

## Imágenes y rendimiento

- 56 imágenes publicadas, ~8 MB en total, en WebP salvo el retrato del hero y el favicon.
- El build ronda **496 kB de JS (154 kB gzip)** y **58 kB de CSS (10,7 kB gzip)**.
- No hay router ni carga de datos: todo se resuelve en el cliente.
- `dist/`, `node_modules/` y el material fuente (`portafolio/`, `fotos_en_trabajo/`, `foto_hero.png`) están fuera del repositorio. Ver `.gitignore`.

## Despliegue

Es un sitio estático. En Vercel, Netlify o Cloudflare Pages:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** 20 o superior

No requiere variables de entorno ni redirecciones: no hay rutas del cliente.

## Documentación

- [`DESIGN.md`](./DESIGN.md) — sistema de diseño, secciones, reglas y decisiones de interfaz.
- [`Portafolio_Luisa_Arroyo_Contenido_Web.md`](./Portafolio_Luisa_Arroyo_Contenido_Web.md) — contenido y copy de referencia.
- [`Hoja_de_vida_Luisa_Maria_Arroyo_2026.md`](./Hoja_de_vida_Luisa_Maria_Arroyo_2026.md) — hoja de vida en markdown.

## Créditos

Diseño y contenido: **Luisa María Arroyo Arrieta**.
Dirección de interfaz y desarrollo: portafolio personal.

Las fotografías, videos y textos son obra de la autora y no se distribuyen bajo una licencia abierta. El código puede reutilizarse como referencia; las imágenes no.
