import * as React from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  icon?: React.ReactNode
  description?: string
}

export function MetricCard({
  label,
  value,
  change,
  trend = 'neutral',
  icon,
  description,
  className,
  ...props
}: MetricCardProps) {
  return (
    <Card className={cn('border-border/60', className)} {...props}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-muted-foreground text-sm font-medium">{label}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(change || description) && (
          <div className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
            {change && trend === 'up' && <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />}
            {change && trend === 'down' && (
              <TrendingDown className="text-destructive h-3.5 w-3.5" />
            )}
            {change && (
              <span
                className={
                  trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-destructive' : ''
                }
              >
                {change}
              </span>
            )}
            {description && <span>{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
