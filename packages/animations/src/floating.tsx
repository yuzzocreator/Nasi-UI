'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from './lib/cn'

export interface FloatingCardProps extends HTMLMotionProps<'div'> {
  amplitude?: number
  duration?: number
}

export function FloatingCard({
  amplitude = 8,
  duration = 4,
  className,
  children,
  animate,
  transition,
  ...props
}: FloatingCardProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className={cn(className)}
      animate={
        reduced
          ? undefined
          : {
              y: [-amplitude / 2, amplitude / 2, -amplitude / 2],
              ...(typeof animate === 'object' && animate !== null ? animate : {}),
            }
      }
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration,
              repeat: Infinity,
              ease: 'easeInOut',
              ...transition,
            }
      }
      {...props}
    >
      {children}
    </motion.div>
  )
}
