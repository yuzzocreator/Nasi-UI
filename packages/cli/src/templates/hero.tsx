import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string
  title: string
  description?: string
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  media?: React.ReactNode
}

function Hero({
  className,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  media,
  ...props
}: HeroProps) {
  return (
    <section
      className={cn(
        'from-primary/5 to-background relative overflow-hidden rounded-3xl border bg-gradient-to-b px-6 py-16 md:px-12 md:py-24',
        className,
      )}
      {...props}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          {eyebrow ? (
            <p className="text-primary text-sm font-medium tracking-wider uppercase">{eyebrow}</p>
          ) : null}
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">{title}</h1>
          {description ? (
            <p className="text-muted-foreground max-w-xl text-lg">{description}</p>
          ) : null}
          {(primaryAction || secondaryAction) && (
            <div className="flex flex-wrap gap-3">
              {primaryAction ?? <Button size="lg">Get started</Button>}
              {secondaryAction ?? (
                <Button size="lg" variant="outline">
                  Learn more
                </Button>
              )}
            </div>
          )}
        </div>
        {media ? <div className="relative">{media}</div> : null}
      </div>
    </section>
  )
}

export { Hero }
