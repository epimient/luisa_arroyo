# Portafolio profesional de Luisa María Arroyo Arrieta

> Documento maestro de contenido, arquitectura de información y especificaciones editoriales para el desarrollo de un sitio web de portafolio personal. Versión 1.0 — diciembre de 2026.

## 0. Propósito y reglas editoriales

El sitio presenta a Luisa María Arroyo Arrieta como creadora de contenidos audiovisuales y visuales con formación técnica, experiencia práctica en proyectos culturales, fotografía, diseño y comunicación digital. Su objetivo principal es respaldar su candidatura a un departamento de comunicaciones universitarias y, de manera complementaria, facilitar colaboraciones creativas y solicitudes de servicios.

El sitio debe ser un portafolio de evidencias, no una hoja de vida tradicional trasladada a una pantalla. Cada proyecto debe mostrar el trabajo real, explicar el rol de Luisa y conducir a una evidencia verificable cuando exista.

**Fuente principal:** `Hoja_de_vida_Luisa_Maria_Arroyo_2026.md`, complementada con las precisiones proporcionadas durante la entrevista de actualización de la hoja de vida.

**Reglas de publicación:**

- Los bloques identificados como **Texto público** se pueden utilizar como copy del sitio.
- Los bloques identificados como **Nota interna / implementación** no se muestran a los visitantes.
- Las rutas, nombres de archivos, títulos editoriales descriptivos y decisiones de diseño son propuestas para el desarrollo; no se presentan como hechos biográficos.
- No atribuir a Luisa la autoría exclusiva de proyectos colaborativos ni funciones que no estén confirmadas.
- Usar únicamente fotografías, fotogramas, piezas y videos reales de su portafolio, con permiso de publicación cuando corresponda. No utilizar imágenes de stock ni generadas por IA para simular trabajos realizados.
- No publicar datos de identificación, dirección residencial, firmas, certificados con datos sensibles ni teléfonos de referencias.
- Los cinco enlaces de YouTube están disponibles, pero su correspondencia con los proyectos y sus créditos debe verificarse antes de asignarlos a fichas individuales.
- Las fechas no confirmadas se omiten en la interfaz pública. No se usa «actualmente» para relaciones laborales sin confirmar su vigencia.
- La edición y el montaje audiovisual se presentan como conocimientos complementarios, sin atribuir especialización avanzada.

---

# 1. Identidad y posicionamiento

## 1.1. Nombre visible

**Luisa María Arroyo Arrieta**

Firma corta propuesta: **Luisa Arroyo**.

Lounicorn Films se presenta como perfil creativo enlazado al portafolio; no se afirma que sea una empresa registrada ni se utiliza como nombre legal sin confirmación.

## 1.2. Descriptor principal

**Producción audiovisual · Fotografía · Diseño gráfico · Comunicación digital**

## 1.3. Concepto editorial

**Historias que toman forma a través de la imagen.**

Una identidad visual personal que conecte la sensibilidad documental, la observación fotográfica, la comunicación gráfica y la cultura barranquillera. El énfasis está en la mirada de la autora, su participación real en proyectos y su capacidad de transformar ideas en piezas comunicativas.

## 1.4. Presentación breve

**Texto público**

Soy Luisa María Arroyo, creadora audiovisual y visual de Barranquilla. Trabajo con la fotografía, el video y el diseño para desarrollar contenidos que comuniquen ideas, documenten experiencias y conecten con las personas. Me interesa contar historias desde la observación, la investigación y la construcción de imágenes.

## 1.5. Biografía de una línea

Creadora audiovisual y visual en Barranquilla, Colombia, con formación en producción audiovisual y experiencia en fotografía, diseño y contenidos digitales.

## 1.6. Propuesta de valor

Integro investigación, narrativa visual, producción audiovisual y comunicación gráfica para desarrollar contenidos con una intención clara, una identidad coherente y atención a los detalles del proceso creativo.

## 1.7. Públicos principales

| Público | Qué busca | Contenido que lo atiende |
|---|---|---|
| Departamentos de comunicaciones universitarias | Perfil, capacidad de producción, evidencia y formación | Inicio, Sobre mí, Capacidades, CV y proyectos |
| Equipos creativos y productoras | Rol, experiencia en rodaje, narrativa y colaboración | Audiovisual, proyectos y contacto |
| Artistas, colectivos e iniciativas culturales | Experiencia musical y cultural | Documental, Under The Legacy, fotografía cultural |
| Marcas y emprendimientos | Identidad visual, contenidos y fotografía comercial | Diseño, comunicación digital y fotografía |

---

# 2. Arquitectura completa del sitio

## 2.1. Menú principal

| Etiqueta visible | Ruta propuesta | Contenido |
|---|---|---|
| Inicio | `/` | Presentación, proyectos destacados, reconocimiento y acceso a las categorías |
| Portafolio | `/portafolio` | Índice de todos los proyectos, con filtros por disciplina |
| Sobre mí | `/sobre-mi` | Biografía, trayectoria, formación, reconocimiento y herramientas |
| Capacidades | `/capacidades` | Áreas de trabajo, metodología y posibles aportes institucionales |
| Contacto | `/contacto` | Canales profesionales y formulario opcional |

Botón secundario en la cabecera: **Ver hoja de vida** → `/hoja-de-vida`.

No es necesario que cada disciplina ocupe un elemento de primer nivel. El menú Portafolio puede abrir un submenú con Audiovisual, Fotografía, Diseño gráfico y Comunicación digital. En móviles, el menú debe permanecer simple y accesible.

## 2.2. Mapa de páginas y rutas

```text
/
├── /portafolio
│   ├── /portafolio/audiovisual
│   │   ├── /portafolio/audiovisual/nacidos-para-resistir
│   │   ├── /portafolio/audiovisual/undead-sessions
│   │   └── /portafolio/audiovisual/stop-motion
│   ├── /portafolio/fotografia
│   │   ├── /portafolio/fotografia/mira-al-centro
│   │   ├── /portafolio/fotografia/carnaval-de-barranquilla
│   │   ├── /portafolio/fotografia/cocos-centro-barranquilla
│   │   ├── /portafolio/fotografia/productos
│   │   ├── /portafolio/fotografia/eventos-y-sesiones
│   │   └── /portafolio/fotografia/artistica-y-paisajes
│   ├── /portafolio/diseno-grafico
│   │   ├── /portafolio/diseno-grafico/identidad-visual
│   │   └── /portafolio/diseno-grafico/piezas-promocionales
│   └── /portafolio/comunicacion-digital
│       ├── /portafolio/comunicacion-digital/under-the-legacy
│       └── /portafolio/comunicacion-digital/redes-sociales
├── /sobre-mi
├── /capacidades
├── /hoja-de-vida
├── /contacto
├── /privacidad                 (si se recopilan datos personales)
└── /404
```

**Nota interna:** publicar páginas de colecciones o proyectos solo cuando cuenten con material real suficiente. Si falta evidencia, mantener la ficha en borrador o mostrar la disciplina dentro de Capacidades, sin crear una galería vacía. Las fichas de productos, sesiones, paisajes, identidad visual y redes sociales son colecciones de trabajos, no nombres de clientes o proyectos confirmados.

## 2.3. Elementos comunes

**Cabecera:** nombre o monograma, navegación, acceso a CV. El nombre retorna al inicio. En móvil: botón «Abrir menú» con estado accesible y cierre mediante teclado.

**Migas de pan en proyectos:** Inicio / Portafolio / Categoría / Proyecto.

**Pie de página público:**

> Luisa María Arroyo Arrieta  
> Producción audiovisual, fotografía y comunicación visual.  
> Barranquilla, Colombia.
>
> Explora mi trabajo · Sobre mí · Capacidades · Contacto · Hoja de vida
>
> [Lounicorn Films](https://www.instagram.com/lounicornfilms/) · [Louise Álvarez](https://www.instagram.com/louisealvarezc/) · [Nacidos para resistir](https://www.instagram.com/nacidospararesistirbaq/)
>
> © [año vigente] Luisa María Arroyo Arrieta. Los créditos de las obras colaborativas se indican en sus respectivas fichas.

---

# 3. Página Inicio

**Ruta:** `/`

**Título SEO:** Luisa Arroyo | Producción audiovisual, fotografía y comunicación visual

**Descripción SEO:** Portafolio de Luisa María Arroyo Arrieta, creadora audiovisual y visual en Barranquilla. Documental, fotografía, diseño gráfico y contenidos digitales.

## 3.1. Hero / portada

**Antetítulo:** PORTAFOLIO CREATIVO · BARRANQUILLA, COLOMBIA

# Historias que toman forma a través de la imagen.

Soy Luisa María Arroyo. Desarrollo contenidos audiovisuales, fotográficos y gráficos para comunicar ideas, documentar experiencias y construir relatos visuales con intención.

**Botón principal:** Explorar portafolio → `/portafolio`  
**Botón secundario:** Conoce mi trayectoria → `/sobre-mi`

**Nota interna:** utilizar un retrato autorizado de Luisa en un entorno creativo o un fotograma de su trabajo documental. Se puede añadir un montaje breve de material propio si hay clips aprobados, con reproducción silenciada opcional, sin impedir el acceso al texto y con control de pausa. No generar un retrato o una escena ficticia del rodaje.

## 3.2. Presentación editorial

## Una mirada creativa, diferentes formas de comunicar

Mi trabajo reúne el lenguaje audiovisual, la fotografía y el diseño gráfico. Me interesa comprender el contexto de cada proyecto, construir una narrativa y encontrar la manera visual más adecuada de transmitirla. Desde la preparación de una entrevista hasta la composición de una fotografía o una pieza para redes sociales, busco que la imagen tenga un propósito.

Mi formación en la Escuela Distrital de Arte de Barranquilla complementa mi experiencia en proyectos musicales, culturales y de comunicación visual.

**Enlace:** Más sobre mí → `/sobre-mi`

## 3.3. Reconocimiento destacado

**Antetítulo:** RECONOCIMIENTO · 2026

## Nacidos para resistir

Un documental de seis minutos sobre el rock en Barranquilla, dirigido y producido por Luisa Arroyo. El proyecto reúne investigación, guion y entrevistas para abordar una expresión de la cultura musical de la ciudad.

**Primer lugar — Festivideo 2026 de la Escuela Distrital de Arte (EDA).**

**Botón:** Conoce el documental → `/portafolio/audiovisual/nacidos-para-resistir`  
**Enlace secundario:** Visitar sitio del documental → `https://nacido-para-resistir.vercel.app/`

**Recurso visual:** fotograma real del documental o afiche oficial. Si hay una foto de la premiación y permiso, usarla en la ficha ampliada, no sustituirla por un trofeo genérico.

## 3.4. Proyectos seleccionados

## Una selección de mi trabajo

Explora proyectos que reúnen distintas formas de creación: documentales, sesiones musicales, fotografía urbana y experimentación audiovisual.

| Título visible | Categoría / subtítulo | Texto de tarjeta | Destino |
|---|---|---|---|
| Nacidos para resistir | Documental · Dirección y producción · 2026 | Una aproximación audiovisual a la escena del rock en Barranquilla. | `/portafolio/audiovisual/nacidos-para-resistir` |
| Undead Sessions | Música en vivo · Asistencia de cámara | Participación en el registro audiovisual de una sesión de Under The Legacy. | `/portafolio/audiovisual/undead-sessions` |
| Cocos en el centro de Barranquilla | Fotografía de objetos y alimentos | Una mirada a un elemento cotidiano dentro del entorno urbano y comercial del centro. | `/portafolio/fotografia/cocos-centro-barranquilla` |
| Mira al Centro | Fotografía urbana · 2012 | Registro del entorno urbano y cultural de Barranquilla durante una fotomaratón. | `/portafolio/fotografia/mira-al-centro` |

**Botón:** Ver todos los proyectos → `/portafolio`

**Nota interna:** seleccionar tres o cuatro fichas con imágenes disponibles. Si una fotografía antigua aún no ha sido digitalizada, reemplazar su tarjeta por otro proyecto con evidencia, no por una imagen de internet.

## 3.5. Áreas creativas

## Cuatro lenguajes, una intención comunicativa

### Producción audiovisual

Investigación, guion, dirección, entrevistas, manejo de cámaras y producción de contenidos. Desarrollo proyectos que encuentran en el video una forma de documentar y contar historias.

**Enlace:** Explorar audiovisual → `/portafolio/audiovisual`

### Fotografía

Fotografía artística, urbana, cultural, comercial y de eventos. Trabajo con la composición, la iluminación y el retoque para construir imágenes que respondan a cada contexto.

**Enlace:** Explorar fotografía → `/portafolio/fotografia`

### Diseño gráfico

Logotipos, identidad visual, afiches y piezas impresas o digitales. Diseño recursos gráficos orientados a comunicar de forma clara y coherente.

**Enlace:** Explorar diseño → `/portafolio/diseno-grafico`

### Comunicación digital

Creación de publicaciones y contenidos para Instagram y Facebook, administración de redes sociales y desarrollo de recursos visuales para iniciativas y proyectos creativos.

**Enlace:** Explorar contenidos → `/portafolio/comunicacion-digital`

## 3.6. Aporte a equipos de comunicaciones

## Contenidos que acompañan la vida de una institución

Me interesa aportar a equipos de comunicación que necesitan documentar actividades, visibilizar proyectos, acercar información a sus comunidades y construir contenidos visuales coherentes con su identidad.

Puedo contribuir a la preparación y realización de entrevistas, cobertura fotográfica y audiovisual de eventos, creación de piezas gráficas, producción de contenidos para medios digitales y divulgación de iniciativas académicas y culturales.

**Botón:** Conoce mis capacidades → `/capacidades#comunicacion-institucional`

## 3.7. Cierre

## ¿Tienes una historia que contar o un proyecto por desarrollar?

Conversemos sobre las posibilidades de darle forma a través del video, la fotografía y la comunicación visual.

**Botón principal:** Hablemos → `/contacto`  
**Botón secundario:** Ver hoja de vida → `/hoja-de-vida`

---

# 4. Página Portafolio — índice general

**Ruta:** `/portafolio`

**Título SEO:** Portafolio creativo | Luisa Arroyo

**Descripción SEO:** Proyectos audiovisuales, fotografía cultural y comercial, diseño gráfico y comunicación digital de Luisa Arroyo.

# Portafolio

Cada proyecto es una manera distinta de observar, interpretar y comunicar. Esta selección reúne trabajos audiovisuales, ejercicios fotográficos y experiencias de creación visual desarrolladas en contextos culturales, musicales, comerciales y personales.

## Filtros

- Todos
- Audiovisual
- Fotografía
- Diseño gráfico
- Comunicación digital

El filtro Todos muestra primero Nacidos para resistir y luego las fichas con evidencia publicada. El resto se ordena editorialmente, no cronológicamente si faltan fechas. Si una ficha pertenece a dos disciplinas, puede aparecer en ambos filtros sin duplicar la URL.

**Tarjeta de proyecto:** imagen real, categoría, título, rol si procede, año solo si se conoce y enlace «Ver proyecto». No mostrar cifras de visitas, impacto, cantidad de clientes o premios no acreditados.

**Texto sin resultados:** Todavía no hay proyectos publicados en esta categoría. Puedes explorar las demás disciplinas o conocer mis capacidades.

## Navegación secundaria

| Categoría | Texto breve |
|---|---|
| Audiovisual | Historias, entrevistas y proyectos de realización audiovisual. |
| Fotografía | Cultura, espacios cotidianos, productos y eventos. |
| Diseño gráfico | Identidad visual y piezas de comunicación gráfica. |
| Comunicación digital | Contenidos visuales para redes y proyectos creativos. |

---

# 5. Audiovisual — página de categoría

**Ruta:** `/portafolio/audiovisual`

**Título SEO:** Producción audiovisual | Luisa Arroyo

# Producción audiovisual

La imagen en movimiento permite contar historias, registrar experiencias y acercarse a realidades que merecen ser escuchadas. Mi trabajo audiovisual combina investigación, preparación narrativa, dirección y participación en procesos de producción, con conocimientos complementarios de edición y montaje.

## Proyectos

- **Nacidos para resistir:** documental sobre el rock en Barranquilla, primer lugar en Festivideo EDA 2026.
- **Undead Sessions:** participación como asistente de cámara en una sesión musical en vivo de Under The Legacy.
- **Experimentación en stop motion:** realización de un video corto con animación fotograma a fotograma.

**Cierre:** Desde una entrevista hasta un proyecto documental, me interesa participar en producciones que comuniquen una idea a través de una construcción visual y narrativa.

**Enlace:** Conoce mis capacidades audiovisuales → `/capacidades#audiovisual`

## 5.1. Ficha — Nacidos para resistir

**Ruta:** `/portafolio/audiovisual/nacidos-para-resistir`

**Título SEO:** Nacidos para resistir | Documental dirigido por Luisa Arroyo

**Descripción SEO:** Documental de seis minutos sobre el rock en Barranquilla, dirigido y producido por Luisa Arroyo. Primer lugar en Festivideo EDA 2026.

**Antetítulo:** DOCUMENTAL · 2026

# Nacidos para resistir

Una aproximación audiovisual a la escena del rock en Barranquilla y a su expresión dentro de la cultura musical de la ciudad.

| Ficha técnica | Información |
|---|---|
| Formato | Documental |
| Duración | 6 minutos |
| Año | 2026 |
| Contexto | Escuela Distrital de Arte (EDA), Barranquilla |
| Rol de Luisa | Directora y productora |
| Participación | Investigación, guion, entrevistas, dirección y producción |
| Reconocimiento | Primer lugar, Festivideo EDA 2026 |

## El proyecto

*Nacidos para resistir* aborda el rock en Barranquilla mediante una propuesta documental que combina investigación, entrevistas y narrativa audiovisual. El proyecto busca visibilizar esta expresión musical como parte de la vida cultural de la ciudad.

## Mi participación

Participé en la investigación de la temática, la elaboración del guion y la realización de entrevistas. Como directora y productora, asumí responsabilidades en la construcción narrativa, la coordinación de la realización y la articulación de las etapas del proyecto.

## El proceso creativo

**Investigación y preproducción.** Aproximación al tema, contextualización y preparación del guion y de las entrevistas.

**Producción.** Dirección del proyecto, realización de entrevistas y coordinación de las actividades de producción.

**Construcción del relato.** Participación en las etapas de realización del documental para integrar el material y dar forma a la propuesta narrativa.

## Reconocimiento

El proyecto obtuvo el primer lugar en el Festivideo 2026 de la Escuela Distrital de Arte de Barranquilla. Este reconocimiento representa un hito en mi formación y trayectoria audiovisual.

## Explora el documental

- [Sitio oficial del proyecto](https://nacido-para-resistir.vercel.app/)
- [Instagram de Nacidos para resistir](https://www.instagram.com/nacidospararesistirbaq/)

**Nota interna:** incorporar el reproductor del documental una vez confirmado cuál de los cinco videos corresponde a la obra. La usuaria confirmó que está en YouTube, pero no se ha identificado el enlace individual. Añadir afiche, fotogramas, imágenes de rodaje y evidencia de la premiación solamente si existen y se autorizan. Transcribir los créditos oficiales del video para reconocer al equipo. No deducir nombres de entrevistados, locaciones específicas ni técnicas de cámara a partir del tema.

**Siguiente proyecto:** Undead Sessions → `/portafolio/audiovisual/undead-sessions`

## 5.2. Ficha — Undead Sessions

**Ruta:** `/portafolio/audiovisual/undead-sessions`

**Antetítulo:** MÚSICA EN VIVO · ASISTENCIA DE CÁMARA

# Under The Legacy — Undead Sessions

Participación en el registro audiovisual de una sesión musical en vivo de la agrupación Under The Legacy.

| Ficha técnica | Información |
|---|---|
| Tipo | Sesión musical en vivo |
| Agrupación | Under The Legacy |
| Rol | Asistente de cámara |
| Año | Omitir hasta confirmación |

## El proyecto

La grabación de una presentación musical en vivo requiere atención a lo que sucede frente a la cámara y coordinación entre las personas que hacen parte de la producción. En Undead Sessions participé como asistente de cámara, apoyando el registro audiovisual de la agrupación.

## Mi participación

Apoyo en actividades de cámara durante la grabación de la sesión y colaboración en el registro visual de la presentación musical.

## Evidencia

**Texto del botón (cuando esté identificado):** Ver sesión musical en YouTube.

**Nota interna:** confirmar el título exacto de la sesión, año, enlace específico, créditos, imágenes de rodaje y fotogramas autorizados. No describir a Luisa como directora, editora o directora de fotografía de esta producción.

**Proyecto relacionado:** Contenidos para Under The Legacy → `/portafolio/comunicacion-digital/under-the-legacy`

## 5.3. Ficha — Experimentación en stop motion

**Ruta:** `/portafolio/audiovisual/stop-motion`

**Antetítulo:** ANIMACIÓN · REALIZACIÓN AUDIOVISUAL

# Experimentación en stop motion

Un ejercicio de narrativa visual mediante la animación fotograma a fotograma.

| Ficha técnica | Información |
|---|---|
| Formato | Video corto |
| Técnica | Stop motion |
| Rol | Realización audiovisual |

## El proyecto

Este trabajo explora las posibilidades expresivas del movimiento construido a partir de imágenes sucesivas. La técnica de stop motion permite transformar pequeños cambios entre fotogramas en una secuencia animada.

## Enfoque creativo

La propuesta forma parte de mi experiencia de experimentación audiovisual y de exploración de recursos de narrativa visual.

**Texto del botón (cuando esté identificado):** Ver video.

**Nota interna:** «Experimentación en stop motion» es un título editorial provisional. Confirmar título original, año, duración, técnica específica, créditos y video correspondiente. Evitar afirmar qué objetos, materiales o historia aparecen sin ver el trabajo.

---

# 6. Fotografía — página de categoría

**Ruta:** `/portafolio/fotografia`

**Título SEO:** Fotografía artística, cultural y comercial | Luisa Arroyo

# Fotografía

La fotografía es una forma de prestar atención a los espacios, los objetos y las expresiones que hacen parte de la vida cotidiana. Mi experiencia reúne fotografía artística, urbana y cultural, registro de eventos, sesiones y fotografía de productos, con conocimientos en manejo de cámaras, iluminación y retoque digital.

## Colecciones

| Colección | Texto visible |
|---|---|
| Mira al Centro | Una aproximación fotográfica al entorno urbano de Barranquilla. |
| Carnaval de Barranquilla | Registro de manifestaciones culturales y festivas de la ciudad. |
| Cocos en el centro de Barranquilla | Objetos cotidianos y alimentos situados en su contexto urbano. |
| Fotografía de productos | Imágenes comerciales y visualización de objetos. |
| Eventos y sesiones | Registro de celebraciones y experiencias fotográficas. |
| Fotografía artística y paisajes | Exploraciones visuales, espacios y entorno. |

**Nota interna:** utilizar una galería editorial de proporciones mixtas que conserve el encuadre original. Para fotografías documentales, evitar filtros que alteren el contenido o el contexto. Las fotos de personas deben contar con autorización cuando sea necesaria.

## 6.1. Ficha — Fotomaratón Mira al Centro

**Ruta:** `/portafolio/fotografia/mira-al-centro`

**Antetítulo:** FOTOGRAFÍA URBANA · 2012

# Mira al Centro

Registro fotográfico del entorno urbano y cultural del centro de Barranquilla durante la participación en la fotomaratón Mira al Centro.

## La experiencia

Este trabajo reúne una aproximación al centro de la ciudad desde la observación fotográfica. La participación en la fotomaratón forma parte de mi trayectoria de acercamiento a la fotografía urbana y cultural.

**Lugar:** Barranquilla, Atlántico, Colombia.  
**Año:** 2012.  
**Participación:** Fotógrafa participante.

## Galería

Publicar una selección de las fotografías originales de la actividad. Cada imagen llevará un título descriptivo y un pie de foto cuando la información esté confirmada.

**Nota interna:** digitalizar los originales disponibles. No afirmar que ganó un premio o que la actividad tuvo un organizador específico sin documentación. No identificar personas, lugares exactos o fecha del recorrido a partir de suposiciones.

## 6.2. Ficha — Carnaval de Barranquilla

**Ruta:** `/portafolio/fotografia/carnaval-de-barranquilla`

**Antetítulo:** FOTOGRAFÍA CULTURAL · 2012

# Carnaval de Barranquilla

Un registro fotográfico de expresiones artísticas, culturales y festivas de Barranquilla.

## La experiencia

La fotografía permite conservar instantes de una celebración colectiva y observar las distintas formas en que una ciudad expresa su identidad cultural. Este registro corresponde a mi experiencia fotográfica durante el Carnaval de Barranquilla en 2012.

**Lugar:** Barranquilla, Colombia.  
**Año:** 2012.  
**Participación:** Registro fotográfico.

## Galería

Selección de imágenes originales de la experiencia.

**Nota interna:** no presentar este trabajo como cobertura oficial de la organización del Carnaval ni como encargo institucional. No identificar comparsas o eventos concretos sin confirmar los pies de foto.

## 6.3. Ficha — Cocos en el centro de Barranquilla

**Ruta:** `/portafolio/fotografia/cocos-centro-barranquilla`

**Antetítulo:** FOTOGRAFÍA DE OBJETOS Y ALIMENTOS · ENTORNO URBANO

# Cocos en el centro de Barranquilla

Una mirada a un elemento cotidiano dentro del entorno coloquial y comercial del centro de la ciudad.

## La propuesta

Este trabajo fotográfico explora los cocos como objetos de interés visual dentro de su contexto urbano. La propuesta acerca la fotografía de alimentos y objetos a la observación de la vida cotidiana de Barranquilla, donde el entorno forma parte de la lectura de la imagen.

## Enfoque visual

La fotografía se interesa tanto por el objeto como por su relación con el espacio que lo rodea. El contexto contribuye a construir una imagen que reúne observación, composición y referencias a la cotidianidad de la ciudad.

**Disciplina:** fotografía de objetos y alimentos.  
**Contexto:** centro de Barranquilla.  
**Fecha:** omitir hasta confirmación.

## Galería

Fotografía o serie original de los cocos.

**Pie descriptivo propuesto:** Cocos fotografiados en un entorno cotidiano del centro de Barranquilla.

**Nota interna:** el título es una propuesta descriptiva para organizar la obra. No atribuir características específicas de luz, color, textura, encuadre, vendedor o ubicación exacta sin inspeccionar la fotografía. Si hay una única fotografía, presentarla como obra individual, no como una serie extensa.

## 6.4. Colección — Fotografía de productos

**Ruta:** `/portafolio/fotografia/productos`

# Fotografía de productos

Imágenes orientadas a presentar objetos, productos y sus características visuales. Mi experiencia en fotografía comercial reúne la preparación de la imagen, el manejo de cámaras, la iluminación, la composición y el retoque fotográfico.

## Galería comercial

Publicar fotografías reales de productos organizadas por trabajo. Incorporar nombre del producto, marca o cliente solo cuando haya autorización y se conozca el dato.

**Nota interna:** no confundir fotografía contextual de cocos con un encargo comercial. Usar esa obra como proyecto relacionado, no como evidencia de un cliente específico.

## 6.5. Colección — Eventos y sesiones

**Ruta:** `/portafolio/fotografia/eventos-y-sesiones`

# Eventos y sesiones fotográficas

Registro de celebraciones y eventos sociales, así como sesiones fotográficas para cumpleaños, quinceañeros y otros contextos. Mi interés es construir imágenes que documenten momentos y respondan a las necesidades de cada experiencia.

## Galería

Organizar las imágenes disponibles por sesión o actividad, respetando la privacidad y los permisos de las personas fotografiadas.

**Nota interna:** en imágenes de menores de edad, verificar autorización adecuada antes de publicar. No atribuir cobertura de congresos universitarios como experiencia ya realizada.

## 6.6. Colección — Fotografía artística y paisajes

**Ruta:** `/portafolio/fotografia/artistica-y-paisajes`

# Fotografía artística y paisajes

Una selección de exploraciones visuales relacionadas con espacios, entornos y formas de observar la realidad desde la fotografía. Esta colección reúne mi interés por la composición y la expresión artística a través de la imagen.

## Galería

Seleccionar fotografías del portafolio físico y digital que representen esta línea de trabajo.

**Nota interna:** añadir títulos, año, ubicación o intención artística solo si Luisa puede confirmarlos. Evitar nombres geográficos inferidos.

---

# 7. Diseño gráfico — página de categoría

**Ruta:** `/portafolio/diseno-grafico`

**Título SEO:** Diseño gráfico e identidad visual | Luisa Arroyo

# Diseño gráfico y comunicación visual

Mi experiencia en diseño gráfico complementa mi trabajo audiovisual y fotográfico. Desarrollo piezas para comunicar ideas, representar identidades y adaptar contenidos a diferentes medios impresos y digitales.

## Líneas de trabajo

### Identidad visual

Creación de logotipos y recursos gráficos para marcas y proyectos.

### Piezas promocionales

Diseño de afiches, pendones, tarjetas, invitaciones y materiales de comunicación impresa y digital.

### Recursos gráficos y aplicaciones

Diseño para sublimación, productos personalizados y papelería creativa.

## 7.1. Colección — Identidad visual

**Ruta:** `/portafolio/diseno-grafico/identidad-visual`

# Identidad visual y logotipos

La identidad visual ayuda a reconocer un proyecto y a comunicar su carácter. Mi experiencia en diseño de marcas incluye la creación de logotipos y recursos gráficos para diferentes iniciativas.

## Galería de identidades

Cada caso deberá mostrar el logotipo original y, cuando exista, sus aplicaciones reales. Presentar un caso por marca o iniciativa con la información confirmada.

**Plantilla pública por caso:**

- Nombre del proyecto o marca.
- Tipo de trabajo: logotipo, identidad visual u otro alcance confirmado.
- Rol desempeñado.
- Breve descripción de lo que se diseñó.
- Imágenes originales y aplicaciones.

**Nota interna:** no inventar marcas, brief, resultados comerciales, paletas, manuales de marca ni aplicaciones que no se hayan realizado. Los mockups se admiten como representaciones claramente identificadas de diseños propios, no como prueba de producción física.

## 7.2. Colección — Piezas promocionales

**Ruta:** `/portafolio/diseno-grafico/piezas-promocionales`

# Piezas gráficas y material promocional

Diseño de recursos visuales para comunicar información, promover actividades y acompañar necesidades de difusión en diferentes formatos.

## Formatos de trabajo

Afiches, pendones, tarjetas de presentación, invitaciones, piezas para impresión y sublimación, vasos y mugs personalizados, y papelería creativa.

## Galería

Mostrar las piezas originales clasificadas por formato o proyecto. Cuando sea posible, incluir la aplicación final o una fotografía de la pieza impresa, junto con una descripción del alcance de la participación.

**Cierre:** Me interesa adaptar la comunicación gráfica al contexto, el público y el medio donde será utilizada.

---

# 8. Comunicación digital — página de categoría

**Ruta:** `/portafolio/comunicacion-digital`

**Título SEO:** Contenidos digitales y redes sociales | Luisa Arroyo

# Comunicación digital

Las redes sociales reúnen distintos lenguajes visuales en un mismo espacio. Mi experiencia incluye la creación de contenidos para Instagram y Facebook, el diseño de publicaciones, la administración de redes y la producción de recursos visuales y audiovisuales para proyectos creativos.

## 8.1. Ficha — Under The Legacy

**Ruta:** `/portafolio/comunicacion-digital/under-the-legacy`

**Antetítulo:** MÚSICA · CONTENIDOS DIGITALES

# Under The Legacy — Contenidos visuales

Colaboración creativa en la producción de contenidos para la agrupación musical Under The Legacy.

## El proyecto

Esta experiencia reúne mi interés por la música y la comunicación visual. Mi participación se relaciona con la creación de recursos gráficos y audiovisuales destinados a la difusión de la propuesta artística de la banda.

## Mi participación

Creación de contenidos digitales y apoyo a la comunicación visual de proyectos de la agrupación.

## Galería y evidencias

Publicar únicamente piezas o videos en los que se confirme mi participación. Identificar el rol correspondiente en cada recurso.

**Nota interna:** no afirmar administración integral de las redes de la banda, métricas, campañas, resultados o fechas de colaboración sin confirmar. Solicitar los enlaces a publicaciones específicas y los créditos de cada video.

**Proyecto relacionado:** Undead Sessions → `/portafolio/audiovisual/undead-sessions`

## 8.2. Colección — Redes sociales

**Ruta:** `/portafolio/comunicacion-digital/redes-sociales`

# Contenidos para redes sociales

Creación de recursos visuales para Instagram y Facebook, incluyendo diseño de publicaciones y producción de contenidos gráficos, fotográficos y audiovisuales. Mi experiencia también abarca la administración de redes sociales y el uso de herramientas digitales para apoyar los procesos creativos.

## Galería de publicaciones

Mostrar publicaciones reales, indicando formato, proyecto y rol cuando se conozcan. Seleccionar piezas que demuestren capacidad de comunicar y adaptación al medio digital.

## Explora mis espacios creativos

- [Lounicorn Films](https://www.instagram.com/lounicornfilms/)
- [Nacidos para resistir](https://www.instagram.com/nacidospararesistirbaq/)
- [Louise Álvarez](https://www.instagram.com/louisealvarezc/)

**Nota interna:** confirmar qué cuentas administra y qué contenidos son de su autoría antes de describirlas como cuentas gestionadas por Luisa. Evitar cargar un feed de Instagram que requiera credenciales o falle para usuarios sin cuenta; utilizar miniaturas autorizadas y enlaces externos.

---
# 9. Página Sobre mí

**Ruta:** `/sobre-mi`

**Título SEO:** Sobre Luisa Arroyo | Trayectoria y formación creativa

**Descripción SEO:** Conoce la trayectoria de Luisa María Arroyo Arrieta, su formación audiovisual, experiencia creativa y reconocimiento en Festivideo EDA 2026.

**Antetítulo:** MI TRAYECTORIA

# Hola, soy Luisa Arroyo.

Soy creadora audiovisual y visual de Barranquilla, Colombia. Mi formación y experiencia reúnen la producción audiovisual, la fotografía, el diseño gráfico y la comunicación digital. Me interesa trabajar con imágenes que comuniquen, que permitan observar un contexto desde otra perspectiva y que construyan historias a partir de experiencias reales.

## Mi recorrido

Mi trayectoria creativa incluye experiencias de fotografía urbana y cultural, entre ellas mi participación en la fotomaratón Mira al Centro y el registro fotográfico del Carnaval de Barranquilla en 2012. Posteriormente complementé mis conocimientos fotográficos y cursé estudios de diseño gráfico, que fortalecieron mi acercamiento a la comunicación visual.

En 2026 culminé mi formación como Técnico Laboral por Competencias en Asistente en Producción Audiovisual en la Escuela Distrital de Arte (EDA) de Barranquilla. Esta formación me permitió integrar herramientas de investigación, guion, dirección, manejo de cámaras, iluminación, entrevistas y planificación de producciones.

Uno de los proyectos más significativos de mi trayectoria es *Nacidos para resistir*, un documental de seis minutos sobre la escena del rock en Barranquilla, en el que participé como directora y productora, además de asumir responsabilidades de investigación, guion y entrevistas. El documental obtuvo el primer lugar en el Festivideo 2026 de la EDA.

Mi experiencia también incluye colaboración en contenidos para la agrupación musical Under The Legacy, asistencia de cámara en una sesión musical en vivo, experimentación en stop motion y creación de piezas gráficas y contenidos digitales.

## Lo que guía mi trabajo

**Curiosidad.** Comprender el contexto y las necesidades de cada proyecto antes de construir su propuesta visual.

**Narrativa.** Encontrar una forma de contar la historia o comunicar la idea que dé sentido a las imágenes.

**Colaboración.** Trabajar con otras personas, escuchar perspectivas diferentes y participar de manera responsable en el proceso creativo.

**Atención al detalle.** Cuidar la composición, los recursos visuales, la preparación y la coherencia de los contenidos.

**Aprendizaje.** Incorporar conocimientos y herramientas que amplíen mis posibilidades de creación, incluyendo recursos digitales e inteligencia artificial como apoyo creativo.

## Formación académica

### Técnico Laboral por Competencias en Asistente en Producción Audiovisual

Escuela Distrital de Arte (EDA), Barranquilla — 2026. Graduada.

Formación en preproducción, producción y posproducción audiovisual, narrativa visual, elaboración de guiones y storyboards, manejo de cámaras, iluminación, entrevistas y realización audiovisual.

### Estudios en Diseño Gráfico

Universidad de Barranquilla (UB) — estudios no culminados.

Formación complementaria a mi trayectoria en diseño y comunicación visual.

### Formación complementaria

- Fotografía, 144 horas — Universidad del Atlántico, 2013.
- Técnica en Maquillaje — Academia Sandra, 2011.
- Manejo de herramientas de internet y correo electrónico — SENA, 2010.

Educación media culminada. La formación escolar y sus certificados se mantienen en la hoja de vida o documentación de postulación cuando se requieran; no es necesario mostrar el colegio en la portada del sitio.

## Experiencia profesional

### Producción audiovisual, fotografía y diseño gráfico independiente

Desarrollo de trabajos creativos en fotografía, diseño de piezas gráficas, comunicación visual, producción audiovisual y contenidos digitales. Experiencia en sesiones fotográficas, registro de eventos, fotografía comercial, material promocional, identidad visual y publicaciones para redes sociales.

### Arquicomercial — Diseñadora y secretaria

Actividades de diseño, atención al cliente y apoyo administrativo.

### Review — Impulsadora de ventas y vendedora

Promoción de productos, ventas y atención al público. Experiencia que complementa mis competencias de comunicación interpersonal y relacionamiento con clientes.

## Reconocimientos

**Primer lugar — Festivideo EDA 2026.**

Proyecto documental *Nacidos para resistir*. Escuela Distrital de Arte de Barranquilla. Dirección y producción audiovisual.

**Enlace:** Conoce el proyecto reconocido → `/portafolio/audiovisual/nacidos-para-resistir`.

## Trayectoria creativa y académica — selección de hitos

| Año | Hito |
|---|---|
| 2010 | Formación SENA en herramientas de internet y correo electrónico. |
| 2011 | Formación técnica en maquillaje, Academia Sandra. |
| 2012 | Fotomaratón Mira al Centro y registro fotográfico del Carnaval de Barranquilla. |
| 2013 | Curso de fotografía, Universidad del Atlántico. |
| 2026 | Graduación en producción audiovisual, EDA. |
| 2026 | Dirección y producción de Nacidos para resistir; primer lugar en Festivideo EDA. |

**Nota interna:** los trabajos freelance, estudios de diseño y colaboraciones sin fechas confirmadas se muestran en sus secciones, no en la línea de tiempo.

## Herramientas

| Disciplina | Software y herramientas |
|---|---|
| Diseño y retoque | Adobe Photoshop, Adobe Illustrator, Canva. |
| Edición audiovisual | DaVinci Resolve, CapCut. |
| Productividad | Microsoft Word, Microsoft Excel, Microsoft PowerPoint, Google Workspace. |
| Apoyo creativo con IA | ChatGPT y herramientas de generación de imágenes mediante IA. |

No mostrar porcentajes, estrellas ni barras de dominio. No incluir Lightroom, InDesign, Premiere Pro ni After Effects.

## Cierre

Me interesa seguir desarrollando mi trayectoria en proyectos donde la creatividad, la narrativa visual y la comunicación permitan acercar historias e información a diferentes públicos.

**Botón principal:** Explorar mi trabajo → `/portafolio`  
**Botón secundario:** Ver hoja de vida → `/hoja-de-vida`

---

# 10. Página Capacidades

**Ruta:** `/capacidades`

**Título SEO:** Capacidades creativas y comunicación institucional | Luisa Arroyo

# Lo que puedo aportar a un proyecto

Mi trabajo integra distintas disciplinas que pueden complementarse según las necesidades de cada iniciativa. Desde la preparación de una producción audiovisual hasta la creación de una pieza gráfica, mi enfoque busca que los contenidos respondan a una intención comunicativa.

## Producción audiovisual {#audiovisual}

Puedo participar en las etapas de preparación, producción y realización de contenidos audiovisuales, aportando conocimientos en investigación, guion, narrativa, dirección, operación de cámaras, iluminación y entrevistas.

- Investigación y contextualización de temas.
- Elaboración de guiones y storyboards.
- Planificación y coordinación de producciones.
- Dirección y producción de proyectos audiovisuales.
- Grabación de videos y entrevistas.
- Apoyo en rodaje y asistencia de cámara.
- Conocimientos complementarios de edición y montaje.

**Ejemplos de posibles aplicaciones:** documentales, entrevistas, testimonios, registros de actividades y contenidos audiovisuales para difusión.

**Evidencia relacionada:** Nacidos para resistir y Undead Sessions.

## Fotografía {#fotografia}

Puedo realizar registros fotográficos y desarrollar imágenes para diferentes contextos, desde la observación artística y cultural hasta la presentación de productos y la cobertura de eventos.

- Manejo de cámaras y composición.
- Iluminación para fotografía y video.
- Fotografía artística, urbana y cultural.
- Fotografía de objetos y productos.
- Sesiones y cobertura de eventos.
- Retoque y tratamiento digital de imágenes.

**Evidencia relacionada:** Mira al Centro, Carnaval de Barranquilla y Cocos en el centro de Barranquilla.

## Diseño gráfico y comunicación visual {#diseno}

Puedo apoyar la creación de recursos gráficos para comunicar ideas y acompañar proyectos, marcas e iniciativas en medios físicos y digitales.

- Diseño de logotipos e identidad visual.
- Afiches, pendones y material promocional.
- Tarjetas, invitaciones y papelería creativa.
- Diseño de piezas impresas y digitales.
- Recursos gráficos para redes sociales y productos personalizados.

**Evidencia relacionada:** colecciones de identidad visual y piezas promocionales, cuando se encuentren publicadas.

## Comunicación digital {#comunicacion-digital}

Puedo contribuir a la creación y organización de contenidos que respondan a las características de los medios digitales y de sus públicos.

- Diseño de publicaciones para Instagram y Facebook.
- Creación de contenidos multimedia.
- Administración de redes sociales.
- Recursos gráficos, fotográficos y audiovisuales para difusión.
- Herramientas digitales e IA generativa como apoyo creativo.

**Evidencia relacionada:** contenidos para Under The Legacy y perfiles creativos enlazados.

## Comunicación institucional y universitaria {#comunicacion-institucional}

La vida universitaria reúne actividades, experiencias, investigaciones y proyectos que pueden comunicarse mediante historias e imágenes. Mi perfil puede contribuir a los equipos responsables de hacer visible el trabajo de las comunidades académicas.

| Necesidad institucional | Posible aporte |
|---|---|
| Cobertura de actividades | Registro fotográfico y audiovisual de conferencias, congresos, encuentros y actividades estudiantiles. |
| Divulgación académica | Apoyo en videos, entrevistas y piezas visuales para comunicar proyectos e iniciativas de investigación. |
| Comunicación de eventos | Afiches, piezas promocionales, recursos para difusión digital y cobertura visual. |
| Historias de la comunidad | Preparación y realización de entrevistas y testimonios de estudiantes, docentes y otros integrantes. |
| Canales digitales | Creación de publicaciones, fotografía y material audiovisual adaptado a redes sociales. |
| Cultura y bienestar | Registro y producción de contenidos sobre iniciativas culturales y actividades de la comunidad. |
| Identidad institucional | Apoyo en la producción de piezas siguiendo los lineamientos gráficos y editoriales del equipo de comunicaciones. |

**Texto público de cierre:** Me interesa participar en equipos interdisciplinarios, colaborar con distintas dependencias y contribuir a contenidos que comuniquen con claridad, sensibilidad y coherencia visual.

**Nota interna:** esta sección describe capacidades transferibles y posibles aplicaciones, no experiencia universitaria ya acreditada. No inventar clientes universitarios, campañas institucionales realizadas ni indicadores de impacto.

## Mi enfoque de trabajo

**Texto público:** cada proyecto tiene necesidades diferentes. Estas son las etapas que orientan mi participación creativa y que pueden ajustarse al alcance de cada producción.

| Etapa | Descripción |
|---|---|
| 01. Comprender | Identificar el mensaje, el contexto, el público y las necesidades de comunicación. |
| 02. Planificar | Preparar la propuesta visual, referencias, guion o storyboard cuando corresponda, así como los recursos necesarios. |
| 03. Crear | Realizar la grabación, fotografía o elaboración de piezas, según la disciplina y el rol asignado. |
| 04. Revisar | Organizar el material, realizar ajustes y colaborar con el equipo en la preparación de los contenidos finales. |
| 05. Entregar | Preparar los recursos acordados para su presentación, publicación o uso en el canal correspondiente. |

## Competencias transversales

Creatividad e iniciativa; sensibilidad artística y cultural; liderazgo y coordinación de proyectos creativos; comunicación asertiva; trabajo en equipo; planificación y cumplimiento de plazos; investigación y narrativa visual; adaptabilidad; aprendizaje autónomo; resolución de problemas; atención al detalle; trabajo bajo presión y relacionamiento con el público.

**Botón:** Conversemos sobre tu proyecto → `/contacto`.

---

# 11. Página Hoja de vida

**Ruta:** `/hoja-de-vida`

**Título SEO:** Hoja de vida | Luisa María Arroyo Arrieta

# Hoja de vida

## Luisa María Arroyo Arrieta

Producción audiovisual · Fotografía · Diseño gráfico · Comunicación digital

Barranquilla, Atlántico, Colombia.

### Perfil profesional

Técnica laboral por competencias en producción audiovisual, egresada de la Escuela Distrital de Arte (EDA) en 2026, con estudios en diseño gráfico y formación complementaria en fotografía. Experiencia en dirección y producción audiovisual, creación de contenidos multimedia, fotografía artística y comercial, identidad visual, diseño de piezas gráficas y administración de redes sociales.

Cuenta con competencias en investigación, elaboración de guiones y storyboards, manejo de cámaras, iluminación, entrevistas, registro de eventos y planificación de producciones, complementadas con conocimientos de edición y montaje audiovisual. Directora y productora de *Nacidos para resistir*, documental de seis minutos sobre el rock en Barranquilla, ganador del primer lugar en el Festivideo EDA 2026.

### Formación académica

- **Técnico Laboral por Competencias en Asistente en Producción Audiovisual** — Escuela Distrital de Arte (EDA), 2026.
- **Estudios en Diseño Gráfico** — Universidad de Barranquilla (UB), no culminados.
- Educación media culminada.

### Formación complementaria

- Fotografía (144 horas) — Universidad del Atlántico, 2013.
- Técnica en Maquillaje — Academia Sandra, 2011.
- Manejo de herramientas de internet y correo electrónico — SENA, 2010.

### Experiencia profesional

**Producción audiovisual, fotografía y diseño gráfico independiente.** Grabación y producción de contenidos, sesiones y registro fotográfico, fotografía de productos, retoque, logotipos, identidad visual, piezas impresas y digitales, publicaciones y administración de redes sociales.

**Arquicomercial — Diseñadora y secretaria.** Actividades de diseño, atención al cliente y apoyo administrativo.

**Review — Impulsadora de ventas y vendedora.** Promoción de productos y atención al público.

### Proyectos y reconocimientos

- **Nacidos para resistir (2026):** directora y productora; investigación, guion y entrevistas. Primer lugar en Festivideo EDA 2026.
- **Under The Legacy:** colaboración creativa y producción de contenidos.
- **Undead Sessions:** asistencia de cámara en una sesión musical en vivo.
- **Stop motion:** realización de un video corto mediante animación fotograma a fotograma.
- **Fotomaratón Mira al Centro (2012):** participación y registro fotográfico urbano.
- **Carnaval de Barranquilla (2012):** registro fotográfico cultural.
- **Cocos en el centro de Barranquilla:** fotografía de objetos y alimentos en contexto urbano.
- Fotografía comercial, artística y de eventos; diseño gráfico y creación de contenidos digitales.

### Competencias técnicas

Preproducción, producción y posproducción audiovisual; investigación y narrativa; guiones y storyboards; dirección; entrevistas; manejo de cámaras e iluminación; fotografía, composición y retoque; conocimientos de edición y montaje; identidad visual, diseño gráfico y comunicación digital; creación y administración de contenidos para redes sociales e IA como herramienta de apoyo creativo.

### Herramientas digitales

Adobe Photoshop, Adobe Illustrator, Canva, DaVinci Resolve, CapCut, Microsoft Word, Microsoft Excel, Microsoft PowerPoint, Google Workspace, ChatGPT y herramientas de generación de imágenes mediante IA.

### Competencias personales

Creatividad, sensibilidad cultural, liderazgo, trabajo en equipo, comunicación asertiva, organización, investigación, narrativa visual, adaptabilidad, resolución de problemas y atención al detalle.

### Referencias

Disponibles previa solicitud.

**Botones:**

- Descargar hoja de vida (PDF) — habilitar únicamente cuando exista un PDF público actualizado y revisado.
- Explorar portafolio → `/portafolio`.
- Contactar → `/contacto`.

**Nota interna:** esta página es una versión pública navegable de la hoja de vida, no el archivo maestro completo. Mantener ambos sincronizados. La hoja de vida PDF, idealmente de una o dos páginas, debe tener enlaces al portafolio y una composición legible, sin datos sensibles. No enlazar un PDF inexistente. Puede incorporarse un botón «Imprimir hoja de vida» si se implementa una vista de impresión limpia.

---

# 12. Página Contacto

**Ruta:** `/contacto`

**Título SEO:** Contacto | Luisa Arroyo — Portafolio creativo

# Hablemos

¿Tienes un proyecto audiovisual, una iniciativa cultural, una necesidad de comunicación visual o una oportunidad de colaboración? Me interesa conocer tu propuesta y conversar sobre las posibilidades de aportar desde mi experiencia creativa.

## Canales de contacto

**Ubicación:** Barranquilla, Atlántico, Colombia.

**Correo:** [lu_alvarezc@hotmail.com](mailto:lu_alvarezc@hotmail.com).

**Espacios creativos:**

- [Lounicorn Films — Instagram](https://www.instagram.com/lounicornfilms/)
- [Louise Álvarez — Instagram](https://www.instagram.com/louisealvarezc/)
- [Nacidos para resistir — Instagram](https://www.instagram.com/nacidospararesistirbaq/)
- [Sitio web del documental](https://nacido-para-resistir.vercel.app/)

**Nota interna:** verificar con Luisa el consentimiento y vigencia del correo antes de publicar. El teléfono del CV es +57 301 685 5120; se recomienda no exponerlo en la primera versión pública. Si ella lo autoriza expresamente, añadirlo como canal de contacto, sin asumir que tiene WhatsApp habilitado.

## Formulario de contacto (opcional)

**Título:** Cuéntame sobre tu propuesta.

**Introducción:** Completa los siguientes datos para iniciar una conversación sobre tu proyecto u oportunidad profesional.

| Campo | Tipo | Obligatorio | Microcopy |
|---|---|---|---|
| Nombre | Texto | Sí | Tu nombre completo |
| Correo electrónico | Email | Sí | correo@ejemplo.com |
| Organización o proyecto | Texto | No | Nombre de tu organización o iniciativa |
| Motivo del contacto | Selector | Sí | Selecciona una opción |
| Mensaje | Texto largo | Sí | Cuéntame brevemente qué necesitas o qué oportunidad deseas compartir |
| Autorización de datos | Casilla sin premarcar | Sí, si se implementa el formulario | He leído la política de privacidad y autorizo el tratamiento de mis datos para responder esta solicitud. |

**Opciones del motivo:** Oportunidad laboral; Producción audiovisual; Fotografía; Diseño y comunicación visual; Contenidos digitales; Colaboración cultural; Otro.

**Botón:** Enviar mensaje.

**Mensaje de envío:** Enviando tu mensaje…

**Mensaje de éxito:** Gracias por escribirme. Tu mensaje ha sido enviado.

**Mensaje de error:** No fue posible enviar el mensaje. Intenta nuevamente o utiliza el correo de contacto.

**Validación:** Completa los campos requeridos. / Introduce un correo electrónico válido. / Confirma que autorizas el tratamiento de tus datos para enviar la solicitud.

**Nota interna:** no prometer un plazo de respuesta. Si no existe un backend seguro y probado, omitir el formulario y usar únicamente un enlace de correo. Nunca simular el envío exitoso. Añadir controles antiabuso, validación de servidor y medidas de privacidad si se habilita.

---

# 13. Textos auxiliares del sitio

## 13.1. Página 404

# Esta página no está disponible

El contenido que buscas pudo haberse movido o todavía no estar publicado. Puedes regresar al inicio o explorar los proyectos del portafolio.

**Botones:** Volver al inicio · Explorar portafolio.

## 13.2. Accesibilidad y navegación

- Saltar al contenido principal.
- Abrir menú / Cerrar menú.
- Ver proyecto.
- Volver al portafolio.
- Proyecto anterior / Siguiente proyecto.
- Ampliar imagen / Cerrar imagen ampliada.
- Imagen anterior / Imagen siguiente.
- Reproducir video / Pausar video.
- Abrir video en YouTube.
- Abrir enlace externo (se abre en una nueva pestaña), solo si realmente se abre otra pestaña.
- Copiar correo electrónico / Correo copiado, solo tras copia efectiva.
- Ver créditos del proyecto.

## 13.3. Estados de contenido

| Situación | Texto |
|---|---|
| Cargando una galería | Cargando imágenes… |
| No hay resultados de filtro | No hay proyectos publicados con este filtro. Explora las demás categorías. |
| Video no disponible | No se pudo cargar el video. Puedes intentar abrirlo en YouTube. |
| Imagen no disponible | Esta imagen no está disponible en este momento. |
| Error de conexión | No fue posible cargar el contenido. Intenta nuevamente. |

No mostrar mensajes de «próximamente» como sustituto permanente de evidencia. Mantener los proyectos incompletos sin publicar.

## 13.4. Privacidad y uso de datos

**Ruta propuesta:** `/privacidad`, si se habilita la recopilación de datos o si los servicios incorporados lo requieren.

La política definitiva debe corresponder al funcionamiento real del sitio y revisarse antes de publicar. No publicar como política aprobada el siguiente esquema de requisitos internos.

Debe identificar a la persona responsable, un canal de contacto, qué datos se recopilan, con qué finalidad, cómo se almacenan y durante cuánto tiempo, quiénes los procesan, si hay transferencias o servicios externos, cómo se ejercen los derechos de las personas y cómo se gestionan cookies o contenido incrustado. Verificar los requisitos aplicables en Colombia con asesoramiento adecuado. Eliminar campos y rastreadores innecesarios; preferir enlaces externos o carga de videos bajo interacción del visitante.

---

# 14. Inventario de enlaces y evidencias

Los siguientes enlaces proceden de la hoja de vida. No se ha realizado una auditoría externa de su disponibilidad, contenido, titularidad ni créditos en este documento.

## 14.1. Enlaces identificados por contexto

| Recurso | URL | Uso previsto |
|---|---|---|
| Sitio de Nacidos para resistir | https://nacido-para-resistir.vercel.app/ | Ficha del documental, portada y contacto |
| Instagram de Nacidos para resistir | https://www.instagram.com/nacidospararesistirbaq/ | Ficha del documental, comunicación digital |
| Lounicorn Films | https://www.instagram.com/lounicornfilms/ | Portafolio creativo y contacto |
| Louise Álvarez | https://www.instagram.com/louisealvarezc/ | Enlace a perfil creativo y contacto |

## 14.2. Videos pendientes de clasificación y créditos

| Identificador | URL limpia | Título original | Rol de Luisa | Estado |
|---|---|---|---|---|
| YT-01 | https://www.youtube.com/watch?v=_AXstjrH8jg | Pendiente | Pendiente | Verificar |
| YT-02 | https://www.youtube.com/watch?v=b-mgch1ft9E | Pendiente | Pendiente | Verificar |
| YT-03 | https://www.youtube.com/watch?v=ek4nirLcAb0 | Pendiente | Pendiente | Verificar |
| YT-04 | https://www.youtube.com/watch?v=D5u4uaBoCOo | Pendiente | Pendiente | Verificar |
| YT-05 | https://www.youtube.com/watch?v=N6FV1WQboD4 | Pendiente | Pendiente | Verificar |

**Implementación:** eliminar parámetros de listas, reproducción automática y posiciones de tiempo para mantener enlaces limpios. Después de identificar cada video, registrar título, fecha, duración, proyecto relacionado, autor o canal, rol exacto de Luisa y permisos de uso de fotogramas. No publicar un canal de YouTube como propio si únicamente se dispone de enlaces a videos.

Para los videos aprobados, puede usarse una miniatura propia con botón de reproducción que cargue un reproductor accesible a petición del visitante. Proporcionar enlace directo alternativo y subtítulos o transcripción cuando estén disponibles.

---

# 15. Inventario de recursos visuales que se deben reunir

Los nombres de archivo son sugerencias técnicas, no archivos ya existentes. Se deben sustituir por imágenes auténticas, revisadas y aprobadas.

| Recurso | Ubicación propuesta | Uso | Prioridad |
|---|---|---|---|
| Retrato profesional | `media/perfil/retrato-luisa.webp` | Inicio, Sobre mí, CV | Alta |
| Imagen principal del documental | `media/audiovisual/nacidos/portada.webp` | Inicio, listado, ficha | Alta |
| Fotogramas y afiche reales | `media/audiovisual/nacidos/` | Galería del documental | Alta |
| Evidencia de reconocimiento | `media/audiovisual/nacidos/reconocimiento.webp` | Reconocimientos, si es autorizada | Alta |
| Sesión Undead Sessions | `media/audiovisual/undead-sessions/` | Ficha y miniatura | Alta |
| Video o fotogramas stop motion | `media/audiovisual/stop-motion/` | Ficha | Media |
| Fotografías Mira al Centro | `media/fotografia/mira-al-centro/` | Colección urbana | Alta |
| Fotografías Carnaval 2012 | `media/fotografia/carnaval-2012/` | Colección cultural | Alta |
| Fotografía de cocos | `media/fotografia/cocos/` | Ficha de objetos y alimentos | Alta |
| Fotografías de productos | `media/fotografia/productos/` | Galería comercial | Media |
| Fotografías de eventos y sesiones | `media/fotografia/eventos/` | Galería, previa autorización | Media |
| Fotografía artística y paisajes | `media/fotografia/artistica/` | Colección | Media |
| Logotipos y aplicaciones | `media/diseno/identidad/` | Identidad visual | Alta |
| Afiches y otras piezas | `media/diseno/promocionales/` | Galería gráfica | Alta |
| Piezas para Under The Legacy | `media/digital/under-the-legacy/` | Ficha | Alta |
| Publicaciones para redes | `media/digital/redes-sociales/` | Colección | Media |
| Hoja de vida pública | `docs/luisa-arroyo-cv.pdf` | Descarga | Alta |

## Digitalización del portafolio físico

1. Seleccionar trabajos por calidad, diversidad y pertinencia para el puesto; comenzar con una colección reducida y sólida.
2. Recuperar originales digitales antes de escanear impresiones. Para material impreso, usar un escaneo de 300 ppp o superior según tamaño y detalle.
3. Conservar el archivo maestro sin pérdida significativa y generar derivados web optimizados. Mantener respaldo de originales.
4. Revisar encuadre, orientación, resolución y color. Evitar retocar imágenes documentales de modo que cambie su significado.
5. Registrar título, contexto, año si se conoce, autoría, rol, créditos y permiso de publicación por recurso.
6. Eliminar metadatos privados innecesarios en copias públicas (por ejemplo, ubicación GPS exacta o datos personales).
7. Preparar texto alternativo basado en lo que realmente se observa en cada imagen, no en suposiciones.
8. Para cada galería, elegir una imagen de portada representativa y evitar repeticiones.

**Selección inicial orientativa:** 3–4 proyectos audiovisuales o musicales con evidencia; 8–15 fotografías repartidas en colecciones; 4–8 piezas de diseño; 3–6 ejemplos de contenidos digitales. Las cantidades son metas curatoriales, no afirmaciones sobre el material disponible.

---

# 16. Dirección visual propuesta

El estilo debe presentar una creadora audiovisual, no una agencia ficticia ni un currículum corporativo lleno de iconos. Se propone un lenguaje editorial contemporáneo, sobrio y cinematográfico, que permita que la fotografía real sea la protagonista.

## Concepto

**Editorial cinematográfico, con sensibilidad documental y cultura urbana.**

- Fondo oscuro neutro en portada y secciones de audiovisual; posibilidad de alternar con fondos claros cálidos para textos largos y CV.
- Tipografía de títulos expresiva pero legible, acompañada por una sans serif funcional para textos, navegación y fichas.
- Uso de márgenes generosos, retícula clara, imágenes grandes y textos concisos.
- Acento cromático discreto; no convertir toda la interfaz en estética de una banda de rock. La identidad debe ser adecuada para contextos culturales y universitarios.
- No incorporar animaciones excesivas, efectos de cursor invasivos, reproducción de audio automática ni carruseles que oculten información.

## Paleta orientativa (no definitiva)

| Token | Color | Uso |
|---|---|---|
| Fondo oscuro | `#121212` | Portada, navegación oscura y audiovisual |
| Superficie oscura | `#1D1D1D` | Tarjetas y fichas |
| Texto claro | `#F5F2ED` | Texto principal sobre oscuro |
| Fondo claro | `#F5F2ED` | Páginas editoriales y CV |
| Texto oscuro | `#202020` | Texto sobre fondos claros |
| Acento | `#C98E65` | Detalles y enlaces sobre oscuro, sujeto a contraste |
| Texto secundario oscuro | `#B7B3AF` | Metadatos sobre oscuro |

El acento no se debe usar para texto pequeño sobre fondo claro sin comprobar contraste. Verificar todos los estados de enlaces, botones, foco y errores.

## Tipografía propuesta

- Titulares: una serif editorial o sans serif de carácter cinematográfico (por ejemplo, Playfair Display o Space Grotesk).
- Texto y navegación: una sans serif legible (por ejemplo, Inter o Manrope).
- Máximo dos familias. Revisar licencias y alojar fuentes localmente cuando sea apropiado.

## Composición por página

| Página | Composición propuesta |
|---|---|
| Inicio | Hero editorial, reconocimiento destacado, cuadrícula de proyectos, disciplinas, capacidades institucionales y cierre. |
| Portafolio | Filtros accesibles, retícula de proyectos, enlaces a categorías. |
| Audiovisual | Portada panorámica, tarjetas amplias, fichas con reproductor y créditos. |
| Fotografía | Galerías de proporciones mixtas, visualización ampliada accesible, pies de foto. |
| Diseño | Retícula ordenada por proyecto con piezas completas, detalles y aplicaciones. |
| Comunicación digital | Tarjetas adaptadas a proporciones de publicaciones reales. |
| Sobre mí | Retrato, biografía editorial, trayectoria, formación, reconocimiento y herramientas. |
| Capacidades | Bloques por disciplina, tabla o tarjetas de aportes institucionales y metodología. |
| Hoja de vida | Diseño sobrio de lectura y vista imprimible. |
| Contacto | Mensaje breve, canales autorizados y formulario funcional opcional. |

---

# 17. Modelo de contenido para implementar el sitio

La navegación y las páginas podrán implementarse en cualquier stack web. Esta especificación no elige un framework ni crea código ejecutable; define el contrato editorial que el desarrollador debe conservar.

## 17.1. Entidad proyecto

```yaml
slug: nacidos-para-resistir
title: Nacidos para resistir
category: audiovisual
type: documental
summary: Una aproximación audiovisual a la escena del rock en Barranquilla.
year: 2026
location: Barranquilla, Colombia
role: Directora y productora audiovisual
responsibilities:
  - Investigación
  - Elaboración de guion
  - Realización de entrevistas
  - Dirección
  - Producción audiovisual
duration: 6 minutos
recognition: Primer lugar, Festivideo EDA 2026
featured: true
status: draft
cover: null
gallery: []
video: null
credits: []
links:
  - label: Sitio web del documental
    url: https://nacido-para-resistir.vercel.app/
  - label: Instagram del proyecto
    url: https://www.instagram.com/nacidospararesistirbaq/
```

El estado `draft` indica que todavía falta material visual y validación de los créditos para publicar una ficha completa; no niega la existencia del proyecto.

## 17.2. Campos de cada recurso de galería

```yaml
id: identificador-unico
src: ruta-al-recurso-real
alt: descripcion-visual-confirmada
caption: pie-de-foto-confirmado
credit: autoria-o-credito-confirmado
year: null
width: null
height: null
permissionStatus: pending
```

No usar `null`, «Pendiente» ni notas internas como contenido público. Omitir campos vacíos. No publicar recursos con permisos pendientes.

## 17.3. Reglas editoriales del gestor de contenido

- Cada proyecto tiene una URL estable, categoría, resumen y al menos una evidencia real aprobada.
- Una ficha puede aparecer en varias categorías por etiquetas, pero conserva una sola URL canónica.
- El índice, las tarjetas destacadas, los proyectos relacionados y las galerías se alimentan del mismo registro de contenido.
- Las fechas son opcionales; el rol de Luisa es obligatorio en proyectos colaborativos.
- Los recursos incrustados deben incluir un destino alternativo.
- Los borradores no aparecen en navegación, buscadores, sitemap ni recomendaciones públicas.

---

# 18. SEO, accesibilidad y calidad de publicación

## SEO

- Usar los títulos y descripciones propuestos en cada página. Para fichas sin metadatos explícitos, utilizar su título y resumen confirmados, no texto genérico.
- Incluir un único H1 visible por página y jerarquía de subtítulos consistente.
- Definir URLs canónicas, sitemap de páginas publicadas y metadatos Open Graph con imágenes reales autorizadas.
- Configurar datos estructurados de persona y obras creativas solo con información verificada, sin afirmar empleadores, clientes, perfiles o títulos no comprobados.
- Definir `lang=es-CO` o `es` para el sitio en español.

## Accesibilidad

- Diseñar tomando WCAG 2.2 AA como objetivo de accesibilidad y verificarlo mediante pruebas, sin afirmar conformidad antes de una evaluación.
- Navegación completa con teclado, foco visible, etiquetas semánticas, contraste suficiente y controles con nombres accesibles.
- Texto alternativo descriptivo de cada obra; alt vacío en elementos puramente decorativos.
- Subtítulos y transcripciones cuando corresponda a los materiales de video.
- Las galerías ampliadas deben permitir cierre con Escape, gestión de foco y navegación accesible.
- Respetar preferencias de movimiento reducido y evitar audio automático.

## Rendimiento y seguridad

- Optimizar fotografías en WebP o AVIF y mantener alternativas cuando sean necesarias.
- Reservar dimensiones de imágenes y utilizar versiones responsivas; cargar de forma diferida recursos fuera de la primera pantalla.
- No cargar varios reproductores de video simultáneamente sin necesidad.
- Usar HTTPS, formularios seguros si existen y evitar exponer secretos, credenciales o datos privados.
- Probar el sitio en teléfonos, tabletas y escritorio, con conexiones móviles y sin depender de que el visitante tenga cuenta en redes sociales.

---

# 19. Plan editorial de publicación

## Primera versión (MVP)

Publicar Inicio, Portafolio, Sobre mí, Capacidades, Hoja de vida y Contacto. Activar las fichas de Nacidos para resistir, Undead Sessions, stop motion y fotografía de cocos, Mira al Centro u otras obras únicamente a medida que se consigan imágenes y evidencias verificadas. Mostrar el resto de capacidades sin enlaces a galerías vacías.

El proyecto reconocido debe tener máxima visibilidad. Incluir el sitio del documental y los perfiles autorizados, así como un mecanismo funcional de contacto.

## Segunda versión

Completar la digitalización de fotografías antiguas, identidad visual, piezas promocionales y contenidos para redes sociales. Revisar y asociar los cinco videos de YouTube, añadir créditos y material de rodaje autorizado. Incorporar la versión pública descargable de la hoja de vida.

## Evolución futura

Agregar nuevas obras y experiencias cuando existan, ampliar estudios de caso con información verificable y mantener actualizada la trayectoria. No incorporar blog, tienda, testimonios, agenda de reservas o página de clientes por defecto: no hay contenido confirmado ni necesidad actual que justifique esas funciones.

---

# 20. Checklist de validación con Luisa antes de publicar

- [ ] Confirmar nombre público y preferencia entre Luisa Arroyo, Luisa María Arroyo Arrieta y la firma artística Louise Álvarez.
- [ ] Confirmar si Lounicorn Films debe aparecer como identidad creativa personal, marca o únicamente como enlace.
- [ ] Confirmar vigencia y autorización de publicación del correo y, si procede, del teléfono.
- [ ] Revisar todos los textos en primera persona para asegurar que reflejan su voz e intención.
- [ ] Confirmar la denominación exacta del título de la EDA con el certificado: Técnico Laboral por Competencias en Asistente en Producción Audiovisual.
- [ ] Revisar la forma de presentar los estudios no culminados en Diseño Gráfico y los datos de formación complementaria.
- [ ] Confirmar fechas de Arquicomercial, Review, trabajo independiente, Under The Legacy y Undead Sessions, si desea incluirlas.
- [ ] Verificar título, año y duración del stop motion.
- [ ] Identificar cada enlace de YouTube, su disponibilidad y los créditos específicos de Luisa.
- [ ] Confirmar los créditos completos de Nacidos para resistir y conservar evidencia del reconocimiento.
- [ ] Digitalizar y seleccionar material fotográfico y gráfico auténtico; confirmar derechos y autorizaciones.
- [ ] Confirmar título y alcance de la fotografía de cocos: obra única o conjunto de fotografías.
- [ ] Confirmar la relación de Luisa con las cuentas de Instagram y la autoría de las piezas que se mostrarán.
- [ ] Revisar que no se atribuyan proyectos colaborativos completos ni experiencia institucional no realizada.
- [ ] Preparar, revisar y adjuntar la versión pública PDF de la hoja de vida.
- [ ] Revisar enlaces, formularios, privacidad, versión móvil, teclado, contraste y textos alternativos.

## Criterio de cierre

El sitio debe permitir que una persona encargada de selección de talento identifique rápidamente quién es Luisa, qué formación posee, cuál fue su aporte en proyectos concretos, qué trabajos puede revisar y cómo contactarla. El resto de la experiencia debe reforzar esa presentación mediante evidencia auténtica, no mediante promesas, adornos o afirmaciones difíciles de comprobar.
