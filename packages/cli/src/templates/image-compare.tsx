'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ImageCompareProps extends React.HTMLAttributes<HTMLDivElement> {
  beforeSrc: string
  afterSrc: string
  beforeLabel?: string
  afterLabel?: string
  initialPosition?: number
}

export function ImageCompare({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Before',
  afterLabel = 'After',
  initialPosition = 50,
  className,
  ...props
}: ImageCompareProps) {
  const [position, setPosition] = React.useState(initialPosition)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const updatePosition = (clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative aspect-video w-full overflow-hidden rounded-lg border select-none',
        className,
      )}
      onPointerMove={(e) => e.buttons === 1 && updatePosition(e.clientX)}
      onPointerDown={(e) => updatePosition(e.clientX)}
      {...props}
    >
      <img
        src={afterSrc}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img
          src={beforeSrc}
          alt={beforeLabel}
          className="h-full w-full max-w-none object-cover"
          style={{ width: containerRef.current?.offsetWidth }}
        />
      </div>
      <div
        className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 cursor-ew-resize bg-white shadow-md"
        style={{ left: `${position}%` }}
      >
        <div className="bg-background absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow">
          ↔
        </div>
      </div>
      <span className="absolute top-3 left-3 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
        {afterLabel}
      </span>
    </div>
  )
}
