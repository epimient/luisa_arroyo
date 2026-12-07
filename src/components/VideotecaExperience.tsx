import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, PlayIcon, XIcon } from 'lucide-react'
import { VIDEOTECA_ITEMS } from '@/data/portfolio'
import { ArcVideoStrip } from './ArcVideoStrip'

const DOCUMENTARY_PHOTO = '/images/nacidos/cerberus.webp'
const UNDER_THE_LEGACY_PHOTO = '/images/nacidos/under-the-legacy.webp'
const DOCUMENTARY_LOGO = '/images/nacidos/logo.webp'

function previewFor(id: string, fallback: string) {
  if (id === 'yt-01') return DOCUMENTARY_PHOTO
  if (id === 'yt-02') return UNDER_THE_LEGACY_PHOTO
  return fallback
}

export function VideotecaExperience() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const stepRef = useRef<((direction: number) => void) | null>(null)
  const playButtonRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()
  const activeVideo = VIDEOTECA_ITEMS[activeIndex]
  const activePreview = previewFor(activeVideo.id, activeVideo.thumbnailUrl)

  useEffect(() => {
    if (!isPlaying) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPlaying(false)
        requestAnimationFrame(() => playButtonRef.current?.focus())
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isPlaying])

  return (
    <div>
      <div className='flex flex-col justify-between gap-4 border-b border-[#171412]/15 pb-6 lg:flex-row lg:items-end'>
        <div>
          <p className='text-[11px] font-semibold tracking-[0.22em] text-[#a34c66] uppercase' style={{ fontFamily: 'var(--font-mono)' }}>
            Archivo audiovisual · {VIDEOTECA_ITEMS.length} videos
          </p>
          <h2 id='heading-videoteca' className='mt-3 font-black tracking-[-0.03em] text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.94] uppercase' style={{ fontFamily: 'var(--font-display)' }}>
            Videoteca
          </h2>
        </div>
        <p className='max-w-md text-[15.5px] leading-relaxed font-light text-[#47413d]'>
          El documental, las bandas y otras piezas audiovisuales reunidas en un solo lugar.
        </p>
      </div>

      <div className='mt-6 overflow-hidden rounded-2xl border border-[#171412]/15 bg-[#fbf9f5]'>
        <div className='flex items-center justify-between gap-4 px-5 pt-4 sm:px-7 sm:pt-5'>
          <p className='text-[10px] font-medium tracking-[0.18em] text-[#47413d] uppercase sm:text-[11px]' style={{ fontFamily: 'var(--font-mono)' }}>
            Arrastra o desplaza para recorrer
          </p>
          <div className='flex items-center gap-2'>
            <span className='mr-2 text-[11px] text-[#47413d]' style={{ fontFamily: 'var(--font-mono)' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(VIDEOTECA_ITEMS.length).padStart(2, '0')}
            </span>
            <button type='button' onClick={() => stepRef.current?.(-1)} aria-label='Mover galería a la izquierda' className='grid h-10 w-10 place-items-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#a34c66] hover:bg-[#a34c66] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'>
              <ArrowLeftIcon aria-hidden='true' className='h-4 w-4' />
            </button>
            <button type='button' onClick={() => stepRef.current?.(1)} aria-label='Mover galería a la derecha' className='grid h-10 w-10 place-items-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#a34c66] hover:bg-[#a34c66] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'>
              <ArrowRightIcon aria-hidden='true' className='h-4 w-4' />
            </button>
          </div>
        </div>

        <div className='relative overflow-hidden'>
          <AnimatePresence initial={false}>
            <m.div key={activeVideo.id} className='pointer-events-none absolute inset-0' initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
              <img src={activePreview} alt='' className='h-full w-full scale-110 object-cover opacity-[0.08] blur-[30px]' />
            </m.div>
          </AnimatePresence>
          <div className='pointer-events-none absolute inset-0 bg-[#fbf9f5]/75' />

          <ArcVideoStrip
            videos={VIDEOTECA_ITEMS}
            playing={isPlaying}
            onCenterChange={setActiveIndex}
            onOpen={index => { setActiveIndex(index); setIsPlaying(true) }}
            stepRef={stepRef}
            previewFor={previewFor}
            documentaryLogo={DOCUMENTARY_LOGO}
          />

          <AnimatePresence>
            {isPlaying && (
              <m.div className='absolute inset-0 z-40 flex flex-col bg-[#171412] text-white' initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }}>
                <div className='flex min-h-14 items-center justify-between gap-4 px-5 sm:px-8'>
                  <p className='truncate text-sm font-semibold'>{activeVideo.displayTitle}</p>
                  <button type='button' onClick={() => { setIsPlaying(false); requestAnimationFrame(() => playButtonRef.current?.focus()) }} aria-label='Cerrar reproductor y volver a la videoteca' className='inline-flex shrink-0 items-center gap-2 rounded-full border border-white/40 px-3 py-2 text-xs hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#d98da1]'>
                    <XIcon aria-hidden='true' className='h-4 w-4' /> <span className='hidden sm:inline'>Cerrar video</span>
                  </button>
                </div>
                <div className='flex flex-1 items-center justify-center'>
                  <iframe src={'https://www.youtube-nocookie.com/embed/' + activeVideo.youtubeId + '?autoplay=1&rel=0'} title={activeVideo.displayTitle} allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' allowFullScreen className='aspect-video w-full max-w-[500px] border-0 sm:max-w-[580px] lg:max-w-[620px]' />
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        <div className='flex flex-col justify-between gap-4 border-t border-[#171412]/12 bg-[#fbf9f5] px-5 py-5 sm:flex-row sm:items-end sm:px-7 sm:py-5'>
          <div className='min-w-0 max-w-2xl'>
            <p className='text-[11px] font-semibold tracking-[0.16em] text-[#a34c66] uppercase' style={{ fontFamily: 'var(--font-mono)' }}>
              {activeVideo.kind} · {activeVideo.channel}
            </p>
            <h3 className='mt-1.5 text-[clamp(1.4rem,2.3vw,2rem)] font-bold leading-tight tracking-[-0.025em]' style={{ fontFamily: 'var(--font-display)' }}>
              {activeVideo.displayTitle}
            </h3>
            <p className='mt-2 max-w-xl text-sm leading-relaxed text-[#47413d]'>{activeVideo.description}</p>
          </div>
          <div className='flex shrink-0 flex-wrap gap-2.5'>
            <button ref={playButtonRef} type='button' onClick={() => setIsPlaying(true)} className='inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a34c66] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#873d55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'>
              <PlayIcon aria-hidden='true' className='h-4 w-4 fill-current' /> Reproducir
            </button>
            <a href={activeVideo.youtubeUrl} target='_blank' rel='noreferrer' className='inline-flex min-h-11 items-center gap-2 rounded-full border border-[#171412]/30 px-4 text-sm font-medium text-[#171412] transition-colors hover:border-[#a34c66] hover:text-[#a34c66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'>
              YouTube <ArrowUpRightIcon aria-hidden='true' className='h-4 w-4' />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
