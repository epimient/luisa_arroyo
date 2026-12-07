import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDownIcon, ArrowUpRightIcon, AwardIcon } from 'lucide-react'
import { AUDIOVISUAL_PROJECTS } from '@/data/portfolio'

export function RecognitionShowcase() {
  const containerRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const frameLeftY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [48, -56])
  const frameRightY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-36, 44])
  const titleDrift = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['3%', '-4%'])

  const featured = AUDIOVISUAL_PROJECTS[0]

  return (
    <section
      ref={containerRef}
      id='reconocimiento'
      aria-labelledby='heading-reconocimiento'
      className='relative overflow-hidden bg-[#171412] py-20 text-[#f6f4f0] sm:py-28 lg:py-36'
    >
      {/* Subtle scroll-linked display watermark in background */}
      <m.div
        aria-hidden
        style={{ x: titleDrift }}
        className='pointer-events-none absolute top-10 right-0 left-0 overflow-hidden select-none opacity-[0.04]'
      >
        <p className='font-black tracking-tighter whitespace-nowrap text-[clamp(7rem,18vw,16rem)] leading-none uppercase'>
          FESTIVIDEO EDA 2026
        </p>
      </m.div>

      <div className='relative mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
        <div className='grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12'>
          {/* Left sticky editorial column */}
          <div className='lg:col-span-5'>
            <div className='lg:sticky lg:top-20'>
              <div className='mb-6 flex items-center justify-between gap-4'>
                <div className='inline-flex min-w-0 items-center gap-2.5 rounded-full border border-[#a34c66]/40 bg-[#a34c66]/10 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#d98da1] uppercase'>
                  <AwardIcon className='h-3.5 w-3.5 shrink-0' strokeWidth={2} />
                  <span>{featured.badge}</span>
                </div>
                <img
                  src='/images/nacidos/logo.webp'
                  alt='Logo de Nacidos para resistir'
                  width={120}
                  height={115}
                  loading='lazy'
                  className='h-auto w-20 shrink-0 sm:w-24 lg:w-28'
                />
              </div>

              <h2
                id='heading-reconocimiento'
                className='font-black tracking-[-0.03em] text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.94] uppercase'
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {featured.title}
              </h2>

              <p
                className='mt-4 text-[12px] tracking-[0.14em] text-[#f6f4f0]/65 uppercase'
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {featured.meta}
              </p>

              <div className='my-7 h-[2px] w-14 bg-[#a34c66]' />

              <p className='max-w-md text-[16px] leading-[1.68] font-light text-[#f6f4f0]/85'>
                {featured.summary}
              </p>

              <dl className='mt-8 grid grid-cols-2 gap-4 border-y border-[#f6f4f0]/12 py-5 text-[13px]'>
                <div>
                  <dt className='text-[10.5px] tracking-[0.16em] text-[#f6f4f0]/50 uppercase'>Rol</dt>
                  <dd className='mt-1 font-medium text-[#f6f4f0]'>{featured.role}</dd>
                </div>
                <div>
                  <dt className='text-[10.5px] tracking-[0.16em] text-[#f6f4f0]/50 uppercase'>Institución</dt>
                  <dd className='mt-1 font-medium text-[#f6f4f0]'>Escuela Distrital de Arte (EDA)</dd>
                </div>
              </dl>

              <div className='mt-8 flex flex-wrap items-center gap-3.5'>
                <a
                  href='#videoteca'
                  className='group inline-flex h-11 items-center gap-2.5 rounded-full bg-[#a34c66] px-5 text-[12px] font-semibold tracking-[0.1em] text-[#f6f4f0] uppercase transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#a34c66]'
                >
                  <span>Ver en la videoteca</span>
                  <ArrowDownIcon className='h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5' />
                </a>

                {featured.links.slice(0, 1).map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex h-11 items-center gap-2 rounded-full border border-[#f6f4f0]/30 px-5 text-[12px] font-medium tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors duration-300 hover:border-[#a34c66] hover:text-[#d98da1] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#a34c66]'
                  >
                    <span>{link.label}</span>
                    <ArrowUpRightIcon className='h-4 w-4' />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right parallax photography & audiovisual cards */}
          <div className='space-y-12 lg:col-span-7'>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-start'>
              <m.figure style={{ y: frameLeftY }} className='overflow-hidden rounded-xl bg-[#241f1c]'>
                <div className='aspect-[3/4] overflow-hidden'>
                  <img
                    src='/images/nacidos/under-the-legacy.webp'
                    alt='Integrantes de Under The Legacy durante una conversación para Nacidos para resistir'
                    loading='lazy'
                    className='h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]'
                  />
                </div>
                <figcaption className='flex items-center justify-between px-4 py-3 text-[11px] tracking-[0.14em] text-[#f6f4f0]/70 uppercase'>
                  <span>Under The Legacy · Entrevista</span>
                  <span className='text-[#d98da1]'>01</span>
                </figcaption>
              </m.figure>

              <m.figure style={{ y: frameRightY }} className='overflow-hidden rounded-xl bg-[#241f1c] sm:mt-14'>
                <div className='aspect-[3/4] overflow-hidden'>
                  <img
                    src='/images/nacidos/cerberus.webp'
                    alt='Guitarrista de Cerberus durante una presentación en vivo'
                    loading='lazy'
                    className='h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]'
                  />
                </div>
                <figcaption className='flex items-center justify-between px-4 py-3 text-[11px] tracking-[0.14em] text-[#f6f4f0]/70 uppercase'>
                  <span>Cerberus · En vivo</span>
                  <span className='text-[#d98da1]'>02</span>
                </figcaption>
              </m.figure>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
