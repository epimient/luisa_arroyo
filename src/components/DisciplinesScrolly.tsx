import { useState } from 'react'
import {
  DISCIPLINES,
  TOOLS_GROUPS,
  WORKFLOW_STEPS,
} from '@/data/portfolio'
import { DisciplineCard } from './ui/discipline-card'
import { MethodStage } from './ui/method-stage'

export function DisciplinesScrolly() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section
      id='capacidades'
      aria-labelledby='heading-capacidades'
      className='border-t border-[#171412]/12 bg-[#efe9df] py-20 text-[#171412] sm:py-28 lg:py-32'
    >
      <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
        <div className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-3xl'>
            <p
              className='text-[11px] font-semibold tracking-[0.22em] text-[#a34c66] uppercase'
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Capacidades y lenguajes
            </p>
            <h2
              id='heading-capacidades'
              className='mt-3 font-black tracking-[-0.03em] text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.96] uppercase'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Cuatro lenguajes, una intención comunicativa
            </h2>
          </div>
          <p
            className='text-[11px] font-medium tracking-[0.16em] text-[#77716e] uppercase lg:text-right'
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className='hidden lg:inline'>Pasa el cursor o toca</span>
            <span className='lg:hidden'>Toca</span> «Capacidades»
          </p>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-2 lg:auto-rows-fr'>
          {DISCIPLINES.map(discipline => (
            <DisciplineCard
              key={discipline.id}
              item={discipline}
              total={DISCIPLINES.length}
              dimmed={activeId !== null && activeId !== discipline.id}
              onActivate={() => setActiveId(discipline.id)}
              onDeactivate={() => setActiveId(current => (current === discipline.id ? null : current))}
            />
          ))}
        </div>

        <MethodStage steps={WORKFLOW_STEPS} groups={TOOLS_GROUPS} />
      </div>
    </section>
  )
}
