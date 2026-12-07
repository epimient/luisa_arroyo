---
name: Portafolio de Luisa Arroyo
description: Archivo editorial de fotografía, audiovisual y comunicación visual.
colors:
  primary: "#a34c66"
  primary-on-dark: "#d98da1"
  page: "#f6f4f0"
  paper: "#efe9df"
  surface: "#fbf9f5"
  ink: "#171412"
  muted: "#77716e"
  body-ink: "#47413d"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 900
    lineHeight: "0.94"
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: "1.6"
  metadata:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontWeight: 500
    letterSpacing: "0.16em"
rounded:
  media: "12px"
  panel: "16px"
  control: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.page}"
    rounded: "{rounded.control}"
    height: "44px"
  media-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.media}"
---

# Sistema de diseño — Portafolio de Luisa Arroyo

Este documento describe la interfaz implementada en `src/` a diciembre de 2026. Sustituye al antiguo `DESING.md`, cuyo nombre estaba invertido y cuya descripción del libro 3D ya no correspondía al sitio activo. Los tokens anteriores reflejan los colores y familias definidos en `src/index.css` y en el bloque `Elias`.

## Overview

**Dirección:** «Prueba de imprenta, cuarto oscuro y archivo cinematográfico vivo». El portafolio presenta a Luisa como fotógrafa, creadora audiovisual y diseñadora. El papel cálido y la tinta gris carbón sostienen la lectura; la fotografía y el video son la prueba visual. El rosa vintage marca acciones, fechas, selección y detalles editoriales.

**Modo de la página:** experiencia de portafolio. La obra debe aparecer antes que una explicación extensa. El hero conserva su composición monumental: nombre, retrato monocromo, carta de autora y teaser de *Nacidos para resistir*. Las secciones posteriores forman un recorrido de proyecto destacado, producción audiovisual, proceso de trabajo, fotografía, capacidades, trayectoria y contacto. El orden actual en `App.tsx` es Hero → Reconocimiento → Videoteca → Detrás de la imagen → Archivo fotográfico → Capacidades → Trayectoria → Contacto.

**Regla de la obra.** Cada superficie visual debe conducir a una obra o función concreta. El teaser ocupa el lugar que antes tenía un carrusel de libros; no debe volver a presentar proyectos diferentes sin un destino propio.

## Colors

| Rol | Token en código | Aplicación |
|---|---|---|
| Papel base | `--ea-page` / `--color-ea-page` | Hero, videoteca, galería y trayectoria |
| Papel secundario | `--ea-paper` / `--color-ea-paper` | Capacidades |
| Gris de proceso | `--ea-process` | Fondo de Detrás de la imagen |
| Superficie elevada | `--ea-surface` | Carta y tarjetas claras |
| Tinta | `--ea-ink` / `--color-ea-ink` | Texto principal, reconocimiento y contacto |
| Rosa vintage | `--ea-accent` / `--color-ea-accent` | Nombre LUISA, botones, progreso, focos y línea temporal sobre papel |
| Rosa claro | `--ea-accent-light` / `--color-ea-accent-light` | Texto e iconos de acento sobre carbón |
| Grafito | `--ea-muted` / `--color-ea-muted` | Metadatos y texto secundario |

Las superficies oscuras adicionales que ya usa el sitio son `#1e1a17` (tarjetas y formulario), `#241f1c` (marcos fotográficos), `#12100e` (lightbox) y `#0e0c0b` (reproductor). El texto de lectura extensa sobre papel usa `#47413d`.

**Regla de contraste.** Sobre papel, el rosa profundo tiene una relación aproximada de 5.05:1. Sobre carbón, el rosa claro alcanza aproximadamente 7.23:1. Los botones de rosa profundo con texto papel alcanzan aproximadamente 5.05:1. No usar el rosa claro para texto pequeño sobre papel. El grafito secundario actual queda cerca de 4.37:1 sobre el papel base; revisar ese par antes de declarar conformidad AA para todo el sitio.

El filtro SVG `#ea-ink-duotone` conserva sombras carbón y luces papel, con un medio tono rosa (`feFuncR 0.639`, `feFuncG 0.298`, `feFuncB 0.400`). El sello de la carta usa una gradación desde rosa claro hasta `#732d47`. La fotografía real no se recolorea de forma global.

## Typography

- **Display:** Inter 900 en el nombre monumental, la marca y los títulos de sección. El nombre del hero se anima por letras; `measureKerning` compensa los pares tipográficos con medición en canvas para conservar su forma final.
- **Lectura e interfaz:** Figtree 300–600. Los párrafos largos usan peso ligero o regular y tinta intermedia; los controles y títulos de tarjetas tienen mayor peso.
- **Metadatos:** IBM Plex Mono 400–500 para años, folios, etiquetas y la carta mecanografiada. Los rótulos suelen medir 10.5–12 px, con tracking amplio y mayúsculas. Evitar usar esta escala para información indispensable cuando el contraste o el tamaño dificulten leerla.

**Regla de jerarquía.** Una sección muestra un título inequívoco, una explicación breve si hace falta y luego la obra. Las etiquetas monoespaciadas aportan contexto; no deben competir con fotografías ni titulares.

## Layout

El contenedor compartido llega a 1440 px y deja márgenes laterales de 16 px en móvil, 24 px desde 640 px y 40 px desde 1024 px. El aire vertical varía según la sección. La videoteca usa 56 px en móvil, 64 px en tablet y 80 px en escritorio.

El hero usa unidades de contenedor. En móvil apila figura, introducción, carta, teaser y enlaces. En tablet distribuye introducción y teaser en dos columnas bajo la figura. En escritorio apaisado, el teaser se posiciona arriba a la derecha sin pie de texto debajo: ese espacio debe quedar libre para que no invada “ARROYO”. El marco del video mantiene al menos 200 px de alto para alojar el reproductor incrustado. No alterar el nombre, retrato, carta ni su secuencia de entrada al trabajar en otras secciones.

El resto alterna fondos claros y una cámara oscura. Reconocimiento usa texto fijo y dos fotografías del documental en paralelo; la videoteca conserva su fondo claro y muestra una galería de ocho videos en arco con reproductor bajo demanda; el archivo fotográfico vuelve al papel claro con una retícula editorial y una vista ampliada animada; capacidades muestra cuatro tarjetas en retícula 2×2 que se inclinan con el puntero y revelan sus capacidades, y cierra con una mesa de trabajo oscura donde los pasos se apilan como tarjetas de vidrio; trayectoria usa una línea vertical y una columna de detalles.

**Regla de sección.** Cada sección debe tener un propósito reconocible y evitar repetir la misma explicación de la obra en hero, reconocimiento y videoteca. Este documento registra la estructura actual; una reorganización de contenido se diseña y verifica por sección.

## Elevation & Depth

El sistema se apoya principalmente en alternancia de papel, carbón y fotografía. Las tarjetas de proyecto y el reproductor usan sombra suave; los separadores son finos y de baja opacidad. El retrato y el nombre del hero tienen profundidad por capas y un desplazamiento leve con puntero fino. El foco de tinta revela la versión duotono del retrato y el contorno del nombre mediante máscaras radiales.

El movimiento principal abre el hero con `InkSplash`. La barra de progreso, fotografías de reconocimiento, línea temporal y firma del pie responden al desplazamiento. Las tarjetas de capacidades se inclinan siguiendo el puntero sobre una perspectiva de 1200 px y las del método se elevan para salir de la pila. Estas animaciones deben conservar una alternativa estable para `prefers-reduced-motion`. La sección de proceso despliega tarjetas fotográficas al desplazarse en escritorio; en móvil y con movimiento reducido muestra una cuadrícula fija.

## Shapes

Los medios y tarjetas usan esquinas de 12–16 px. Las acciones breves usan forma de píldora. La galería fotográfica usa fotografías de proporción 4:5, separación compacta y esquinas de 6 px como en la referencia elegida. El hero mantiene las máscaras exactas del nombre y el recorte alfa del retrato, sin sustituirlo por una forma geométrica. El teaser es un marco horizontal compacto, sin el libro 3D ni su pie anterior. La carta conserva papel, sobre y sello como objeto material.

## Components

- **Hero (`Elias`):** nombre LUISA ARROYO, retrato RGBA de 1072 × 1219, nota de autora, navegación y teaser. El carrusel de libros sigue presente como código genérico, pero `App.tsx` ya no le pasa `books`; el sitio activo pasa `featuredTeaser`.
- **Teaser destacado:** ID `gITVbLHIJBY`, *Nacidos para resistir*. Se reproduce sin sonido y en bucle tras la apertura del hero mientras la sección está visible. Se desmonta al salir de pantalla o al ocultar la pestaña. Tiene botón para pausar y reanudar; con movimiento reducido muestra primero la miniatura y espera una acción explícita. No muestra título, crédito ni enlace debajo del marco, pues se superponían a “ARROYO”. YouTube identifica la publicación como de Eduardo Pimienta; el sitio no atribuye esa publicación a Luisa.
- **Reconocimiento:** se dedica únicamente a *Nacidos para resistir*: destaca el primer lugar en Festivideo EDA 2026 y conduce al documental en la videoteca. El logo original aparece como sello compacto junto a la distinción, antes del título. Las dos fotos son las del directorio `portafolio/nacidos`: la entrevista de Under The Legacy y el registro de Cerberus. No incluye tarjetas de otras producciones.
- **Videoteca:** ocho videos distintos: los cinco originales y los IDs `XXTSqqFe1mc`, `6d9WOoDL_LU` y `pkk3g6DvUs4`. La referencia de galería curva se adapta a una tira continua e infinita de paneles sobre papel claro: la rueda vertical u horizontal la desplaza, el arrastre sigue al puntero y conserva inercia al soltar, y la velocidad abomba el centro antes de volver a una fila plana. Las flechas y el teclado también desplazan la tira; cada panel abre directamente su video. La tira es compacta (350/390/410 px según ancho) y mantiene las tarjetas visibles durante el abombamiento. El fondo muestra tenuemente la imagen de la pieza central sin oscurecer la sección. El documental principal muestra el logo real de *Nacidos para resistir* sobre la foto de Cerberus; Under The Legacy usa su foto de entrevista y las demás piezas sus miniaturas respectivas de YouTube. El reproductor monta `youtube-nocookie.com` bajo demanda; cerrar vuelve a la galería. Los títulos de `XXTSqqFe1mc` y `6d9WOoDL_LU` son provisionales porque no se pudo consultar sus metadatos en YouTube. Las imágenes originales están en `portafolio/nacidos`; las copias WebP de entrega están en `public/images/nacidos`.
- **Detrás de la imagen:** seis imágenes de `fotos_en_trabajo` muestran un retrato creativo en estudio, montaje de iluminación, equipo en exteriores, rodaje en estudio, un retrato con cámara y preparación de cámara. En escritorio, el componente `CardDeal` adapta la referencia proporcionada: sobre un fondo gris, el título centrado sube, se desenfoca y desaparece con el scroll; las tarjetas entran delante de él con curvatura y un baño de rosa vintage, luego forman una cuadrícula de tres columnas y dos filas. El recorrido se acortó a 1,7 alturas de panel; el panel llega a 680 px. En móvil y con movimiento reducido aparece una cuadrícula fija. El retrato de fondo verde permanece primero. Los marcos claros, pies bajo las imágenes y numeración discreta en rosa evitan rótulos y degradados encima de las fotos. Cada imagen abre el lightbox compartido con el archivo fotográfico. Los originales PNG y JPEG, y sus copias WebP de entrega en `public/images/trabajo`, tienen nombres descriptivos. El retrato creativo es una imagen generada; no se presenta como registro documental de un rodaje. Estas imágenes no se mezclan con las series del portafolio.
- **Archivo fotográfico:** título visible «Archivo fotográfico» y subtítulo de la propuesta editorial sobre la vida cotidiana. La referencia `MorphGallery` proporcionada por el usuario reemplaza por completo la retícula anterior. Las 46 imágenes WebP aparecen en una cuadrícula de proporción 4:5 sobre papel claro, con 2/3/4 columnas según ancho y scroll natural. Las miniaturas se muestran en blanco y negro con un ligero aumento de contraste; al pasar el puntero o enfocar con teclado recuperan el color y aumentan ligeramente. Al abrir una foto, una malla WebGL curva la imagen desde su casilla hasta la vista ampliada; las flechas, el teclado y el gesto horizontal animan la navegación, y el cierre devuelve la foto a su lugar. La vista muestra título, categoría, posición y controles en español. Si WebGL2 no está disponible, se muestra la imagen HTML; con movimiento reducido se acortan las transiciones. El visor anterior permanece únicamente para las fotografías de «Detrás de la imagen». Las 16 fotografías nuevas de `portafolio` tienen nombres descriptivos tanto en los originales como en sus copias WebP de `public/images/portafolio`. La carpeta `portafolio/ilustraciones` queda excluida.
- **Capacidades:** cuatro tarjetas 3D en retícula 2×2, solo tipografía (sin fotografía): número, título, subtítulo y descripción. Al pasar el cursor se inclinan en perspectiva (±10°), aparece un reflejo rosa siguiendo el puntero y un reverso oscuro revela las cuatro capacidades; las demás tarjetas se atenúan. En táctil el reverso se abre con el botón «Capacidades» y en teclado aparece al enfocar el panel. Debajo, la mesa de trabajo (`MethodStage`) adapta la referencia de tarjetas de vidrio de 21st: un panel oscuro con aurora rosa y trama de puntos sostiene cinco tarjetas translúcidas apiladas con 12 px de solape, una por paso del método; al pasar el cursor la tarjeta se eleva, sube de capa y aclara su borde. A la derecha, un panel de vidrio agrupa las herramientas en píldoras translúcidas y cierra con el conteo de herramientas y frentes.
- **Trayectoria:** hitos y experiencia profesional con botón de impresión. `@media print` aísla la sección: oculta hero, resto de secciones, pie y controles, y la imprime en blanco como hoja de vida de dos páginas con su propio encabezado (nombre, roles, ubicación, teléfono, correo y enlaces). Las entradas animadas se fuerzan visibles al imprimir. El archivo `Hoja_de_vida_Luisa_Maria_Arroyo_2026.md` sigue siendo la versión markdown independiente; no está enlazado desde el sitio.
- **Contacto:** correo visible y copiable, enlaces externos y compositor `mailto:`. El botón abre el cliente de correo; no simula un envío desde el sitio.

## Do's and Don'ts

**Hacer**

- Mantener el hero aprobado y trabajar el resto sección por sección, asignando a cada bloque una función clara.
- Usar el rosa profundo sobre papel y el rosa claro para texto sobre carbón; conservar el gris cálido, el papel y la fotografía original.
- Mostrar imágenes y videos reales, con créditos y roles fieles a las fuentes de contenido.
- Ofrecer controles de pausa, foco visible y alternativas al movimiento en efectos que se repiten o responden al scroll.
- Mantener el formulario honesto: prepara un correo, no confirma recepción.

**Evitar**

- Reintroducir el naranja anterior, el carrusel de libros o el pie del teaser debajo de su marco.
- Atribuir a Luisa la publicación del teaser alojado en el canal de otra persona.
- Inventar métricas, porcentajes, experiencia, créditos o piezas de diseño que aún no tengan evidencia.
- Presentar el lightbox como plenamente accesible o la impresión como CV limpio antes de corregir esas funciones.
- Añadir más tarjetas, etiquetas o texto por inercia: la fotografía y cada proyecto necesitan espacio para leerse.
