'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from './lib/cn'
import { getTransition } from './lib/transitions'

export interface RotateInProps extends HTMLMotionProps<'div'> {
  delay?: number
  duration?: number
  from?: number
  once?: boolean
}

export function RotateIn({
  delay = 0,
  duration = 0.6,
  from = -12,
  once = false,
  className,
  children,
  transition,
  ...props
}: RotateInProps) {
  const reduced = useReducedMotion()

  const hidden = { opacity: 0, rotate: from, scale: 0.95 }
  const visible = { opacity: 1, rotate: 0, scale: 1 }

  const resolvedTransition = reduced
    ? { duration: 0 }
    : {
        ...getTransition('spring', false),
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
