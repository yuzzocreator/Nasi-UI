'use client'

import { motion, useReducedMotion } from 'motion/react'
import { cn } from './lib/cn'

export interface MorphingShapesProps {
  className?: string
  shapeClassName?: string
  count?: number
  colors?: string[]
}

const borderRadiusKeyframes = [
  '30% 70% 70% 30% / 30% 30% 70% 70%',
  '58% 42% 75% 25% / 45% 55% 35% 65%',
  '50% 50% 33% 67% / 55% 45% 55% 45%',
  '33% 67% 58% 42% / 63% 37% 45% 55%',
  '30% 70% 70% 30% / 30% 30% 70% 70%',
]

export function MorphingShapes({
  className,
  shapeClassName,
  count = 3,
  colors = [
    'bg-teal-400/20',
    'bg-blue-400/15',
    'bg-purple-400/15',
  ],
}: MorphingShapesProps) {
  const reduced = useReducedMotion()
  const shapes = Array.from({ length: Math.min(count, colors.length) })

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
      aria-hidden
    >
      {shapes.map((_, index) => (
        <motion.div
          key={index}
          className={cn(
            'absolute h-64 w-64 blur-2xl',
            colors[index],
            shapeClassName,
          )}
          animate={
            reduced
              ? undefined
              : {
                  borderRadius: borderRadiusKeyframes,
                  rotate: [0, 120, 240, 360],
                  x: [0, 20, -10, 0],
                  y: [0, -15, 10, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: 12 + index * 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 1.2,
                }
          }
          style={{
            top: `${15 + index * 22}%`,
            left: `${10 + index * 28}%`,
          }}
        />
      ))}
    </div>
  )
}
