'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from './lib/cn'

export interface GlowEffectProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  color?: string
  intensity?: 'low' | 'medium' | 'high'
  pulse?: boolean
  children?: ReactNode
}

const intensityMap = {
  low: 'opacity-30 blur-xl',
  medium: 'opacity-50 blur-2xl',
  high: 'opacity-70 blur-3xl',
}

export function GlowEffect({
  color = 'bg-primary/40',
  intensity = 'medium',
  pulse = true,
  className,
  children,
  ...props
}: GlowEffectProps) {
  const reduced = useReducedMotion()

  return (
    <div className={cn('relative', className)}>
      <motion.div
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 rounded-[inherit]',
          color,
          intensityMap[intensity],
        )}
        aria-hidden
        animate={
          pulse && !reduced
            ? { opacity: [0.4, 0.8, 0.4], scale: [0.98, 1.02, 0.98] }
            : undefined
        }
        transition={
          pulse && !reduced
            ? { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        {...props}
      />
      {children}
    </div>
  )
}
