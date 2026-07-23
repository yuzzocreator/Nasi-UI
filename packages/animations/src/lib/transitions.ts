import type { Transition } from 'motion/react'

export const transitions = {
  default: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } satisfies Transition,
  fast: { duration: 0.25, ease: 'easeOut' } satisfies Transition,
  slow: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } satisfies Transition,
  spring: { type: 'spring', stiffness: 260, damping: 24 } satisfies Transition,
  springBouncy: { type: 'spring', stiffness: 400, damping: 18 } satisfies Transition,
  springGentle: { type: 'spring', stiffness: 120, damping: 20 } satisfies Transition,
  tween: { type: 'tween', duration: 0.4, ease: 'easeInOut' } satisfies Transition,
} as const

export type TransitionPreset = keyof typeof transitions

export function getTransition(preset: TransitionPreset = 'default', reduced = false): Transition {
  if (reduced) return { duration: 0 }
  return transitions[preset]
}
