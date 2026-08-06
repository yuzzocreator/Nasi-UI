'use client'

import * as React from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface RatingProps {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  allowHalf?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = { sm: 'h-4 w-4', md: 'h-5 w-5', lg: 'h-6 w-6' }

export function Rating({
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly,
  size = 'md',
  className,
}: RatingProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const [hover, setHover] = React.useState(0)
  const value = valueProp ?? uncontrolled
  const display = hover || value

  const setValue = (next: number) => {
    if (readOnly) return
    if (valueProp === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  return (
    <div
      className={cn('inline-flex items-center gap-0.5', className)}
      onMouseLeave={() => setHover(0)}
      role="radiogroup"
      aria-label="Rating"
    >
      {Array.from({ length: max }, (_, i) => {
        const index = i + 1
        const filled = display >= index
        return (
          <button
            key={index}
            type="button"
            disabled={readOnly}
            className={cn(
              'rounded p-0.5 transition-colors',
              !readOnly && 'hover:scale-110',
              filled ? 'text-amber-400' : 'text-muted-foreground/40',
            )}
            onMouseEnter={() => !readOnly && setHover(index)}
            onClick={() => setValue(index)}
            aria-label={`${index} star${index > 1 ? 's' : ''}`}
            role="radio"
            aria-checked={value === index}
          >
            <Star className={cn(sizeMap[size], filled && 'fill-current')} />
          </button>
        )
      })}
    </div>
  )
}
