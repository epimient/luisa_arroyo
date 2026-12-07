import type { EliasLetter, EliasNavItem, EliasSocialLink } from '@/components/ui/elias-author-hero'

export type PhotoSeriesId = 'retrato' | 'barranquilla' | 'arquitectura' | 'urbano' | 'producto' | 'trabajo'

export interface PhotoItem {
  id: string
  src: string
  alt: string
  title: string
  series: PhotoSeriesId
  seriesLabel: string
  width: number
  height: number
  isPortraitSubject?: boolean
  note?: string
}

export interface VideoItem {
  id: string
  youtubeId: string
  title: string
  displayTitle: string
  channel: string
  kind: string
  year: string
  description: string
  thumbnailUrl: string
  youtubeUrl: string
}

export const HERO_NAV_LINKS: { left: EliasNavItem[]; right: EliasNavItem[] } = {
  left: [
    { label: 'Inicio', href: '#top', active: true },
    { label: 'Videoteca', href: '#videoteca' },
  ],
  right: [
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Trayectoria', href: '#trayectoria' },
  ],
}

export const HERO_SOCIAL_LINKS: EliasSocialLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/louisealvarezc/' },
  { label: 'Lounicorn Films', href: 'https://www.instagram.com/lounicornfilms/' },
  { label: 'Web Documental', href: 'https://nacido-para-resistir.vercel.app/' },
]

export const HERO_LETTER: EliasLetter = {
  eyebrow: 'Nota de autora',
  greeting: 'Para cada historia,',
  stamp: 'EDA 2026',
  postmark: 'BAQ',
  seal: 'LA',
  sealing: 'Archivo creativo',
  counter: 'Nota',
  messages: [
    'Trabajo con la fotografía, el video y el diseño para desarrollar contenidos que comuniquen ideas y conecten con las personas.',
    'Me interesa contar historias desde la observación, la investigación y la construcción honesta de cada imagen.',
    'Desde el guion de un documental hasta el encuadre de un retrato o una pieza gráfica, busco que cada imagen tenga un propósito.',
  ],
}

export const VIDEOTECA_ITEMS: VideoItem[] = [
  {
    id: 'yt-01',
    youtubeId: '_AXstjrH8jg',
    title: 'DOCUMENTAL NACIDOS versión AUDIO LIMPIO',
    displayTitle: 'Nacidos para Resistir — Documental completo',
    channel: 'Lounicorn Films',
    kind: 'Documental principal · 6 min',
    year: '2026',
    description:
      'Versión principal del documental dirigido y producido por Luisa Arroyo para la Escuela Distrital de Arte (EDA), ganador del primer lugar en Festivideo EDA 2026.',
    thumbnailUrl: 'https://i.ytimg.com/vi/_AXstjrH8jg/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=_AXstjrH8jg',
  },
  {
    id: 'yt-02',
    youtubeId: 'b-mgch1ft9E',
    title: 'Under The Legacy - Nacidos Para Resistir - 2026',
    displayTitle: 'Under The Legacy — Cápsula Nacidos para Resistir',
    channel: 'Lounicorn Films',
    kind: 'Registro de banda · 2026',
    year: '2026',
    description:
      'Pieza audiovisual dedicada a la agrupación barranquillera Under The Legacy dentro del universo documental de Nacidos para Resistir.',
    thumbnailUrl: 'https://i.ytimg.com/vi/b-mgch1ft9E/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=b-mgch1ft9E',
  },
  {
    id: 'yt-03',
    youtubeId: 'ek4nirLcAb0',
    title: 'Ultima Batalla - Nacidos Para Resistir - 2026',
    displayTitle: 'Última Batalla — Cápsula Nacidos para Resistir',
    channel: 'Lounicorn Films',
    kind: 'Registro de banda · 2026',
    year: '2026',
    description:
      'Testimonio y registro audiovisual de Última Batalla como parte de la memoria visual de la escena rockera en Barranquilla.',
    thumbnailUrl: 'https://i.ytimg.com/vi/ek4nirLcAb0/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=ek4nirLcAb0',
  },
  {
    id: 'yt-04',
    youtubeId: 'D5u4uaBoCOo',
    title: 'Soldhier - Nacidos Para Resisitir - 2026',
    displayTitle: 'Soldhier — Cápsula Nacidos para Resistir',
    channel: 'Lounicorn Films',
    kind: 'Registro de banda · 2026',
    year: '2026',
    description:
      'Participación audiovisual de la banda Soldhier dentro de la serie de entrevistas y registros musicales del proyecto.',
    thumbnailUrl: 'https://i.ytimg.com/vi/D5u4uaBoCOo/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=D5u4uaBoCOo',
  },
  {
    id: 'yt-05',
    youtubeId: 'N6FV1WQboD4',
    title: 'Freewill - Nacidos Para resisitir . 2026',
    displayTitle: 'Freewill — Cápsula Nacidos para Resistir',
    channel: 'Lounicorn Films',
    kind: 'Registro de banda · 2026',
    year: '2026',
    description:
      'Cápsula audiovisual con la agrupación Freewill publicada en el canal Lounicorn Films como parte del archivo Nacidos para Resistir.',
    thumbnailUrl: 'https://i.ytimg.com/vi/N6FV1WQboD4/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=N6FV1WQboD4',
  },
  {
    id: 'yt-06',
    youtubeId: 'XXTSqqFe1mc',
    title: 'Video compartido por Luisa · 01',
    displayTitle: 'Video compartido por Luisa · 01',
    channel: 'YouTube',
    kind: 'Video',
    year: '',
    description: 'Primera pieza audiovisual añadida a la videoteca por Luisa.',
    thumbnailUrl: 'https://i.ytimg.com/vi/XXTSqqFe1mc/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=XXTSqqFe1mc',
  },
  {
    id: 'yt-07',
    youtubeId: '6d9WOoDL_LU',
    title: 'Video compartido por Luisa · 02',
    displayTitle: 'Video compartido por Luisa · 02',
    channel: 'YouTube',
    kind: 'Video',
    year: '',
    description: 'Segunda pieza audiovisual añadida a la videoteca por Luisa.',
    thumbnailUrl: 'https://i.ytimg.com/vi/6d9WOoDL_LU/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=6d9WOoDL_LU',
  },
  {
    id: 'yt-08',
    youtubeId: 'pkk3g6DvUs4',
    title: 'Under The Legacy — Undead Sessions',
    displayTitle: 'Under The Legacy — Undead Sessions',
    channel: 'YouTube',
    kind: 'Sesión en vivo',
    year: '',
    description: 'Registro audiovisual de Under The Legacy en Undead Sessions.',
    thumbnailUrl: 'https://i.ytimg.com/vi/pkk3g6DvUs4/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=pkk3g6DvUs4',
  },
]

export const PHOTOS: PhotoItem[] = [
  // Retrato & Editorial
  {
    id: 'bailarina-01',
    src: '/images/portafolio/bailarina/danc01.webp',
    alt: 'Retrato de estudio de bailarina con vestido confeccionado en papel periódico y cintas negras en pose clásica',
    title: 'Bailarina de papel I',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 848,
    height: 1264,
    isPortraitSubject: true,
    note: 'Iluminación direccional sobre fondo oscuro de estudio.',
  },
  {
    id: 'chaplin-01',
    src: '/images/portafolio/chaplin/chap01.webp',
    alt: 'Retrato en blanco y negro de joven caracterizado como Chaplin junto a un televisor antiguo y botas gastadas',
    title: 'Homenaje Chaplin I',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 1073,
    height: 1600,
    isPortraitSubject: true,
    note: 'Composición narrativa en monocromo con utilería de época.',
  },
  {
    id: 'guitarrista',
    src: '/images/portafolio/guitarrista.webp',
    alt: 'Retrato editorial en estudio de músico con rastas, gafas de marco translúcido y guitarra eléctrica',
    title: 'Acorde en estudio',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 848,
    height: 1264,
    isPortraitSubject: true,
    note: 'Retrato musical de estudio.',
  },
  {
    id: 'mujer-bn',
    src: '/images/portafolio/mujer_blanco_negro.webp',
    alt: 'Retrato en blanco y negro de alto contraste con halos circulares de luz sobre los hombros',
    title: 'Luz circular en monocromo',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 1600,
    height: 1195,
    isPortraitSubject: true,
    note: 'Experimentación de iluminación puntual en blanco y negro.',
  },
  {
    id: 'bailarina-02',
    src: '/images/portafolio/bailarina/danc02.webp',
    alt: 'Bailarina sentada rodeada de hojas de periódico con cintas cruzadas en sus piernas bajo luz dramática',
    title: 'Bailarina de papel II',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 896,
    height: 1200,
    isPortraitSubject: true,
  },
  {
    id: 'chaplin-02',
    src: '/images/portafolio/chaplin/chap02.webp',
    alt: 'Retrato a color cálido de personaje estilo Chaplin apoyado en taburete de madera con botas arriba',
    title: 'Homenaje Chaplin II',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 1311,
    height: 816,
    isPortraitSubject: true,
  },
  {
    id: 'bailarina-03',
    src: '/images/portafolio/bailarina/danc03.webp',
    alt: 'Plano medio de bailarina atando la cinta negra mientras viste corsé y falda de papel impreso',
    title: 'Bailarina de papel III',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 848,
    height: 1264,
    isPortraitSubject: true,
  },
  {
    id: 'chaplin-03',
    src: '/images/portafolio/chaplin/chap03.webp',
    alt: 'Retrato en blanco y negro de personaje teatral sosteniendo abrigo sobre el hombro',
    title: 'Homenaje Chaplin III',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 1263,
    height: 848,
    isPortraitSubject: true,
  },
  {
    id: 'bailarina-04',
    src: '/images/portafolio/bailarina/danc04.webp',
    alt: 'Retrato lateral de bailarina en pose introspectiva con vestuario plegado de papel',
    title: 'Bailarina de papel IV',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 848,
    height: 1264,
    isPortraitSubject: true,
  },
  {
    id: 'retrato-muro-piedra',
    src: '/images/portafolio/retrato-en-muro-de-piedra.webp',
    alt: 'Hombre sentado sobre un muro de piedra en un retrato editorial al aire libre',
    title: 'Retrato sobre piedra',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 1066,
    height: 1600,
    isPortraitSubject: true,
  },
  {
    id: 'duo-tonos-pop',
    src: '/images/portafolio/duo-editorial-en-tonos-pop.webp',
    alt: 'Retrato de dos mujeres con tratamiento de color magenta y amarillo',
    title: 'Dúo en colores pop',
    series: 'retrato',
    seriesLabel: 'Retrato & Editorial',
    width: 1600,
    height: 1153,
    isPortraitSubject: true,
  },

  // Barranquilla & Crónica
  {
    id: 'barr-02',
    src: '/images/portafolio/barranquilla/barr02.webp',
    alt: 'Cocos frescos y letrero pintado a mano con el precio 2500 en un puesto popular del centro de Barranquilla',
    title: 'Cocos en el centro de Barranquilla',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1261,
    height: 832,
    note: 'Fotografía de objetos y alimentos en contexto cotidiano.',
  },
  {
    id: 'barr-03',
    src: '/images/portafolio/barranquilla/barr03.webp',
    alt: 'Popa simétrica de buque carguero UBC Toronto reflejada sobre las aguas cálidas del río',
    title: 'Tránsito fluvial — UBC Toronto',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 896,
    height: 1200,
    note: 'Simetría y color sobre el caudal del río.',
  },
  {
    id: 'barr-01',
    src: '/images/portafolio/barranquilla/barr01.webp',
    alt: 'Proa de canoa de madera con cuerda enrollada navegando por un caño rodeado de manglares verdes',
    title: 'Rumbo al manglar',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 896,
    height: 1200,
    note: 'Perspectiva en primera persona desde embarcación tradicional.',
  },
  {
    id: 'barr-04',
    src: '/images/portafolio/barranquilla/barr04.webp',
    alt: 'Árbol inclinado iluminado por el sol entre la penumbra de un túnel natural sobre el agua',
    title: 'Claro en el caño',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1200,
    height: 896,
  },
  {
    id: 'barr-05',
    src: '/images/portafolio/barranquilla/barr05.webp',
    alt: 'Reflejos dorados de luz solar filtrándose sobre agua serena y orillas cubiertas de musgo',
    title: 'Luz filtrada sobre la corriente',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 896,
    height: 1200,
  },
  {
    id: 'barr-flor-ramas',
    src: '/images/portafolio/barranquilla/flor-rosa-entre-ramas.webp',
    alt: 'Flor rosa entre ramas y hojas con luces desenfocadas al fondo',
    title: 'Flor entre ramas',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1600,
    height: 1066,
  },
  {
    id: 'barr-flores-contraluz',
    src: '/images/portafolio/barranquilla/flores-rosas-a-contraluz.webp',
    alt: 'Pequeñas flores rosadas iluminadas a contraluz entre tallos',
    title: 'Flores a contraluz',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1066,
    height: 1600,
  },
  {
    id: 'barr-cangrejo-arena',
    src: '/images/portafolio/barranquilla/cangrejo-sobre-arena.webp',
    alt: 'Cangrejo de pinzas claras sobre la arena visto desde arriba',
    title: 'Cangrejo en la arena',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1600,
    height: 1066,
  },
  {
    id: 'barr-canoas-arriba',
    src: '/images/portafolio/barranquilla/canoas-vistas-desde-arriba.webp',
    alt: 'Canoas de colores vistas desde arriba junto a un sendero',
    title: 'Canoas desde arriba',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1066,
    height: 1600,
  },
  {
    id: 'barr-canoas-agua',
    src: '/images/portafolio/barranquilla/canoas-de-madera-en-el-agua.webp',
    alt: 'Detalle de dos canoas de madera de colores sobre agua verde',
    title: 'Canoas y reflejos',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1600,
    height: 1066,
  },
  {
    id: 'barr-flor-sombra',
    src: '/images/portafolio/barranquilla/flor-rosa-sobre-fondo-oscuro.webp',
    alt: 'Flor rosa y amarilla aislada sobre un fondo oscuro',
    title: 'Flor en sombra',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1600,
    height: 1066,
  },
  {
    id: 'barr-flores-jardin',
    src: '/images/portafolio/barranquilla/flores-rosas-en-jardin.webp',
    alt: 'Flores rosadas en primer plano con un jardín desenfocado al fondo',
    title: 'Flores del jardín',
    series: 'barranquilla',
    seriesLabel: 'Barranquilla & Crónica',
    width: 1600,
    height: 1066,
  },

  // Arquitectura
  {
    id: 'arqu-01',
    src: '/images/portafolio/arquitectura/arqu01.webp',
    alt: 'Fachada geométrica frontal bajo nubes de atardecer reflejada en el suelo mojado de la plaza',
    title: 'Geometría en la plaza al atardecer',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 1200,
    height: 896,
    note: 'Simetría arquitectónica y reflejos tras la lluvia.',
  },
  {
    id: 'arqu-03',
    src: '/images/portafolio/arquitectura/arqu03.webp',
    alt: 'Torre moderna de líneas verticales repetidas en el centro comercial y financiero',
    title: 'Ritmo vertical en el centro',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-06',
    src: '/images/portafolio/arquitectura/arqu06.webp',
    alt: 'Antiguo ventanal en arco con madera desgastada y muro descascarado',
    title: 'Memoria en arco y madera',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-07',
    src: '/images/portafolio/arquitectura/arqu07.webp',
    alt: 'Pérgola metálica rodeada de árboles reflejada en adoquines húmedos',
    title: 'Reflejos tras la lluvia',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-02',
    src: '/images/portafolio/arquitectura/arqu02.webp',
    alt: 'Fachada curva del edificio Los Robles enmarcada por palmeras en toma contrapicada',
    title: 'Curva residencial — Los Robles',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-04',
    src: '/images/portafolio/arquitectura/arqu04.webp',
    alt: 'Esquina arquitectónica en tonos crema y ocre recortada contra cielo azul intenso',
    title: 'Arista ocre y azul',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-05',
    src: '/images/portafolio/arquitectura/arqu05.webp',
    alt: 'Volúmenes de concreto texturizado formando un cañón curvo hacia el cielo',
    title: 'Relieve modular en concreto',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-08',
    src: '/images/portafolio/arquitectura/arqu08.webp',
    alt: 'Muro cortina de vidrio reflejando la estructura vecina en perspectiva diagonal',
    title: 'Retícula de vidrio',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 896,
    height: 1200,
  },
  {
    id: 'arqu-boveda-iglesia',
    src: '/images/portafolio/arquitectura/boveda-de-iglesia.webp',
    alt: 'Interior de iglesia con arcos y bóveda iluminados en tonos cálidos',
    title: 'Bóveda en luz cálida',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 1600,
    height: 1066,
  },
  {
    id: 'arqu-fachada-amarilla',
    src: '/images/portafolio/arquitectura/fachada-amarilla-con-rejas.webp',
    alt: 'Fachada amarilla con dos ventanas de rejas oscuras bajo ramas de árbol',
    title: 'Ventanas sobre amarillo',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 1600,
    height: 1066,
  },
  {
    id: 'arqu-catedral-monocromo',
    src: '/images/portafolio/arquitectura/catedral-en-blanco-y-negro.webp',
    alt: 'Fachada de catedral de dos torres fotografiada en blanco y negro',
    title: 'Catedral en monocromo',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 1066,
    height: 1600,
  },
  {
    id: 'arqu-fachada-reloj',
    src: '/images/portafolio/arquitectura/fachada-historica-con-reloj.webp',
    alt: 'Fachada histórica con dos torres y un reloj central bajo cielo azul',
    title: 'Reloj entre torres',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 1600,
    height: 1062,
  },
  {
    id: 'arqu-campanario-amarillo',
    src: '/images/portafolio/arquitectura/campanario-amarillo.webp',
    alt: 'Campanario amarillo con cruz recortado contra un cielo claro',
    title: 'Campanario amarillo',
    series: 'arquitectura',
    seriesLabel: 'Arquitectura',
    width: 1066,
    height: 1600,
  },

  // Retro & Urbano
  {
    id: 'retro-03',
    src: '/images/portafolio/mujer_retro/reto03.webp',
    alt: 'Modelo con pañoleta roja y vestido de lunares sentada sobre vehículo rojo clásico fotografiando con cámara compacta',
    title: 'Cámara y capota roja',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 1261,
    height: 848,
    isPortraitSubject: true,
    note: 'Sesión editorial retro en exteriores.',
  },
  {
    id: 'punk-01',
    src: '/images/portafolio/urban_punk/punk01.webp',
    alt: 'Dos modelos con estética punk urbana posando frente a muro con grafitis',
    title: 'Muro y actitud I',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 896,
    height: 1200,
    isPortraitSubject: true,
  },
  {
    id: 'retro-02',
    src: '/images/portafolio/mujer_retro/reto02.webp',
    alt: 'Modelo con cárdigan celeste, falda de lunares y tacones rojos sentada junto a fuente de mosaicos',
    title: 'Fuente de mosaicos',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 848,
    height: 1264,
    isPortraitSubject: true,
  },
  {
    id: 'retro-05',
    src: '/images/portafolio/mujer_retro/reto05.webp',
    alt: 'Retrato de estudio con estética años cincuenta, pañoleta roja de lunares y beso al aire',
    title: 'Estudio retro en azul',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 1267,
    height: 832,
    isPortraitSubject: true,
  },
  {
    id: 'punk-02',
    src: '/images/portafolio/urban_punk/punk02.webp',
    alt: 'Retrato editorial de estudio con dos modelos frente a telón texturizado en tonos terracota',
    title: 'Dúo sobre telón cálido',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 848,
    height: 1264,
    isPortraitSubject: true,
  },
  {
    id: 'retro-04',
    src: '/images/portafolio/mujer_retro/reto04.webp',
    alt: 'Primer plano de modelo bajando gafas oscuras con labial vino y uñas rojas',
    title: 'Mirada sobre el marco',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 1260,
    height: 832,
    isPortraitSubject: true,
  },
  {
    id: 'retro-01',
    src: '/images/portafolio/mujer_retro/reto01.webp',
    alt: 'Modelo con atuendo retro abrazada a farol de jardín tropical',
    title: 'Farol en el jardín',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 1376,
    height: 768,
    isPortraitSubject: true,
  },
  {
    id: 'punk-03',
    src: '/images/portafolio/urban_punk/punk03.webp',
    alt: 'Retrato callejero frente a puerta de madera desgastada y pared grafiteada',
    title: 'Muro y actitud II',
    series: 'urbano',
    seriesLabel: 'Retro & Urbano',
    width: 1258,
    height: 832,
    isPortraitSubject: true,
  },

  // Producto & Bodegón
  {
    id: 'producto-frutas-ocre',
    src: '/images/portafolio/productos/bodegon-de-frutas-sobre-fondo-ocre.webp',
    alt: 'Bodegón de sandía, piña y otras frutas en un recipiente metálico sobre fondo ocre',
    title: 'Bodegón tropical',
    series: 'producto',
    seriesLabel: 'Producto & Bodegón',
    width: 1600,
    height: 1066,
  },
  {
    id: 'producto-golosinas-vidrio',
    src: '/images/portafolio/productos/frascos-de-golosinas-con-reflejo.webp',
    alt: 'Frascos de vidrio con golosinas multicolores reflejados sobre una superficie blanca',
    title: 'Color en vidrio',
    series: 'producto',
    seriesLabel: 'Producto & Bodegón',
    width: 1044,
    height: 1600,
  },
]

export const WORK_PHOTOS: PhotoItem[] = [
  {
    id: 'work-studio-portrait',
    src: '/images/trabajo/retrato-creativo-en-estudio.webp',
    alt: 'Retrato creativo de una mujer entre cámaras y luces sobre un fondo verde',
    title: 'Retrato creativo en estudio',
    series: 'trabajo',
    seriesLabel: 'En el trabajo',
    width: 896,
    height: 1195,
  },
  {
    id: 'work-light',
    src: '/images/trabajo/montaje-iluminacion.webp',
    alt: 'Una persona ajusta la iluminación frente a otra durante una grabación en interior',
    title: 'Montaje de iluminación',
    series: 'trabajo',
    seriesLabel: 'En el trabajo',
    width: 1239,
    height: 929,
  },
  {
    id: 'work-exterior',
    src: '/images/trabajo/equipo-en-exteriores.webp',
    alt: 'Un equipo fotografía en la calle frente a la entrada de un edificio',
    title: 'Equipo en exteriores',
    series: 'trabajo',
    seriesLabel: 'En el trabajo',
    width: 960,
    height: 640,
  },
  {
    id: 'work-set',
    src: '/images/trabajo/rodaje-en-estudio.webp',
    alt: 'Equipo de trabajo reunido junto a cámaras y luces en un set',
    title: 'Rodaje en estudio',
    series: 'trabajo',
    seriesLabel: 'En el trabajo',
    width: 697,
    height: 929,
  },
  {
    id: 'work-portrait',
    src: '/images/trabajo/retrato-con-camara.webp',
    alt: 'Persona con una cámara al cuello junto a una pared roja',
    title: 'Retrato con cámara',
    series: 'trabajo',
    seriesLabel: 'En el trabajo',
    width: 576,
    height: 720,
  },
  {
    id: 'work-camera',
    src: '/images/trabajo/preparacion-de-camara.webp',
    alt: 'Personas junto a una cámara montada en trípode durante una jornada en interior',
    title: 'Preparación de cámara',
    series: 'trabajo',
    seriesLabel: 'En el trabajo',
    width: 1600,
    height: 900,
  },
]

export const AUDIOVISUAL_PROJECTS = [
  {
    id: 'nacidos-para-resistir',
    badge: 'Primer lugar · Festivideo EDA 2026',
    title: 'Nacidos para resistir',
    role: 'Directora y productora audiovisual',
    meta: 'Documental · 6 minutos · Barranquilla, 2026',
    summary:
      'Documental sobre la escena del rock en Barranquilla y su expresión cultural. Participación integral en investigación, elaboración de guion, realización de entrevistas, dirección y producción audiovisual en la Escuela Distrital de Arte (EDA).',
    links: [
      { label: 'Sitio web del documental', href: 'https://nacido-para-resistir.vercel.app/' },
      { label: 'Instagram del proyecto', href: 'https://www.instagram.com/nacidospararesistirbaq/' },
    ],
  },
]

export interface DisciplineItem {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  capabilities: string[]
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'audiovisual',
    index: '01',
    title: 'Producción audiovisual',
    subtitle: 'Guion, dirección, entrevistas y cámara',
    description:
      'Desarrollo proyectos desde la investigación y el storyboard hasta el rodaje y la coordinación de producción, con conocimientos complementarios de edición y montaje en DaVinci Resolve y CapCut.',
    capabilities: [
      'Investigación y conceptualización documental',
      'Guiones, storyboards y entrevistas',
      'Dirección creativa, manejo de cámaras e iluminación',
      'Edición y montaje audiovisual complementario',
    ],
  },
  {
    id: 'fotografia',
    index: '02',
    title: 'Fotografía',
    subtitle: 'Artística, urbana, cultural y comercial',
    description:
      'Construcción de imágenes mediante composición, control de iluminación y retoque digital para retratos, arquitectura, productos, eventos sociales y crónica urbana.',
    capabilities: [
      'Retrato editorial de estudio y exteriores',
      'Fotografía urbana, cultural y de paisajes',
      'Fotografía de productos y objetos cotidianos',
      'Cobertura de eventos y retoque en Photoshop',
    ],
  },
  {
    id: 'diseno',
    index: '03',
    title: 'Diseño gráfico',
    subtitle: 'Identidad visual y piezas promocionales',
    description:
      'Creación de logotipos, afiches, pendones, tarjetas, invitaciones, papelería creativa y piezas para sublimación adaptadas a medios impresos y digitales.',
    capabilities: [
      'Logotipos e identidad visual de marcas',
      'Afiches, pendones e invitaciones',
      'Material gráfico impreso y digital',
      'Diseño para sublimación y papelería creativa',
    ],
  },
  {
    id: 'digital',
    index: '04',
    title: 'Comunicación digital',
    subtitle: 'Contenidos para redes e IA creativa',
    description:
      'Diseño de publicaciones y gestión de contenidos para Instagram y Facebook, integrando fotografía, video e inteligencia artificial generativa como apoyo a procesos creativos.',
    capabilities: [
      'Contenidos visuales para Instagram y Facebook',
      'Administración de redes sociales',
      'Difusión de proyectos culturales y musicales',
      'IA generativa aplicada a conceptualización visual',
    ],
  },
]

export const WORKFLOW_STEPS = [
  { step: '01', name: 'Comprender', detail: 'Identificar el mensaje, contexto, público y propósito comunicativo.' },
  { step: '02', name: 'Planificar', detail: 'Definir propuesta visual, referencias, guion o storyboard y recursos.' },
  { step: '03', name: 'Crear', detail: 'Ejecutar el rodaje, sesión fotográfica o elaboración de piezas gráficas.' },
  { step: '04', name: 'Revisar', detail: 'Organizar el material, ajustar detalles y afinar los contenidos con el equipo.' },
  { step: '05', name: 'Entregar', detail: 'Preparar los archivos finales adaptados al canal de difusión.' },
]

export const TOOLS_GROUPS = [
  { category: 'Diseño y retoque', items: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'] },
  { category: 'Edición audiovisual', items: ['DaVinci Resolve', 'CapCut'] },
  { category: 'Productividad', items: ['Word', 'Excel', 'PowerPoint', 'Google Workspace'] },
  { category: 'Apoyo creativo con IA', items: ['ChatGPT', 'Generación de imágenes con IA'] },
]

export const TIMELINE_MILESTONES = [
  {
    year: '2026',
    title: 'Primer lugar — Festivideo EDA 2026',
    place: 'Escuela Distrital de Arte (EDA), Barranquilla',
    detail: 'Directora y productora de «Nacidos para resistir», documental de seis minutos sobre el rock en Barranquilla.',
    highlight: true,
  },
  {
    year: '2026',
    title: 'Técnico Laboral por Competencias en Asistente en Producción Audiovisual',
    place: 'Escuela Distrital de Arte (EDA), Barranquilla',
    detail: 'Formación integral en guion, storyboard, dirección, manejo de cámaras, iluminación, entrevistas y producción.',
    highlight: false,
  },
  {
    year: '2013',
    title: 'Formación en Fotografía (144 horas)',
    place: 'Universidad del Atlántico',
    detail: 'Profundización técnica en manejo de cámara, composición e iluminación fotográfica.',
    highlight: false,
  },
  {
    year: '2012',
    title: 'Fotomaratón Mira al Centro & Carnaval de Barranquilla',
    place: 'Barranquilla, Atlántico',
    detail: 'Registro documental y fotográfico del entorno urbano del centro histórico y expresiones festivas de la ciudad.',
    highlight: false,
  },
  {
    year: '2011',
    title: 'Técnica en Maquillaje',
    place: 'Academia Sandra',
    detail: 'Base estética en caracterización y preparación visual para retrato y producción escénica.',
    highlight: false,
  },
  {
    year: '2010',
    title: 'Herramientas de internet y correo electrónico',
    place: 'Servicio Nacional de Aprendizaje (SENA)',
    detail: 'Competencias digitales fundacionales para gestión y comunicación en entornos web.',
    highlight: false,
  },
]

export const EXPERIENCE_ITEMS = [
  {
    role: 'Producción audiovisual, fotografía y diseño gráfico independiente',
    mode: 'Freelance · Barranquilla',
    points: [
      'Sesiones fotográficas artísticas, urbanas, culturales, de productos, cumpleaños y quinceañeros.',
      'Diseño de logotipos, identidad visual, afiches, pendones, tarjetas, invitaciones y sublimación.',
      'Creación de contenidos para Instagram y Facebook y administración de redes sociales.',
    ],
  },
  {
    role: 'Diseñadora y secretaria',
    mode: 'Arquicomercial',
    points: [
      'Desarrollo de piezas de diseño gráfico y comunicación visual.',
      'Atención y relacionamiento con clientes y apoyo administrativo.',
    ],
  },
  {
    role: 'Impulsadora de ventas y vendedora',
    mode: 'Review',
    points: [
      'Promoción de productos, atención al público y comunicación interpersonal.',
    ],
  },
]

export const CONTACT_INFO = {
  email: 'lu_alvarezc@hotmail.com',
  phone: '+57 301 685 5120',
  location: 'Barranquilla, Atlántico, Colombia',
  spaces: [
    { label: 'Lounicorn Films', handle: '@lounicornfilms', href: 'https://www.instagram.com/lounicornfilms/' },
    { label: 'Louise Álvarez', handle: '@louisealvarezc', href: 'https://www.instagram.com/louisealvarezc/' },
    { label: 'Nacidos para resistir (IG)', handle: '@nacidospararesistirbaq', href: 'https://www.instagram.com/nacidospararesistirbaq/' },
    { label: 'Sitio del documental', handle: 'nacido-para-resistir.vercel.app', href: 'https://nacido-para-resistir.vercel.app/' },
  ],
}
