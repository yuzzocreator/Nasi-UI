'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { cn } from './lib/cn'

export interface MagneticButtonProps extends HTMLMotionProps<'button'> {
  strength?: number
  children: ReactNode
}

export function MagneticButton({
  strength = 0.35,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  style,
  ...props
}: MagneticButtonProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 })
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 })

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(event)
    if (reduced || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)

    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleLeave = (event: MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(event)
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      className={cn('relative inline-flex', className)}
      style={{ x: springX, y: springY, ...style }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </motion.button>
  )
}
