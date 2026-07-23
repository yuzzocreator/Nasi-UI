'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from './lib/cn'
import { getTransition } from './lib/transitions'

export interface ScaleInProps extends HTMLMotionProps<'div'> {
  delay?: number
  duration?: number
  from?: number
  once?: boolean
}

export function ScaleIn({
  delay = 0,
  duration = 0.5,
  from = 0.9,
  once = false,
  className,
  children,
  transition,
  ...props
}: ScaleInProps) {
  const reduced = useReducedMotion()

  const hidden = { opacity: 0, scale: from }
  const visible = { opacity: 1, scale: 1 }

  const resolvedTransition = reduced
    ? { duration: 0 }
    : {
        ...getTransition('springGentle', false),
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
