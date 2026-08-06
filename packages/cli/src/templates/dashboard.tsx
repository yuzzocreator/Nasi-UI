import * as React from 'react'
import { Activity, DollarSign, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const stats = [
  { label: 'Revenue', value: '$45,231', change: '+20.1%', icon: DollarSign },
  { label: 'Active users', value: '2,350', change: '+180', icon: Users },
  { label: 'Conversion', value: '12.5%', change: '+4.3%', icon: Activity },
]

export interface DashboardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
}

function Dashboard({
  className,
  title = 'Dashboard',
  description = 'Overview of your key metrics and recent activity.',
  ...props
}: DashboardProps) {
  return (
    <div className={cn('space-y-8 p-6', className)} {...props}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <Button>Export report</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground text-xs">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent activity</CardTitle>
          <CardDescription>Latest updates from your team</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {['Alex deployed v2.1', 'Sam merged PR #142', 'Jordan updated docs'].map((item, i) => (
            <React.Fragment key={item}>
              <div className="flex items-center gap-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{item[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item}</p>
                  <p className="text-muted-foreground text-xs">{i + 1}h ago</p>
                </div>
                <Badge variant="secondary">New</Badge>
              </div>
              {i < 2 ? <Separator /> : null}
            </React.Fragment>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

export { Dashboard }
