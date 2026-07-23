'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from './lib/cn'
import { getTransition } from './lib/transitions'

export type SlideDirection = 'up' | 'down' | 'left' | 'right'

const directionOffset: Record<SlideDirection, { x: number; y: number }> = {
  up: { x: 0, y: 48 },
  down: { x: 0, y: -48 },
  left: { x: 48, y: 0 },
  right: { x: -48, y: 0 },
}

export interface SlideInProps extends HTMLMotionProps<'div'> {
  direction?: SlideDirection
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
}

export function SlideIn({
  direction = 'up',
  delay = 0,
  duration = 0.6,
  distance,
  once = false,
  className,
  children,
  transition,
  ...props
}: SlideInProps) {
  const reduced = useReducedMotion()
  const base = directionOffset[direction]
  const offset = distance
    ? {
        x: base.x !== 0 ? Math.sign(base.x) * distance : 0,
        y: base.y !== 0 ? Math.sign(base.y) * distance : 0,
      }
    : base

  const hidden = { opacity: 0, ...offset }
  const visible = { opacity: 1, x: 0, y: 0 }

  const resolvedTransition = reduced
    ? { duration: 0 }
    : {
        ...getTransition('default', false),
        delay,
        duration,
        ...transition,
      }

  if (once) {
    return (
      <motion.div
        className={cn(className)}
        initial={reduced ? visible : hidden}
        whileInView={visible}
        viewport={{ once: true, amount: 0.15 }}
        transition={resolvedTransition}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cn(className)}
      initial={reduced ? visible : hidden}
      animate={visible}
      transition={resolvedTransition}
      {...props}
    >
      {children}
    </motion.div>
  )
}
