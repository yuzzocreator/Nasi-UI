import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
}

export function ListItem({ icon, title, description, action, className, ...props }: ListItemProps) {
  return (
    <li
      className={cn('bg-card flex items-start gap-3 rounded-lg border p-4', className)}
      {...props}
    >
      {icon && <div className="text-muted-foreground mt-0.5 shrink-0">{icon}</div>}
      <div className="min-w-0 flex-1">
        <p className="leading-none font-medium">{title}</p>
        {description && <p className="text-muted-foreground mt-1 text-sm">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </li>
  )
}

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  divided?: boolean
}

export function List({ divided, className, children, ...props }: ListProps) {
  return (
    <ul
      className={cn(
        'space-y-2',
        divided &&
          '[&>li]:rounded-none [&>li]:border-x-0 [&>li+li]:border-t-0 [&>li:first-child]:rounded-t-lg [&>li:last-child]:rounded-b-lg',
        className,
      )}
      {...props}
    >
      {children}
    </ul>
  )
}
