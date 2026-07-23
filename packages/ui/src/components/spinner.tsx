import * as React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../lib/cn'

export interface SpinnerProps extends React.SVGAttributes<SVGElement> {
  size?: number
}

function Spinner({ className, size = 16, ...props }: SpinnerProps) {
  return (
    <Loader2
      className={cn('animate-spin text-muted-foreground', className)}
      size={size}
      {...props}
    />
  )
}

export { Spinner }
