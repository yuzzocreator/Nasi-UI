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
      className={cn('flex items-start gap-3 rounded-lg border bg-card p-4', className)}
      {...props}
    >
      {icon && <div className="mt-0.5 shrink-0 text-muted-foreground">{icon}</div>}
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-none">{title}</p>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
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
        divided && '[&>li]:rounded-none [&>li]:border-x-0 [&>li:first-child]:rounded-t-lg [&>li:last-child]:rounded-b-lg [&>li+li]:border-t-0',
        className,
      )}
      {...props}
    >
      {children}
    </ul>
  )
}
