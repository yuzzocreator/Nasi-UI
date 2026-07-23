'use client'

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'motion/react'
import { cn } from './lib/cn'
import { getTransition } from './lib/transitions'
import { fadeVariants, slideVariants, scaleVariants } from './lib/variants'

export type ScrollRevealVariant = 'fade' | 'slide' | 'scale'

const presetVariants: Record<ScrollRevealVariant, Variants> = {
  fade: fadeVariants,
  slide: slideVariants,
  scale: scaleVariants,
}

export interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  variant?: ScrollRevealVariant
  delay?: number
  duration?: number
  once?: boolean
  amount?: number | 'some' | 'all'
  margin?: string
}

export function ScrollReveal({
  variant = 'slide',
  delay = 0,
  duration = 0.6,
  once = true,
  amount = 0.2,
  margin = '0px 0px -10% 0px',
  className,
  children,
  variants,
  transition,
  ...props
}: ScrollRevealProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin }}
      variants={variants ?? presetVariants[variant]}
      transition={
        reduced
          ? { duration: 0 }
          : {
              ...getTransition('default', false),
              delay,
              duration,
              ...transition,
            }
      }
      {...props}
    >
      {children}
    </motion.div>
  )
}
