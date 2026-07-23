'use client'

import { motion, useReducedMotion } from 'motion/react'
import { cn } from './lib/cn'

export interface GradientMeshProps {
  className?: string
  colors?: [string, string, string, string]
  animate?: boolean
}

export function GradientMesh({
  className,
  colors = [
    'rgba(20, 184, 166, 0.35)',
    'rgba(59, 130, 246, 0.3)',
    'rgba(168, 85, 247, 0.25)',
    'rgba(244, 114, 182, 0.2)',
  ],
  animate = true,
}: GradientMeshProps) {
  const reduced = useReducedMotion()
  const shouldAnimate = animate && !reduced

  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden
    >
      <motion.div
        className="absolute inset-[-50%] opacity-80"
        style={{
          background: `
            radial-gradient(at 20% 30%, ${colors[0]} 0px, transparent 50%),
            radial-gradient(at 80% 20%, ${colors[1]} 0px, transparent 45%),
            radial-gradient(at 60% 80%, ${colors[2]} 0px, transparent 50%),
            radial-gradient(at 10% 90%, ${colors[3]} 0px, transparent 40%)
          `,
        }}
        animate={
          shouldAnimate
            ? { rotate: [0, 3, -2, 0], scale: [1, 1.03, 0.98, 1] }
            : undefined
        }
        transition={
          shouldAnimate
            ? { duration: 18, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
      />
    </div>
  )
}
