import { ExpandIcon } from 'lucide-react'
import { CardDeal, type DealCard } from './ui/card-deal'
import { WORK_PHOTOS } from '@/data/portfolio'
import type { PhotoItem } from '@/data/portfolio'

interface WorkingProcessSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void
}

function ProcessHeading() {
  return (
    <div className='flex flex-col justify-between gap-3 border-b border-[#171412]/15 pb-4 lg:flex-row lg:items-end'>
      <div>
        <p
          className='text-[11px] font-semibold tracking-[0.22em] text-[#873d55] uppercase'
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Proceso de trabajo · {WORK_PHOTOS.length} imágenes
        </p>
        <h2
          className='mt-2 font-black tracking-[-0.03em] text-[clamp(2rem,4.2vw,3.2rem)] leading-[0.96] uppercase'
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Detrás de la imagen
        </h2>
      </div>
      <p className='max-w-sm text-[14px] leading-relaxed text-[#47413d]'>
        Cámaras, luces y equipos: una mirada al proceso detrás de cada toma.
      </p>
    </div>
  )
}

export function WorkingProcessSection({ onSelectPhoto }: WorkingProcessSectionProps) {
  const cards: DealCard[] = WORK_PHOTOS.map((photo, index) => ({
    label: `Ampliar imagen: ${photo.title}`,
    onSelect: () => onSelectPhoto(photo),
    content: (
      <div
        className='relative h-full w-full overflow-hidden border border-[#171412]/10'
        style={{ backgroundColor: 'var(--deal-bg, #fbf9f5)', color: 'var(--deal-ink, #171412)' }}
      >
        <div className='absolute inset-x-0 top-0 bottom-11 overflow-hidden bg-[#241f1c]'>
          <img
            src={photo.src}
            alt=''
            width={photo.width}
            height={photo.height}
            loading='lazy'
            className='h-full w-full object-cover'
            style={{ objectPosition: photo.id === 'work-studio-portrait' || photo.id === 'work-portrait' ? '50% 28%' : 'center' }}
          />
          <span className='pointer-events-none absolute inset-0' style={{ background: 'var(--deal-overlay, transparent)' }} />
        </div>
        <div className='absolute inset-x-0 bottom-0 flex h-11 items-center justify-between gap-2 px-3'>
          <span className='truncate text-[12px] font-medium'>{photo.title}</span>
          <span
            className='shrink-0 text-[10px] tracking-[0.12em]'
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--deal-mute, #a34c66)' }}
          >
            {String(index + 1).padStart(2, '0')} / {String(WORK_PHOTOS.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    ),
  }))

  return (
    <section id='proceso' aria-label='Detrás de la imagen' className='border-y border-[#171412]/10 bg-[var(--ea-process)] text-[#171412]'>
      <div className='px-4 py-10 sm:px-6 md:hidden md:motion-reduce:mx-auto md:motion-reduce:block md:motion-reduce:max-w-[1100px]'>
        <ProcessHeading />
        <div className='mt-5 grid grid-cols-2 gap-2.5 md:motion-reduce:grid-cols-3'>
          {WORK_PHOTOS.map((photo, index) => (
            <figure key={photo.id} className='min-w-0 overflow-hidden rounded-xl border border-[#171412]/12 bg-[#fbf9f5]'>
              <button
                type='button'
                onClick={() => onSelectPhoto(photo)}
                aria-label={'Ampliar imagen: ' + photo.title}
                className='relative block aspect-square w-full overflow-hidden bg-[#241f1c] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#a34c66]'
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading='lazy'
                  className='h-full w-full object-cover'
                  style={{ objectPosition: photo.id === 'work-studio-portrait' || photo.id === 'work-portrait' ? '50% 28%' : 'center' }}
                />
                <ExpandIcon aria-hidden='true' className='absolute right-2 bottom-2 h-4 w-4 text-[#f6f4f0]' />
              </button>
              <figcaption className='flex min-h-11 items-center justify-between gap-1 border-t border-[#171412]/10 px-2 py-1 text-[11px]'>
                <span className='line-clamp-2 leading-tight'>{photo.title}</span>
                <span className='shrink-0 text-[10px] text-[#a34c66]' style={{ fontFamily: 'var(--font-mono)' }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className='hidden md:block md:motion-reduce:hidden'>
        <CardDeal cards={cards} columns={3} aspect={0.76} radius={12} length={1.7} curl={82} headroom={0.23} footroom={0.05} tint='#a34c66' tintInk='#f6f4f0'>
          <div className='absolute inset-0 bg-[var(--ea-process)]' />
          <div
            className='pointer-events-none absolute inset-0 z-0 flex items-center justify-center px-6 text-center'
            style={{
              opacity: 'var(--title-opacity, 1)',
              transform: 'translate3d(0, var(--title-y, 0px), 0)',
              filter: 'blur(var(--title-blur, 0px))',
            }}
          >
            <div>
              <p className='text-[11px] font-semibold tracking-[0.22em] text-[#873d55] uppercase' style={{ fontFamily: 'var(--font-mono)' }}>
                Proceso de trabajo · {WORK_PHOTOS.length} imágenes
              </p>
              <h2 className='mt-4 font-black tracking-[-0.045em] text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.9] uppercase' style={{ fontFamily: 'var(--font-display)' }}>
                Detrás de<br />la imagen
              </h2>
              <p className='mt-5 text-[13px] font-medium tracking-[0.08em] text-[#47413d] uppercase' style={{ fontFamily: 'var(--font-mono)' }}>
                Desliza para descubrir el proceso
              </p>
            </div>
          </div>
        </CardDeal>
      </div>
    </section>
  )
}
