'use client'

import { motion, useReducedMotion } from 'motion/react'
import { cn } from './lib/cn'

export interface AuroraBackgroundProps {
  className?: string
  blobClassName?: string
  colors?: [string, string, string]
}

export function AuroraBackground({
  className,
  blobClassName,
  colors = [
    'bg-teal-400/30',
    'bg-violet-400/25',
    'bg-sky-400/20',
  ],
}: AuroraBackgroundProps) {
  const reduced = useReducedMotion()

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
      aria-hidden
    >
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className={cn(
            'absolute h-[40rem] w-[40rem] rounded-full blur-3xl',
            colors[index],
            blobClassName,
          )}
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 40, -20, 0],
                  y: [0, -30, 20, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: 14 + index * 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 1.5,
                }
          }
          style={{
            top: `${10 + index * 20}%`,
            left: `${5 + index * 25}%`,
          }}
        />
      ))}
    </div>
  )
}
