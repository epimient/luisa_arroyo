import { useEffect, useRef } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react'
import { PHOTOS, WORK_PHOTOS } from '@/data/portfolio'
import type { PhotoItem } from '@/data/portfolio'
import { MorphGallery } from './ui/MorphGallery'

const galleryItems = PHOTOS.map(photo => ({
  src: photo.src,
  alt: photo.alt,
  title: photo.title,
  caption: photo.seriesLabel,
}))

interface PhotoGallerySectionProps {
  selectedPhoto: PhotoItem | null
  onSelectPhoto: (photo: PhotoItem | null) => void
}

export function PhotoGallerySection({ selectedPhoto, onSelectPhoto }: PhotoGallerySectionProps) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const pool = WORK_PHOTOS
  const selectedIndex = selectedPhoto ? pool.findIndex(photo => photo.id === selectedPhoto.id) : -1

  const stepLightbox = (direction: 1 | -1) => {
    if (selectedIndex < 0) return
    onSelectPhoto(pool[(selectedIndex + direction + pool.length) % pool.length])
  }

  useEffect(() => {
    if (!selectedPhoto) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus())
    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
    // Focus and scroll lock persist while the selected photo changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(selectedPhoto)])

  useEffect(() => {
    if (!selectedPhoto) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelectPhoto(null)
      else if (event.key === 'ArrowRight') stepLightbox(1)
      else if (event.key === 'ArrowLeft') stepLightbox(-1)
      else if (event.key === 'Tab') {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button')
        if (!buttons?.length) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPhoto, selectedIndex, pool, onSelectPhoto])

  return (
    <section id='portafolio' aria-labelledby='heading-portafolio' className='bg-[#f6f4f0] px-4 pt-16 pb-20 text-[#171412] sm:px-6 lg:px-10 lg:pt-24 lg:pb-28'>
      <div className='mb-10 flex flex-col gap-5 border-b border-[#171412]/15 pb-8 md:mb-12 md:flex-row md:items-end md:justify-between'>
        <h2 id='heading-portafolio' className='max-w-[12ch] font-[var(--font-display)] text-[clamp(3rem,7vw,7rem)] leading-[0.9] font-black tracking-[-0.055em] uppercase'>Archivo fotográfico</h2>
        <p className='max-w-[28rem] text-base leading-relaxed text-[#47413d] md:text-right'>La fotografía es una forma de prestar atención a los espacios, los objetos y las expresiones de la vida cotidiana.</p>
      </div>
      <MorphGallery items={galleryItems} />

      <AnimatePresence>
        {selectedPhoto && (
          <m.div
            role='dialog'
            aria-modal='true'
            aria-label={`Imagen ampliada: ${selectedPhoto.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
            className='no-print fixed inset-0 z-[70] bg-[#0e0c0b] text-[#f6f4f0]'
          >
            <div ref={dialogRef} className='relative h-full w-full' onClick={() => onSelectPhoto(null)}>
              <m.img
                key={selectedPhoto.id}
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                className='h-full w-full object-contain p-4 sm:p-8 lg:p-12'
              />

              <button
                ref={closeButtonRef}
                type='button'
                aria-label='Cerrar imagen ampliada'
                onClick={event => { event.stopPropagation(); onSelectPhoto(null) }}
                className='absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-[#171412]/85 text-[#f6f4f0] hover:bg-[#a34c66] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#d98da1] sm:top-6 sm:right-6'
              >
                <XIcon className='h-5 w-5' />
              </button>
              <button
                type='button'
                aria-label='Imagen anterior'
                onClick={event => { event.stopPropagation(); stepLightbox(-1) }}
                className='absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#171412]/85 text-[#f6f4f0] hover:bg-[#a34c66] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#d98da1] sm:left-6'
              >
                <ChevronLeftIcon className='h-5 w-5' />
              </button>
              <button
                type='button'
                aria-label='Imagen siguiente'
                onClick={event => { event.stopPropagation(); stepLightbox(1) }}
                className='absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#171412]/85 text-[#f6f4f0] hover:bg-[#a34c66] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#d98da1] sm:right-6'
              >
                <ChevronRightIcon className='h-5 w-5' />
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
