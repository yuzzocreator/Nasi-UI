'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from './lib/cn'
import { getTransition } from './lib/transitions'

export type TextRevealMode = 'words' | 'characters'

export interface TextRevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  text: string
  mode?: TextRevealMode
  delay?: number
  stagger?: number
  once?: boolean
  className?: string
  wordClassName?: string
  charClassName?: string
}

export function TextReveal({
  text,
  mode = 'words',
  delay = 0,
  stagger = 0.04,
  once = true,
  className,
  wordClassName,
  charClassName,
  ...props
}: TextRevealProps) {
  const reduced = useReducedMotion()
  const segments =
    mode === 'words'
      ? text.split(/(\s+)/)
      : Array.from(text)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: reduced
        ? { duration: 0 }
        : { staggerChildren: stagger, delayChildren: delay },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : 12 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      className={cn('flex flex-wrap', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.5 }}
      variants={containerVariants}
      aria-label={text}
      role="text"
      {...props}
    >
      {segments.map((segment, index) => {
        if (mode === 'words' && /^\s+$/.test(segment)) {
          return (
            <span key={`space-${index}`} className="whitespace-pre" aria-hidden>
              {segment}
            </span>
          )
        }

        return (
          <motion.span
            key={`${segment}-${index}`}
            className={cn(
              'inline-block',
              mode === 'words' ? wordClassName : charClassName,
            )}
            variants={itemVariants}
            transition={getTransition('default', reduced ?? false)}
            aria-hidden
          >
            {segment}
          </motion.span>
        )
      })}
    </motion.div>
  )
}
