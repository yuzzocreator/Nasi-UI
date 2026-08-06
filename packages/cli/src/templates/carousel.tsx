'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  autoplay?: boolean
  interval?: number
  loop?: boolean
  showControls?: boolean
  showDots?: boolean
}

export function Carousel({
  className,
  children,
  autoplay = false,
  interval = 5000,
  loop = true,
  showControls = true,
  showDots = true,
  ...props
}: CarouselProps) {
  const items = React.Children.toArray(children).filter(Boolean)
  const [index, setIndex] = React.useState(0)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const goTo = React.useCallback(
    (next: number) => {
      if (items.length === 0) return
      if (loop) {
        setIndex((next + items.length) % items.length)
        return
      }
      setIndex(Math.max(0, Math.min(items.length - 1, next)))
    },
    [items.length, loop],
  )

  React.useEffect(() => {
    if (!autoplay || reducedMotion || items.length <= 1) return
    const timer = window.setInterval(() => goTo(index + 1), interval)
    return () => window.clearInterval(timer)
  }, [autoplay, reducedMotion, items.length, interval, index, goTo])

  if (items.length === 0) return null

  return (
    <div className={cn('relative w-full overflow-hidden', className)} {...props}>
      <div
        className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {items.map((item, i) => (
          <div key={i} className="w-full shrink-0">
            {item}
          </div>
        ))}
      </div>

      {showControls && items.length > 1 && (
        <>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}

      {showDots && items.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={cn(
                'h-2 w-2 rounded-full transition-colors',
                i === index ? 'bg-primary' : 'bg-primary/30 hover:bg-primary/50',
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function CarouselItem({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('w-full', className)} {...props} />
}

export function CarouselContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('w-full', className)} {...props}>
      {children}
    </div>
  )
}
