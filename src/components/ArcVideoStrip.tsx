import { useEffect, useRef, type MutableRefObject } from 'react'
import type { VideoItem } from '@/data/portfolio'

type Props = {
  videos: VideoItem[]
  playing: boolean
  onCenterChange: (index: number) => void
  onOpen: (index: number) => void
  stepRef: MutableRefObject<((direction: number) => void) | null>
  previewFor: (id: string, fallback: string) => string
  documentaryLogo: string
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function ArcVideoStrip({ videos, playing, onCenterChange, onOpen, stepRef, previewFor, documentaryLogo }: Props) {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([])
  const cursorRef = useRef<HTMLSpanElement>(null)
  const openRef = useRef(onOpen)
  const openCardRef = useRef<(index: number) => void>(() => undefined)
  const playingRef = useRef(playing)
  const draggedRef = useRef(false)
  openRef.current = onOpen
  playingRef.current = playing

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || videos.length === 0) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const model = { position: 0, target: 0, velocity: 0, swell: 0, dragging: false, pointerX: 0, pointerTime: 0, moved: 0 }
    const metrics = { width: 0, height: 0, cardWidth: 0, cardHeight: 0, step: 0 }
    let frameId = 0
    let lastTime = performance.now()
    let center = 0

    const paint = () => {
      const motion = reduced ? 0 : model.swell
      const count = videos.length
      const current = ((Math.round(model.position) % count) + count) % count
      if (current !== center) {
        center = current
        onCenterChange(current)
      }
      cardRefs.current.forEach((card, index) => {
        if (!card) return
        let offset = index - model.position
        offset = ((offset + count / 2) % count + count) % count - count / 2
        const x = offset * metrics.step
        const normalized = x / Math.max(1, metrics.width * 0.5)
        const swell = Math.exp(-Math.pow(normalized / 0.55, 2))
        const scale = 1 + motion * (0.2 * swell - 0.09)
        const y = motion * (15 - 32 * swell)
        const visible = Math.abs(x) < metrics.width / 2 + metrics.cardWidth
        card.style.width = metrics.cardWidth + 'px'
        card.style.height = metrics.cardHeight + 'px'
        card.style.left = (metrics.width - metrics.cardWidth) / 2 + 'px'
        card.style.top = (metrics.height - metrics.cardHeight) / 2 + 'px'
        card.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')'
        card.style.opacity = visible ? '1' : '0'
        card.style.pointerEvents = visible ? 'auto' : 'none'
        card.style.zIndex = String(Math.round(10 + swell * 10))
        card.tabIndex = visible ? 0 : -1
        const picture = card.querySelector<HTMLImageElement>('[data-arc-image]')
        if (picture) picture.style.transform = 'translate3d(' + (reduced ? 0 : clamp(-normalized * 16, -18, 18)).toFixed(2) + 'px,0,0) scale(1.12)'
      })
    }

    const frame = (time: number) => {
      const dt = Math.max(0.001, Math.min(0.05, (time - lastTime) / 1000))
      lastTime = time
      const previousPosition = model.position
      if (!model.dragging) {
        model.target += model.velocity * dt
        model.velocity *= Math.exp(-dt * 2.6)
        model.position += (model.target - model.position) * (1 - Math.exp(-dt * (reduced ? 45 : 13)))
      }
      const actualSpeed = Math.abs(model.position - previousPosition) / dt
      const targetSwell = reduced ? 0 : clamp(actualSpeed / 2.8, 0, 1)
      model.swell += (targetSwell - model.swell) * (1 - Math.exp(-dt * (targetSwell > model.swell ? 18 : 5)))
      paint()
      if (model.dragging || Math.abs(model.velocity) > 0.003 || Math.abs(model.target - model.position) > 0.001 || model.swell > 0.004) {
        frameId = requestAnimationFrame(frame)
      } else {
        frameId = 0
      }
    }

    const wake = () => {
      if (frameId) return
      lastTime = performance.now()
      frameId = requestAnimationFrame(frame)
    }

    const layout = () => {
      metrics.width = stage.clientWidth
      metrics.height = stage.clientHeight
      metrics.cardWidth = metrics.width < 640 ? Math.min(metrics.width * 0.66, 270) : Math.min(metrics.width * 0.33, 325)
      metrics.cardHeight = metrics.cardWidth / 1.48 + 88
      metrics.step = metrics.cardWidth + (metrics.width < 640 ? 14 : 22)
      paint()
    }

    const onWheel = (event: WheelEvent) => {
      if (playingRef.current || reduced) return
      event.preventDefault()
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? metrics.height : 1
      const delta = (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * unit
      model.velocity = 0
      model.target += delta / Math.max(1, metrics.step) * 0.9
      model.swell = Math.max(model.swell, clamp(Math.abs(delta) / Math.max(1, metrics.step * 0.3), 0, 1))
      wake()
    }

    const onPointerDown = (event: PointerEvent) => {
      if (playingRef.current || event.button !== 0) return
      model.dragging = true
      model.velocity = 0
      model.pointerX = event.clientX
      model.pointerTime = performance.now()
      model.moved = 0
      stage.style.cursor = 'grabbing'
      wake()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (model.dragging) {
        const now = performance.now()
        const dx = event.clientX - model.pointerX
        model.moved += Math.abs(dx)
        if (model.moved > 6 && !stage.hasPointerCapture(event.pointerId)) stage.setPointerCapture(event.pointerId)
        const dt = Math.max(0.008, (now - model.pointerTime) / 1000)
        model.velocity = clamp(-dx / Math.max(1, metrics.step) / dt, -7, 7)
        if (!reduced) model.swell = Math.max(model.swell, clamp(Math.abs(model.velocity) / 2.8, 0, 1))
        model.target -= dx / Math.max(1, metrics.step)
        model.position = model.target
        model.pointerX = event.clientX
        model.pointerTime = now
        if (model.moved > 6) draggedRef.current = true
        paint()
      }
      const cursor = cursorRef.current
      if (!cursor || event.pointerType === 'touch') return
      const bounds = stage.getBoundingClientRect()
      cursor.style.left = event.clientX - bounds.left + 'px'
      cursor.style.top = event.clientY - bounds.top + 'px'
      const target = document.elementFromPoint(event.clientX, event.clientY)
      const overCard = target instanceof Element && Boolean(target.closest('[data-arc-card]'))
      cursor.style.opacity = overCard && !model.dragging ? '1' : '0'
      cursor.style.transform = overCard && !model.dragging ? 'translate(-50%,-50%) scale(1)' : 'translate(-50%,-50%) scale(0.65)'
    }

    const onPointerUp = (event: PointerEvent) => {
      if (!model.dragging) return
      model.dragging = false
      stage.style.cursor = 'grab'
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId)
      if (reduced) model.velocity = 0
      wake()
      window.setTimeout(() => { draggedRef.current = false }, 0)
    }

    const onPointerLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0'
    }

    const observer = new ResizeObserver(layout)
    observer.observe(stage)
    stage.addEventListener('wheel', onWheel, { passive: false })
    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerup', onPointerUp)
    stage.addEventListener('pointercancel', onPointerUp)
    stage.addEventListener('pointerleave', onPointerLeave)
    stepRef.current = (direction: number) => {
      model.velocity = 0
      model.target += direction
      if (!reduced) model.swell = Math.max(model.swell, 0.85)
      if (reduced) model.position = model.target
      wake()
    }
    openCardRef.current = (index: number) => {
      let offset = index - model.position
      offset = ((offset + videos.length / 2) % videos.length + videos.length) % videos.length - videos.length / 2
      model.target = model.position + offset
      model.position = model.target
      model.velocity = 0
      paint()
      openRef.current(index)
    }
    layout()
    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      stage.removeEventListener('wheel', onWheel)
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerup', onPointerUp)
      stage.removeEventListener('pointercancel', onPointerUp)
      stage.removeEventListener('pointerleave', onPointerLeave)
      stepRef.current = null
    }
  }, [videos, onCenterChange, stepRef])

  return (
    <div
      ref={stageRef}
      role='group'
      aria-roledescription='carrusel'
      aria-label='Videoteca: arrastra o usa la rueda para recorrer los videos'
      onClickCapture={event => {
        if (draggedRef.current) {
          event.preventDefault()
          event.stopPropagation()
        }
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          stepRef.current?.(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      className='relative h-[350px] cursor-grab touch-pan-y overflow-hidden select-none sm:h-[390px] lg:h-[410px]'
    >
      {videos.map((video, index) => (
        <button
          key={video.id}
          ref={element => { cardRefs.current[index] = element }}
          type='button'
          data-arc-card
          aria-label={'Reproducir ' + video.displayTitle}
          onClick={() => openCardRef.current(index)}
          className='absolute flex flex-col overflow-hidden rounded-xl border border-[#171412]/15 bg-[#fbf9f5] p-3 text-left opacity-0 shadow-[0_16px_38px_-24px_rgba(23,20,18,0.4)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34c66]'
        >
          <span className='block w-full truncate text-[12px] font-semibold tracking-[-0.01em] text-[#171412]'>{video.displayTitle.split(' — ')[0]}</span>
          <span className='relative mt-2 block w-full flex-1 overflow-hidden rounded-lg bg-[#171412]'>
            <img data-arc-image src={previewFor(video.id, video.thumbnailUrl)} alt='' draggable={false} loading={index < 2 ? 'eager' : 'lazy'} className='h-full w-full object-cover' />
            {index === 0 && <img src={documentaryLogo} alt='' className='absolute right-3 bottom-3 w-20 drop-shadow-md' />}
          </span>
          <span className='mt-2 block w-full truncate text-[11px] font-medium tracking-[0.09em] text-[#a34c66] uppercase' style={{ fontFamily: 'var(--font-mono)' }}>{video.kind}</span>
        </button>
      ))}
      <span ref={cursorRef} aria-hidden='true' className='pointer-events-none absolute z-30 hidden h-16 w-16 items-center justify-center rounded-full bg-[#a34c66] text-[11px] font-bold tracking-[0.12em] text-white opacity-0 shadow-lg transition-[opacity,transform] duration-200 md:flex'>VER</span>
    </div>
  )
}
