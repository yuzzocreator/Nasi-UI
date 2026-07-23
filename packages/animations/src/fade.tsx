'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from './lib/cn'
import { getTransition } from './lib/transitions'

export type FadeDirection = 'up' | 'down' | 'left' | 'right' | 'none'

const directionOffset: Record<FadeDirection, { x?: number; y?: number }> = {
  up: { y: 16 },
  down: { y: -16 },
  left: { x: 16 },
  right: { x: -16 },
  none: {},
}

export interface FadeInProps extends HTMLMotionProps<'div'> {
  direction?: FadeDirection
  delay?: number
  duration?: number
  once?: boolean
}

export function FadeIn({
  direction = 'none',
  delay = 0,
  duration = 0.5,
  once = false,
  className,
  children,
  transition,
  ...props
}: FadeInProps) {
  const reduced = useReducedMotion()
  const offset = directionOffset[direction]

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
        viewport={{ once: true, amount: 0.2 }}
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
