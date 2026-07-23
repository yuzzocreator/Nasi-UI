'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { cn } from './lib/cn'

export interface Card3DProps {
  className?: string
  innerClassName?: string
  maxTilt?: number
  perspective?: number
  glare?: boolean
  children: ReactNode
}

export function Card3D({
  className,
  innerClassName,
  maxTilt = 12,
  perspective = 1000,
  glare = true,
  children,
}: Card3DProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springRotateX = useSpring(rotateX, { stiffness: 180, damping: 18 })
  const springRotateY = useSpring(rotateY, { stiffness: 180, damping: 18 })

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    rotateY.set((x - 0.5) * maxTilt * 2)
    rotateX.set((0.5 - y) * maxTilt * 2)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div
      ref={ref}
      className={cn('relative [perspective:var(--perspective)]', className)}
      style={{ ['--perspective' as string]: `${perspective}px` }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        className={cn(
          'relative transform-gpu rounded-2xl transition-shadow duration-300',
          innerClassName,
        )}
        style={{
          rotateX: reduced ? 0 : springRotateX,
          rotateY: reduced ? 0 : springRotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {glare && !reduced ? (
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60"
            aria-hidden
          />
        ) : null}
        {children}
      </motion.div>
    </div>
  )
}
