import * as React from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export interface SuperCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  badge?: string
  actionLabel?: string
}

function SuperCard({
  className,
  title,
  description,
  badge = 'Community',
  actionLabel = 'Explore',
  ...props
}: SuperCardProps) {
  return (
    <Card className={cn('overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-background', className)} {...props}>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>{title}</CardTitle>
          <Badge variant="secondary">{badge}</Badge>
        </div>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border bg-background/80 p-4 text-sm text-muted-foreground">
          A community-contributed card block. Customize it freely in your project.
        </div>
      </CardContent>
      <CardFooter>
        <Button>{actionLabel}</Button>
      </CardFooter>
    </Card>
  )
}

export { SuperCard }
