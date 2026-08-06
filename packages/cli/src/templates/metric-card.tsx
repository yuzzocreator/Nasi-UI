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
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(change || description) && (
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            {change && trend === 'up' && <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />}
            {change && trend === 'down' && <TrendingDown className="h-3.5 w-3.5 text-destructive" />}
            {change && <span className={trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-destructive' : ''}>{change}</span>}
            {description && <span>{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
