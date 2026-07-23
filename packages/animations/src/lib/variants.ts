import type { Variants } from 'motion/react'

const hidden = { opacity: 0 }

export const fadeVariants: Variants = {
  hidden,
  visible: { opacity: 1 },
}

export const slideVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1 },
}

export const rotateVariants: Variants = {
  hidden: { opacity: 0, rotate: -8, scale: 0.96 },
  visible: { opacity: 1, rotate: 0, scale: 1 },
}

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
}

export const variants = {
  fade: fadeVariants,
  slide: slideVariants,
  scale: scaleVariants,
  rotate: rotateVariants,
  staggerContainer: staggerContainerVariants,
  staggerItem: staggerItemVariants,
} as const
