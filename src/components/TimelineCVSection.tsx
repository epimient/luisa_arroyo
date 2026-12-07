import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { PrinterIcon } from 'lucide-react'
import { EXPERIENCE_ITEMS, TIMELINE_MILESTONES } from '@/data/portfolio'
import { CONTACT_INFO } from '@/data/portfolio'

const EASE = [0.16, 1, 0.3, 1] as const

export function TimelineCVSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const lineScaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 24 })

  return (
    <section
      id='trayectoria'
      aria-labelledby='heading-trayectoria'
      className='bg-[#f6f4f0] py-20 text-[#171412] sm:py-28 lg:py-32'
    >
      <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
        {/* Encabezado que solo existe en la impresión y en el PDF */}
        <header className='cv-print-header hidden print:block'>
          <p className='text-[9pt] font-semibold tracking-[0.2em] text-[#a34c66] uppercase'>Hoja de vida</p>
          <h1
            className='mt-1 text-[23pt] leading-[1.04] font-black tracking-[-0.02em] uppercase'
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Luisa María Arroyo Arrieta
          </h1>
          <p className='mt-2 text-[9.5pt] font-medium text-[#171412]'>
            Producción audiovisual · Fotografía · Diseño gráfico · Comunicación digital
          </p>
          <p className='mt-1 text-[8.5pt] text-[#47413d]'>
            {CONTACT_INFO.location} · {CONTACT_INFO.phone} · {CONTACT_INFO.email}
          </p>
          <p className='mt-0.5 text-[8.5pt] text-[#47413d]'>
            Portafolio: @lounicornfilms (Instagram) · @louisealvarezc (Instagram) · nacido-para-resistir.vercel.app
          </p>
          <span aria-hidden='true' className='mt-4 block h-px w-full bg-[#171412]/20' />
        </header>

        <div className='flex flex-col justify-between gap-6 border-b border-[#171412]/15 pb-10 sm:flex-row sm:items-end print:hidden'>
          <div>
            <p
              className='text-[11px] font-semibold tracking-[0.22em] text-[#a34c66] uppercase'
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Sobre mí y hoja de vida
            </p>
            <h2
              id='heading-trayectoria'
              className='mt-3 font-black tracking-[-0.03em] text-[clamp(2.3rem,4.6vw,4rem)] leading-[0.94] uppercase'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Trayectoria
            </h2>
          </div>

          <button
            type='button'
            onClick={() => window.print()}
            className='no-print inline-flex h-11 items-center gap-2.5 self-start rounded-full border border-[#171412]/35 px-5 text-[12px] font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'
          >
            <PrinterIcon className='h-4 w-4 text-[#a34c66]' />
            <span>Imprimir hoja de vida</span>
          </button>
        </div>

        <div className='mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12'>
          {/* Scroll-drawn milestone timeline */}
          <div ref={timelineRef} className='relative lg:col-span-7'>
            <h3 className='mb-8 text-[13px] font-semibold tracking-[0.18em] text-[#77716e] uppercase'>
              Formación e hitos creativos
            </h3>

            <div className='relative pl-8 sm:pl-10'>
              {/* Static track */}
              <div aria-hidden className='absolute top-2 bottom-2 left-[11px] w-[2px] bg-[#171412]/12' />

              {/* Animated vermilion ink spine drawn by scroll */}
              <m.div
                aria-hidden
                style={reduceMotion ? undefined : { scaleY: lineScaleY }}
                className='no-print absolute top-2 bottom-2 left-[11px] w-[2px] origin-top bg-[#a34c66]'
              />

              <ol className='space-y-8'>
                {TIMELINE_MILESTONES.map((item, idx) => (
                  <m.li
                    key={`${item.year}-${item.title}`}
                    initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: idx * 0.05, ease: EASE }}
                    className='relative'
                  >
                    <span
                      aria-hidden
                      className={`absolute top-1.5 -left-8 h-3.5 w-3.5 rounded-full border-2 sm:-left-10 ${
                        item.highlight
                          ? 'border-[#a34c66] bg-[#a34c66]'
                          : 'border-[#a34c66] bg-[#f6f4f0]'
                      }`}
                    />
                    <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1'>
                      <span
                        className='text-[13px] font-semibold text-[#a34c66]'
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {item.year}
                      </span>
                      <span className='text-[12px] tracking-[0.06em] text-[#77716e] uppercase'>{item.place}</span>
                    </div>
                    <h4 className='mt-1 text-[19px] font-semibold tracking-[-0.01em] text-[#171412]'>
                      {item.title}
                    </h4>
                    <p className='mt-1.5 text-[14.5px] leading-relaxed font-light text-[#47413d]'>{item.detail}</p>
                  </m.li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right column: Academic detail & experience */}
          <div className='space-y-8 lg:col-span-5'>
            <div className='cv-card rounded-2xl border border-[#171412]/15 bg-[#fbf9f5] p-7'>
              <h3 className='text-[13px] font-semibold tracking-[0.18em] text-[#a34c66] uppercase'>
                Estudios en Diseño Gráfico
              </h3>
              <p className='mt-2 text-[17px] font-semibold text-[#171412]'>Universidad de Barranquilla (UB)</p>
              <p className='mt-1 text-[12px] text-[#77716e]' style={{ fontFamily: 'var(--font-mono)' }}>
                Estudios no culminados · Comunicación visual
              </p>
              <p className='mt-3 text-[14px] leading-relaxed font-light text-[#47413d]'>
                Formación complementaria aplicada en creación de piezas gráficas, identidad visual de marcas y contenidos
                digitales.
              </p>
            </div>

            <div className='cv-card rounded-2xl border border-[#171412]/15 bg-[#fbf9f5] p-7'>
              <h3 className='text-[13px] font-semibold tracking-[0.18em] text-[#a34c66] uppercase'>
                Experiencia profesional
              </h3>

              <div className='mt-5 space-y-6'>
                {EXPERIENCE_ITEMS.map(exp => (
                  <div key={exp.role} className='border-b border-[#171412]/10 pb-5 last:border-b-0 last:pb-0'>
                    <h4 className='text-[16px] font-semibold text-[#171412]'>{exp.role}</h4>
                    <p className='mt-0.5 text-[12px] text-[#77716e]' style={{ fontFamily: 'var(--font-mono)' }}>
                      {exp.mode}
                    </p>
                    <ul className='mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed font-light text-[#47413d]'>
                      {exp.points.map(pt => (
                        <li key={pt} className='flex gap-2'>
                          <span aria-hidden className='text-[#a34c66]'>
                            /
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
