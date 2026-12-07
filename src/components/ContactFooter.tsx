import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon, MapPinIcon } from 'lucide-react'
import { CONTACT_INFO } from '@/data/portfolio'

const REASONS = [
  'Oportunidad laboral',
  'Producción audiovisual',
  'Fotografía',
  'Diseño y comunicación visual',
  'Contenidos digitales',
  'Colaboración cultural',
  'Otro',
]

export function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [reason, setReason] = useState(REASONS[0])
  const [message, setMessage] = useState('')

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })

  const bigWordX = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-6%', '2%'])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`
    }
  }

  const handleMailtoSubmit = (event: FormEvent) => {
    event.preventDefault()
    const subject = encodeURIComponent(`[Portafolio] ${reason}${name ? ` — ${name}` : ''}`)
    const body = encodeURIComponent(
      `Hola Luisa,\n\nSoy ${name || 'un visitante del portafolio'} (${reason}).\n\n${message || 'Me gustaría conversar sobre un proyecto.'}\n`
    )
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`
  }

  return (
    <footer
      ref={footerRef}
      id='contacto'
      aria-labelledby='heading-contacto'
      className='overflow-hidden bg-[#171412] pt-20 pb-12 text-[#f6f4f0] sm:pt-28'
    >
      <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12'>
          {/* Left column: contact details */}
          <div className='lg:col-span-6'>
            <p
              className='text-[11px] font-semibold tracking-[0.22em] text-[#d98da1] uppercase'
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Contacto profesional
            </p>
            <h2
              id='heading-contacto'
              className='mt-3 font-black tracking-[-0.03em] text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.94] uppercase'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Hablemos
            </h2>
            <p className='mt-5 max-w-lg text-[16px] leading-relaxed font-light text-[#f6f4f0]/80'>
              ¿Tienes un proyecto audiovisual, una sesión fotográfica, una iniciativa cultural o una oportunidad en
              comunicaciones? Conversemos sobre cómo darle forma visual.
            </p>

            <div className='mt-8 space-y-4'>
              <div className='flex flex-wrap items-center gap-3'>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className='inline-flex items-center gap-2.5 text-[18px] font-medium text-[#f6f4f0] underline decoration-[#a34c66] underline-offset-6 transition-colors hover:text-[#d98da1]'
                >
                  <MailIcon className='h-5 w-5 text-[#d98da1]' />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <button
                  type='button'
                  onClick={handleCopyEmail}
                  className='no-print inline-flex items-center gap-1.5 rounded-full border border-[#f6f4f0]/25 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] text-[#f6f4f0]/85 uppercase transition-colors hover:border-[#a34c66] hover:text-[#d98da1] focus-visible:outline-2 focus-visible:outline-[#a34c66]'
                >
                  {copied ? (
                    <>
                      <CheckIcon className='h-3.5 w-3.5 text-[#d98da1]' />
                      <span>Correo copiado</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className='h-3.5 w-3.5' />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>

              <p className='flex items-center gap-2 text-[14px] text-[#f6f4f0]/70'>
                <MapPinIcon className='h-4 w-4 text-[#d98da1]' />
                <span>{CONTACT_INFO.location}</span>
              </p>
            </div>

            <div className='mt-10'>
              <p
                className='text-[11px] font-semibold tracking-[0.18em] text-[#f6f4f0]/50 uppercase'
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Espacios creativos
              </p>
              <div className='mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2'>
                {CONTACT_INFO.spaces.map(space => (
                  <a
                    key={space.href}
                    href={space.href}
                    target='_blank'
                    rel='noreferrer'
                    className='group flex items-center justify-between rounded-xl border border-[#f6f4f0]/12 bg-[#1e1a17] px-4 py-3 transition-colors hover:border-[#a34c66]'
                  >
                    <div>
                      <p className='text-[13.5px] font-medium text-[#f6f4f0]'>{space.label}</p>
                      <p className='text-[11.5px] text-[#f6f4f0]/55' style={{ fontFamily: 'var(--font-mono)' }}>
                        {space.handle}
                      </p>
                    </div>
                    <ArrowUpRightIcon className='h-4 w-4 text-[#f6f4f0]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d98da1]' />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: honest mailto composer */}
          <div className='no-print lg:col-span-6'>
            <form
              onSubmit={handleMailtoSubmit}
              className='rounded-2xl border border-[#f6f4f0]/12 bg-[#1e1a17] p-6 sm:p-8'
            >
              <h3 className='text-[19px] font-semibold tracking-[-0.01em] text-[#f6f4f0]'>
                Cuéntame sobre tu propuesta
              </h3>
              <p className='mt-1.5 text-[13.5px] font-light text-[#f6f4f0]/65'>
                Prepara tu mensaje y ábrelo directamente en tu cliente de correo.
              </p>

              <div className='mt-6 space-y-4'>
                <div>
                  <label htmlFor='contact-name' className='block text-[11px] tracking-[0.16em] text-[#f6f4f0]/70 uppercase'>
                    Nombre
                  </label>
                  <input
                    id='contact-name'
                    type='text'
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder='Tu nombre completo'
                    className='mt-1.5 w-full rounded-lg border border-[#f6f4f0]/18 bg-[#171412] px-3.5 py-2.5 text-[14px] text-[#f6f4f0] placeholder:text-[#f6f4f0]/35 focus:border-[#a34c66] focus:outline-none'
                  />
                </div>

                <div>
                  <label htmlFor='contact-reason' className='block text-[11px] tracking-[0.16em] text-[#f6f4f0]/70 uppercase'>
                    Motivo del contacto
                  </label>
                  <select
                    id='contact-reason'
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className='mt-1.5 w-full rounded-lg border border-[#f6f4f0]/18 bg-[#171412] px-3.5 py-2.5 text-[14px] text-[#f6f4f0] focus:border-[#a34c66] focus:outline-none'
                  >
                    {REASONS.map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor='contact-message' className='block text-[11px] tracking-[0.16em] text-[#f6f4f0]/70 uppercase'>
                    Mensaje
                  </label>
                  <textarea
                    id='contact-message'
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder='Cuéntame brevemente qué necesitas o qué oportunidad deseas compartir'
                    className='mt-1.5 w-full resize-none rounded-lg border border-[#f6f4f0]/18 bg-[#171412] px-3.5 py-2.5 text-[14px] text-[#f6f4f0] placeholder:text-[#f6f4f0]/35 focus:border-[#a34c66] focus:outline-none'
                  />
                </div>

                <button
                  type='submit'
                  className='inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#a34c66] px-6 text-[12px] font-semibold tracking-[0.12em] text-[#f6f4f0] uppercase transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6f4f0]'
                >
                  <span>Abrir correo con este mensaje</span>
                  <ArrowUpRightIcon className='h-4 w-4' />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Scroll-reactive display signature */}
        <m.div
          aria-hidden
          style={{ x: bigWordX }}
          className='mt-16 overflow-hidden border-t border-[#f6f4f0]/10 pt-8 select-none'
        >
          <p
            className='font-black tracking-[-0.04em] whitespace-nowrap text-[#f6f4f0]/12 text-[clamp(3.2rem,11vw,10rem)] leading-[0.88] uppercase'
            style={{ fontFamily: 'var(--font-display)' }}
          >
            LUISA MARÍA ARROYO <span className='text-[#d98da1]/45'>·</span> BARRANQUILLA
          </p>
        </m.div>

        <div className='mt-6 flex flex-col justify-between gap-3 text-[12px] text-[#f6f4f0]/55 sm:flex-row sm:items-center'>
          <p>
            © {new Date().getFullYear()} Luisa María Arroyo Arrieta · Producción audiovisual, fotografía y comunicación
            visual.
          </p>
          <a href='#top' className='text-[#d98da1] underline-offset-4 hover:underline'>
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
