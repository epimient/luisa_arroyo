interface WorkflowStep {
  step: string
  name: string
  detail: string
}

interface ToolGroup {
  category: string
  items: string[]
}

interface MethodStageProps {
  steps: WorkflowStep[]
  groups: ToolGroup[]
}

/**
 * Mesa de trabajo: pasos del proceso en tarjetas de vidrio apiladas y las
 * herramientas agrupadas en un panel translúcido, sobre un fondo con aurora.
 */
export function MethodStage({ steps, groups }: MethodStageProps) {
  const toolCount = groups.reduce((total, group) => total + group.items.length, 0)

  return (
    <div className='relative mt-16 overflow-hidden rounded-[26px] border border-[#171412]/50 bg-[#141110] px-5 py-11 text-[#f6f4f0] sm:mt-20 sm:px-8 sm:py-14 lg:px-12 lg:py-16'>
      {/* Aurora y textura: dan algo que refractar al vidrio */}
      <div aria-hidden='true' className='pointer-events-none absolute inset-0'>
        <div className='absolute -top-40 -left-24 size-[460px] rounded-full bg-[#a34c66]/45 blur-[120px]' />
        <div className='absolute -right-24 top-6 size-[420px] rounded-full bg-[#c9a08a]/25 blur-[130px]' />
        <div className='absolute -bottom-48 left-1/3 size-[560px] rounded-full bg-[#6f5560]/50 blur-[150px]' />
        <div
          className='absolute inset-0 opacity-[0.14]'
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 0.8px, transparent 0.8px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className='absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent' />
      </div>

      <div className='relative grid gap-12 lg:grid-cols-12 lg:gap-14'>
        <div className='lg:col-span-7'>
          <p
            className='text-[11px] font-semibold tracking-[0.22em] text-[#e3a5b7] uppercase'
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Enfoque de trabajo
          </p>
          <h3
            className='mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-[#f6f4f0]'
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Un método, cinco pasos
          </h3>

          <ol className='mt-8'>
            {steps.map((item, index) => (
              <li
                key={item.step}
                className='group relative -mt-3 first:mt-0 hover:z-40 focus-within:z-40'
                style={{ zIndex: steps.length - index }}
              >
                <div className='relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] px-5 pt-6 pb-5 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1 group-hover:border-white/20 group-hover:bg-white/[0.09] group-hover:shadow-[0_34px_70px_-40px_rgba(0,0,0,1),0_0_0_1px_rgba(217,141,161,0.14),inset_0_1px_0_rgba(255,255,255,0.22)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:px-7 sm:pt-7 sm:pb-6'>
                  <div className='flex items-baseline gap-4'>
                    <span
                      className='text-[12px] font-semibold tracking-[0.16em] text-[#e3a5b7]'
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {item.step}
                    </span>
                    <h4 className='text-[16.5px] font-medium tracking-[-0.01em] text-[#f6f4f0] sm:text-[17.5px]'>
                      {item.name}
                    </h4>
                    <span
                      className='ml-auto hidden text-[10px] tracking-[0.2em] text-[#f6f4f0]/30 uppercase sm:block'
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Paso
                    </span>
                  </div>
                  <p className='mt-2 text-[13.5px] leading-relaxed text-[#f6f4f0]/62 sm:text-[14px]'>
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className='lg:col-span-5'>
          <div className='relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-6 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl sm:p-8'>
            <p
              className='text-[11px] font-semibold tracking-[0.22em] text-[#e3a5b7] uppercase'
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Herramientas y software
            </p>

            <div className='mt-7 flex flex-1 flex-col justify-between gap-6 pb-2'>
              {groups.map(group => (
                <div key={group.category}>
                  <p
                    className='text-[10.5px] font-semibold tracking-[0.16em] text-[#f6f4f0]/45 uppercase'
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {group.category}
                  </p>
                  <div className='mt-2.5 flex flex-wrap gap-2'>
                    {group.items.map(tool => (
                      <span
                        key={tool}
                        className='inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.07] px-3 py-1.5 text-[12.5px] text-[#f6f4f0]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.12] hover:text-[#f6f4f0]'
                      >
                        <span aria-hidden='true' className='size-1 rounded-full bg-[#e3a5b7]' />
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className='flex items-center gap-3 pt-8'>
              <span aria-hidden='true' className='size-1.5 rounded-full bg-[#e3a5b7]' />
              <p
                className='text-[10px] tracking-[0.18em] text-[#f6f4f0]/40 uppercase'
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {toolCount} herramientas · {groups.length} frentes
              </p>
              <span aria-hidden='true' className='h-px flex-1 bg-white/10' />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
