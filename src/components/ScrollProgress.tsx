import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return null

  return (
    <m.div
      aria-hidden
      className='no-print pointer-events-none fixed top-0 right-0 left-0 z-40 h-[3px] origin-left bg-[#a34c66]'
      style={{ scaleX }}
    />
  )
}
