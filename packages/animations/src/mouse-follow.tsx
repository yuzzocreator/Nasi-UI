'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect } from 'react'
import { cn } from './lib/cn'

export interface MouseFollowProps {
  className?: string
  dotClassName?: string
  glowClassName?: string
  size?: number
  glow?: boolean
  spring?: { stiffness?: number; damping?: number; mass?: number }
}

export function MouseFollow({
  className,
  dotClassName,
  glowClassName,
  size = 8,
  glow = true,
  spring = { stiffness: 120, damping: 20, mass: 0.4 },
}: MouseFollowProps) {
  const reduced = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, spring)
  const springY = useSpring(y, spring)

  useEffect(() => {
    if (reduced) return

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced, x, y])

  if (reduced) return null

  return (
    <div
      className={cn('pointer-events-none fixed inset-0 z-50', className)}
      aria-hidden
    >
      {glow ? (
        <motion.div
          className={cn(
            'absolute rounded-full bg-primary/20 blur-2xl',
            glowClassName,
          )}
          style={{
            x: springX,
            y: springY,
            width: size * 6,
            height: size * 6,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      ) : null}
      <motion.div
        className={cn(
          'absolute rounded-full bg-primary shadow-lg shadow-primary/30',
          dotClassName,
        )}
        style={{
          x: springX,
          y: springY,
          width: size,
          height: size,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </div>
  )
}
