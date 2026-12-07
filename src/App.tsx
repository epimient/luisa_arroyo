import { useState } from 'react'
import { domAnimation, LazyMotion } from 'motion/react'
import Elias from '@/components/ui/elias-author-hero'
import { ScrollProgress } from '@/components/ScrollProgress'
import { RecognitionShowcase } from '@/components/RecognitionShowcase'
import { VideotecaSection } from '@/components/VideotecaSection'
import { WorkingProcessSection } from '@/components/WorkingProcessSection'
import { PhotoGallerySection } from '@/components/PhotoGallerySection'
import { DisciplinesScrolly } from '@/components/DisciplinesScrolly'
import { TimelineCVSection } from '@/components/TimelineCVSection'
import { ContactFooter } from '@/components/ContactFooter'
import {
  HERO_LETTER,
  HERO_NAV_LINKS,
  HERO_SOCIAL_LINKS,
} from '@/data/portfolio'
import type { PhotoItem } from '@/data/portfolio'

export function App() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null)

  return (
    <LazyMotion features={domAnimation}>
      <a
        href='#contenido-principal'
        className='sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-[#a34c66] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#f6f4f0]'
      >
        Saltar al contenido principal
      </a>

      <ScrollProgress />

      <main id='contenido-principal'>
        <Elias
          brand={{ name: 'L. Arroyo', href: '#top' }}
          navLinks={HERO_NAV_LINKS}
          navCta={{ label: 'Contacto', href: '#contacto' }}
          navStatus={{ label: 'BARRANQUILLA', detail: 'AUDIOVISUAL' }}
          name={{ first: 'Luisa', last: 'Arroyo' }}
          intro={{
            roles: ['Fotografía', 'Audiovisual', 'Diseño'],
            headline: ['Historias que toman', 'forma a través de', 'la imagen.'],
            description:
              'Creadora audiovisual y visual de Barranquilla. Fotografía documental, retrato editorial, diseño gráfico y relatos con intención.',
          }}
          portrait={{
            src: '/images/foto_hero.png',
            alt: 'Retrato editorial de Luisa María Arroyo Arrieta',
            width: 1072,
            height: 1219,
          }}
          featuredTeaser={{
            youtubeId: 'gITVbLHIJBY',
            title: 'Nacidos para resistir — teaser',
          }}
          letter={HERO_LETTER}
          socialLinks={HERO_SOCIAL_LINKS}
          motion={{
            cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Abrir' },
          }}
        />

        <RecognitionShowcase />

        <VideotecaSection />

        <WorkingProcessSection onSelectPhoto={setSelectedPhoto} />

        <PhotoGallerySection selectedPhoto={selectedPhoto} onSelectPhoto={setSelectedPhoto} />

        <DisciplinesScrolly />

        <TimelineCVSection />
      </main>

      <ContactFooter />
    </LazyMotion>
  )
}

export default App
