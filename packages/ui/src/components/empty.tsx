import * as React from 'react'
import { cn } from '../lib/cn'

export interface EmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  title?: string
  description?: string
  action?: React.ReactNode
}

function Empty({
  className,
  icon,
  title = 'No data',
  description,
  action,
  children,
  ...props
}: EmptyProps) {
  return (
    <div
      className={cn(
        'bg-muted/20 flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center',
        className,
      )}
      {...props}
    >
      {icon ? <div className="text-muted-foreground mb-4">{icon}</div> : null}
      <h3 className="text-lg font-semibold">{title}</h3>
      {description ? (
        <p className="text-muted-foreground mt-1 max-w-sm text-sm">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
      {children}
    </div>
  )
}

export { Empty }
