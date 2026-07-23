'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { cn } from './lib/cn'

export interface BackgroundParticlesProps {
  className?: string
  count?: number
  color?: string
  minSize?: number
  maxSize?: number
  speed?: number
}

interface Particle {
  x: number
  y: number
  size: number
  vx: number
  vy: number
  alpha: number
}

export function BackgroundParticles({
  className,
  count = 48,
  color = 'rgba(20, 184, 166, 0.35)',
  minSize = 1,
  maxSize = 3,
  speed = 0.4,
}: BackgroundParticlesProps) {
  const reduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reduced) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let particles: Particle[] = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return

      const { width, height } = parent.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: minSize + Math.random() * (maxSize - minSize),
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        alpha: 0.2 + Math.random() * 0.6,
      }))
    }

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)

      for (const particle of particles) {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0) particle.x = width
        if (particle.x > width) particle.x = 0
        if (particle.y < 0) particle.y = height
        if (particle.y > height) particle.y = 0

        ctx.beginPath()
        ctx.fillStyle = color.replace(/[\d.]+\)$/, `${particle.alpha})`)
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      }

      animationId = window.requestAnimationFrame(draw)
    }

    resize()
    draw()

    const observer = new ResizeObserver(resize)
    if (canvas.parentElement) observer.observe(canvas.parentElement)

    return () => {
      window.cancelAnimationFrame(animationId)
      observer.disconnect()
    }
  }, [reduced, count, color, minSize, maxSize, speed])

  if (reduced) {
    return (
      <div
        className={cn(
          'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.08),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.08),transparent_40%)]',
          className,
        )}
        aria-hidden
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      aria-hidden
    />
  )
}
