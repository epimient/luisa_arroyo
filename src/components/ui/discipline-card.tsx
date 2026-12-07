import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { m, useReducedMotion, useSpring } from 'motion/react'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import type { DisciplineItem } from '@/data/portfolio'

const MAX_TILT = 10
const SPRING = { stiffness: 220, damping: 24, mass: 0.7 }

interface DisciplineCardProps {
  item: DisciplineItem
  total: number
  dimmed?: boolean
  onActivate?: () => void
  onDeactivate?: () => void
}

/**
 * Tarjeta de disciplina: se inclina en perspectiva siguiendo el puntero y, al
 * pasar el cursor o tocar «Capacidades», muestra su reverso con el detalle.
 */
export function DisciplineCard({ item, total, dimmed = false, onActivate, onDeactivate }: DisciplineCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [canTilt, setCanTilt] = useState(false)
  const [open, setOpen] = useState(false)
  const rotateX = useSpring(0, SPRING)
  const rotateY = useSpring(0, SPRING)
  const panelId = `disciplina-${item.id}-capacidades`

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setCanTilt(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const tilt = canTilt && !reduceMotion

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (!tilt) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    rotateY.set((x - 0.5) * 2 * MAX_TILT)
    rotateX.set(-(y - 0.5) * 2 * MAX_TILT)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onDeactivate?.()
  }

  return (
    <article
      ref={cardRef}
      aria-labelledby={`${panelId}-title`}
      onPointerMove={handleMove}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') onActivate?.()
      }}
      onPointerLeave={() => {
        reset()
        onDeactivate?.()
      }}
      onFocusCapture={() => onActivate?.()}
      onBlurCapture={handleBlur}
      className={`group relative min-w-0 [perspective:1200px] transition-opacity duration-500 ${dimmed ? 'opacity-70' : 'opacity-100'}`}
    >
      <m.div
        style={{ rotateX, rotateY }}
        className='relative flex h-full min-h-[320px] flex-col rounded-2xl border border-[#171412]/12 bg-[#fbf9f5] shadow-[0_20px_50px_-42px_rgba(23,20,18,0.6)] transition-shadow duration-500 will-change-transform group-hover:shadow-[0_36px_70px_-40px_rgba(23,20,18,0.55)] sm:min-h-[340px]'
      >
        <div className='p-7 pb-5 sm:p-8 sm:pb-6'>
          <div className='flex items-center gap-3'>
            <span
              className='text-[12px] font-semibold tracking-[0.22em] text-[#a34c66] uppercase'
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {item.index} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden='true' className='h-px flex-1 bg-[#171412]/15' />
          </div>
          <h3
            id={`${panelId}-title`}
            className='mt-4 text-[clamp(1.6rem,2.4vw,2.05rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-[#171412]'
          >
            {item.title}
          </h3>
          <p className='mt-2 text-[15.5px] leading-snug text-[#77716e]'>{item.subtitle}</p>
          <p className='mt-5 text-[15.5px] leading-[1.65] text-[#47413d]'>{item.description}</p>
        </div>

        <div className='mt-auto flex items-center justify-between gap-4 px-7 pt-2 pb-6 sm:px-8'>
          <p className='text-[12px] tracking-[0.12em] text-[#77716e] uppercase' style={{ fontFamily: 'var(--font-mono)' }}>
            {item.capabilities.length} capacidades
          </p>
          <button
            type='button'
            onClick={() => setOpen(value => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className='relative z-20 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#171412]/20 bg-[#fbf9f5] px-4 py-2 text-[11.5px] font-semibold tracking-[0.12em] text-[#171412] uppercase transition-colors duration-300 hover:bg-[#171412] hover:text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'
          >
            {open ? 'Cerrar' : 'Capacidades'}
            {open ? <ChevronUpIcon className='size-3.5' /> : <ChevronDownIcon className='size-3.5' />}
          </button>
        </div>

        <div
          id={panelId}
          tabIndex={0}
          role='group'
          aria-label={`Capacidades de ${item.title}`}
          data-open={open ? 'true' : 'false'}
          className='pointer-events-none absolute inset-0 z-10 flex flex-col overflow-y-auto rounded-2xl bg-[#171412] p-6 pb-16 text-[#f6f4f0] opacity-0 translate-y-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] outline-none focus-visible:opacity-100 focus-visible:translate-y-0 data-[open=true]:pointer-events-auto data-[open=true]:opacity-100 data-[open=true]:translate-y-0 sm:p-8 sm:pb-20 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none'
        >
          <p
            className='text-[12px] font-semibold tracking-[0.22em] text-[#d98da1] uppercase'
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Capacidades
          </p>
          <h4 className='mt-2 text-[22px] leading-tight font-semibold tracking-[-0.01em]'>{item.title}</h4>
          <ul className='mt-5 space-y-2.5'>
            {item.capabilities.map(capability => (
              <li key={capability} className='flex items-start gap-3 text-[15px] leading-snug text-[#f6f4f0]/90'>
                <CheckIcon className='mt-1 size-4 shrink-0 text-[#d98da1]' strokeWidth={2.4} />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
          <div className='mt-auto flex items-center gap-3 pt-6'>
            <span
              className='text-[11px] tracking-[0.18em] text-[#f6f4f0]/40 uppercase'
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Disciplina {item.index} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden='true' className='h-px flex-1 bg-[#f6f4f0]/12' />
          </div>
        </div>

        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 z-[15] rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none'
          style={{
            background:
              'radial-gradient(260px circle at var(--gx, 50%) var(--gy, 30%), rgba(217, 141, 161, 0.16), transparent 70%)',
          }}
        />
      </m.div>
    </article>
  )
}
