import * as React from 'react'
import { cn } from '../lib/cn'

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4
}

function BentoGrid({ className, columns = 3, children, ...props }: BentoGridProps) {
  return (
    <div
      className={cn(
        'grid auto-rows-[minmax(120px,auto)] gap-4',
        columns === 2 && 'md:grid-cols-2',
        columns === 3 && 'md:grid-cols-3',
        columns === 4 && 'md:grid-cols-4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function BentoGridItem({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'group bg-card relative overflow-hidden rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-md',
        className,
      )}
      {...props}
    />
  )
}

export { BentoGrid, BentoGridItem }
